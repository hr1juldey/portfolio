// Pulls every published dev.to article into src/content/writing as markdown, so the site owns its writing
// and the CMS can edit it. Run: node scripts/import-devto.mjs   (idempotent: same slug, same file)
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src', 'content', 'writing');
const USER = 'hr1juldey';

const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0,80);

async function fetchAll() {
  const all = [];
  for (let page = 1; page <= 10; page++) {
    const res = await fetch(`https://dev.to/api/articles?username=${USER}&per_page=30&page=${page}`, { headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`dev.to ${res.status}`);
    const items = await res.json();
    if (!items.length) break;
    all.push(...items);
    if (items.length < 30) break;
  }
  return all;
}

const yamlStr = (s) => JSON.stringify(String(s ?? '')); // JSON strings are valid YAML double-quoted scalars
await mkdir(outDir, { recursive: true });
const articles = await fetchAll();
let written = 0;
const seen = new Map();
for (const a of articles) {
  // The list endpoint carries no body; each article is fetched on its own for its markdown.
  const full = await (await fetch(`https://dev.to/api/articles/${a.id}`, { headers: { accept: 'application/json' } })).json();
  const bodyMarkdown = String(full.body_markdown ?? '');
  if (!bodyMarkdown.trim()) { console.warn(`no body for "${a.title}" (${a.url}); skipped`); continue; }
  let slug = slugify(a.title);
  if (seen.has(slug)) { const n = seen.get(slug) + 1; seen.set(slug, n); slug = `${slug}-${n}`; } else seen.set(slug, 1);
  const fm = [
    '---',
    `title: ${yamlStr(a.title)}`,
    `date: ${String(a.published_at).slice(0, 10)}`,
    `minutes: ${a.reading_time_minutes ?? 0}`,
    `canonical: ${yamlStr(a.url)}`,
    `tags: ${JSON.stringify(a.tag_list ?? [])}`,
    `excerpt: ${yamlStr(a.description ?? '')}`,
    '---',
    '',
  ].join('\n');
  // Keystatic reads the frontmatter as YAML and takes any later "---" line for a second document,
  // so horizontal rules in the body become "***" (the same rule in markdown).
  const body = bodyMarkdown
    .replace(/^---[\s\S]*?---\s*/, '')
    .replace(/^---\s*$/gm, '***');
  await writeFile(join(outDir, `${slug}.md`), fm + body.trimEnd() + '\n');
  written++;
  await new Promise((r) => setTimeout(r, 150));
}
console.log(`imported ${written} articles into ${outDir}`);

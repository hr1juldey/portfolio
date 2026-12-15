import { collection, config, fields } from '@keystatic/core';

// Local storage (files in this folder) while developing; against the GitHub repo once deployed.
// Works both inside Vite (import.meta.env.DEV) and in plain Node (the reader and the CLI).
const dev = (import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV ?? process.env.NODE_ENV === 'development';
export default config({
  storage: dev
    ? { kind: 'local' }
    : { kind: 'github', repo: { owner: 'hr1juldey', name: 'portfolio' } },
  collections: {
    writing: collection({
      label: 'Writing',
      slugField: 'title',
      path: 'src/content/writing/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title', validation: { length: { min: 1 } } } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        minutes: fields.number({ label: 'Reading minutes', defaultValue: 3 }),
        canonical: fields.url({ label: 'Canonical URL (if first published elsewhere)', description: 'Leave empty when the piece is published here first.' }),
        tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Tags', itemLabel: () => 'Tag', description: 'Kept to a few words, for the list pages.' }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true, description: "One sentence: the reader's benefit, not a description." }),
        content: fields.markdoc({ label: 'Body', extension: 'md' }),
      },
    }),
    research: collection({
      label: 'Research',
      slugField: 'title',
      path: 'src/content/research/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Title', validation: { length: { min: 1 } } } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        repo: fields.url({ label: 'Repository' }),
        status: fields.select({ label: 'Status', options: [{ label: 'Ongoing', value: 'ongoing' }, { label: 'Released', value: 'released' }, { label: 'Parked', value: 'parked' }], defaultValue: 'ongoing' }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        content: fields.markdoc({ label: 'Body', extension: 'md' }),
      },
    }),
  },
});

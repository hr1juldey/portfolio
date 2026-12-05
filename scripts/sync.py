#!/usr/bin/env python3
"""hr1juldey.vercel.app — daily GitHub sync.

Pulls live data with gh (3 GraphQL calls per run — rate-limit-safe by
construction), rewrites src/contributions.json / src/pinned.json /
src/activity.json / src/sync.json, builds, and pushes if anything
changed. The Vercel git integration auto-deploys the push.

Run: uv run python scripts/sync.py [--dry]
"""
import json, subprocess, sys, datetime, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
USER = "hr1juldey"
DRY = "--dry" in sys.argv

def gh(*args):
    r = subprocess.run(["gh", *args], capture_output=True, text=True, check=True)
    return r.stdout

def gql(query, **variables):
    return json.loads(gh("api", "graphql", "-f", f"query={query}",
                         *[kv for k, v in variables.items() for kv in ("-f", f"{k}={v}")]))

def write(path, data):
    with open(path, "w") as f:
        json.dump(data, f, separators=(",", ":"))
    return os.path.relpath(path, ROOT)

changed = []

# ---- 1. contribution calendar (last 53 full weeks, GitHub-aligned) -------
today = datetime.date.today()
frm = (today - datetime.timedelta(days=364)).isoformat() + "T00:00:00Z"
to = today.isoformat() + "T00:00:00Z"
q_cal = """
query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { totalContributionss: totalContributions
        weeks { contributionDays { date contributionCount } } }
    }
  }
}""".replace("totalContributionss: totalContributions", "total: totalContributions")
cal = gql(q_cal, login=USER, **{"from": frm, "to": to})
weeks = cal["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]
# keep exactly 53 weeks ending this week (GitHub may hand back a partial leading week)
weeks = weeks[-53:]
contrib = {"total": cal["data"]["user"]["contributionsCollection"]["contributionCalendar"]["total"],
           "weeks": [{"contributionDays": [{"date": d["date"], "contributionCount": d["contributionCount"]}
                                           for d in w["contributionDays"]]} for w in weeks]}
changed.append(write(f"{ROOT}/src/contributions.json", contrib))

# ---- 2. pinned repos ------------------------------------------------------
q_pin = """
query($login: String!) {
  user(login: $login) {
    followers { totalCount } following { totalCount }
    repositories(privacy: PUBLIC, first: 1) { totalCount }
    pinnedItems(first: 10, types: REPOSITORY) {
      nodes { ... on Repository { name description
        primaryLanguage { name color } pushedAt stargazerCount } }
    }
  }
}"""
pin = gql(q_pin, login=USER)
FALLBACK_DESCS = {
    "ctx-gateway": "The gateway pattern from my day job, rebuilt clean-room in public: capability registry, per-task routing, token budgets, failure isolation.",
}
pinned = [{"name": n["name"],
           "desc": n["description"] or FALLBACK_DESCS.get(n["name"], ""),
           "lang": (n["primaryLanguage"] or {}).get("name", ""),
           "langColor": (n["primaryLanguage"] or {}).get("color", "#3572A5")}
          for n in pin["data"]["user"]["pinnedItems"]["nodes"]]
changed.append(write(f"{ROOT}/src/pinned.json", pinned))
profile = {"followers": pin["data"]["user"]["followers"]["totalCount"],
           "following": pin["data"]["user"]["following"]["totalCount"],
           "publicRepos": pin["data"]["user"]["repositories"]["totalCount"]}
changed.append(write(f"{ROOT}/src/profile.json", profile))

# ---- 3. recent PRs (search: one call, merged state included) --------------
q_pr = """
query($q: String!) {
  search(first: 12, type: ISSUE, query: $q) {
    edges { node { ... on PullRequest {
      repository { nameWithOwner } number title state updatedAt url } } }
  }
}"""
prs = gql(q_pr, **{"q": f"author:{USER} type:pr sort:updated-desc"})
def fmt_when(iso):
    dt = datetime.datetime.fromisoformat(iso.rstrip("Z"))
    return dt.strftime("%b %-d")
activity = []
for e in prs["data"]["search"]["edges"]:
    p = e["node"]
    activity.append({
        "repo": p["repository"]["nameWithOwner"], "n": p["number"],
        "title": p["title"],
        "state": {"MERGED": "merged", "OPEN": "open", "CLOSED": "closed"}.get(p["state"], "open"),
        "date": fmt_when(p["updatedAt"]),
    })
changed.append(write(f"{ROOT}/src/activity.json", activity))

# ---- 4. sync stamp ----------------------------------------------------------
stamp = {"generated": datetime.datetime.now().strftime("%Y-%m-%d %H:%M IST")}
stamp.update(profile)
changed.append(write(f"{ROOT}/src/sync.json", stamp))

# ---- 5. diff, build, commit, push ------------------------------------------
def git(*a):
    return subprocess.run(["git", "-C", ROOT, *a], capture_output=True, text=True)

st = git("status", "--porcelain", "--", "src")
dirty = [l for l in st.stdout.splitlines() if l.strip()]
if not dirty:
    print("sync: no changes; nothing to push")
    sys.exit(0)

print("sync: changed ->", ", ".join(d[3:].strip() for d in dirty))
if DRY:
    print("sync: dry run, stopping before build")
    sys.exit(0)

b = subprocess.run(["npx", "astro", "build"],
                   capture_output=True, text=True, cwd=ROOT)
if b.returncode != 0:
    print("sync: BUILD FAILED\n" + b.stdout[-1500:] + b.stderr[-1500:])
    sys.exit(1)

today_s = datetime.date.today().isoformat()
git("add", "src")
git("commit", "-m", f"sync: GitHub data {today_s}")
p = git("push")
if p.returncode != 0:
    print("sync: PUSH FAILED\n" + p.stderr[-800:])
    sys.exit(1)
# project is CLI-deployed (no git integration): publish with the vercel CLI
d = subprocess.run(["vercel", "deploy", "--prod", "--yes"],
                   capture_output=True, text=True, cwd=ROOT)
if d.returncode != 0:
    print("sync: DEPLOY FAILED\n" + d.stderr[-800:])
    sys.exit(1)
url = [l for l in (d.stdout + d.stderr).splitlines() if l.startswith("https://") and "vercel.app" in l]
print(f"sync: pushed {today_s}; deployed {url[-1] if url else 'production'}")

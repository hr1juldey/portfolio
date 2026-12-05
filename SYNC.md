# hr1juldey.vercel.app — 24-hour sync

The site is a live mirror of GitHub activity. It never goes stale by more than
a day.

## How it works

    crontab:  17 6 * * *  scripts/sync.sh     (daily 06:17 IST)
                     |
    scripts/sync.py   3 GraphQL calls via gh (rate-limit-safe by construction:
                      calendar + pinned/profile in 2 queries, recent PRs in 1
                      search query — ~3 calls/day against a 5,000/hr budget)
                     |
    rewrites          src/contributions.json  53-week calendar, live total
                      src/pinned.json         pinned repos (live descriptions,
                                             fallback map for repos with none)
                      src/profile.json        followers / following / public
                                             repo count
                      src/activity.json       12 most recently updated PRs
                                             (merged state included)
                      src/sync.json           stamp shown in the footer
                     |
    astro build       npx astro build (src/pages/index.astro imports all five
                      JSONs — the page cannot render without live data)
                     |
    git commit+push   source of truth stays in git, one commit per sync day
                     |
    vercel deploy     CLI deploy (this project is CLI-deployed, not
                      git-integrated) — production URL updates in seconds

## Truth rules

- The calendar, pinned cards, profile counts and activity list are ONLY ever
  rendered from the synced JSONs — no hardcoded copies to drift.
- Editorial prose (project table, upstream list) is owner-written and does not
  auto-regenerate; the numbers inside it are dated ledger rows from the repos.
- Nothing deploys if nothing changed (diff-gated: no empty commits, no empty
  deploys).

## Failure behaviour

Build or push failure exits non-zero and leaves the last deployment intact;
each run logs to logs/sync-YYYY-MM-DD.log. A failed day just means the
previous day's data stays live.

## Upgrade path (real-time, when wanted)

The 24-hour cron is the rate-limited, zero-infrastructure option. True
push-triggered updates need a webhook receiver (GitHub webhook → rebuild on
push to the source repos), which requires a small always-on endpoint or a
Vercel serverless function with a build trigger. The sync script is already
the whole data layer — only the trigger would change.

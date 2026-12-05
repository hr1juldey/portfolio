#!/bin/sh
# daily GitHub -> hr1juldey.vercel.app sync (called from crontab)
# PATH must include nvm node (npx for astro build), gh, vercel
export PATH="/home/riju279/.nvm/versions/node/v26.13.0/bin:/home/riju279/.local/bin:/usr/local/bin:/usr/bin:/bin"
export HOME=/home/riju279
cd /home/riju279/Documents/code/hr1juldey || exit 1
LOG=logs/sync-$(date +%F).log
mkdir -p logs
{
  echo "=== sync $(date '+%F %T %Z') ==="
  uv run python scripts/sync.py
  echo "exit: $?"
} >> "$LOG" 2>&1
tail -2 "$LOG"

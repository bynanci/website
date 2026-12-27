Use the existing /workspace/website checkout. Each cloud task is isolated. Do not create or propose another Git worktree unless the user explicitly requests one. Preserve any local edits.

Use Node.js 24 and npm. In /workspace/website, if dependencies are missing or the lockfile changed, run npm ci --include=dev --cache /workspace/scratch/npm. No database, credentials or API services are required.

Check port 3000 with ss -ltn before starting. Reuse an existing server if it already serves this website. Otherwise run npm run dev from /workspace/website in a persistent terminal. Keep the Eleventy watcher running. Check the actual port in the startup output and leave unrelated services alone. Do not assume the server survived from another task.

When Eleventy is ready, verify both the English index and a Traditional Chinese project page in a separate shell. Adjust the port if needed.

set -eu
home=$(curl -fsS http://127.0.0.1:3000/)
case "$home" in *'<h1>Nan Chun</h1>'*) ;; *) exit 1 ;; esac
project=$(curl -fsS http://127.0.0.1:3000/zh/open-film/)
case "$project" in *'原始素材留在手邊'*) ;; *) exit 1 ;; esac
echo "Both pages are ready."

Run npm run build to regenerate dist/ and its offline archive. Use npm run build:preview for a standalone Traditional Chinese preview in preview/Nan-Chun-Preview.html. Run npm test in /workspace/website for the full browser checks. Tests use Python 3 on port 4173 and /usr/bin/chromium in this environment. See README.md for editing and output details.

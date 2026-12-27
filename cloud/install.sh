set -eu
cd /workspace/website
npm ci --include=dev --cache /workspace/scratch/npm
npm run build

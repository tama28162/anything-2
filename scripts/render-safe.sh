#!/usr/bin/env bash
set -euo pipefail

ENTRY="${1:?usage: render-safe.sh <entry> <comp-id> <out.mp4> [extra args...]}"
COMP_ID="${2:?missing composition id}"
OUTPUT="${3:?missing output file}"
shift 3

cd "$(dirname "$0")/.."

if [ ! -d node_modules/@sparticuz/chromium ]; then
  npm install
fi

CHROME_DIR="$(mktemp -d /tmp/chromium-libs.XXXXXX)"

node - "$CHROME_DIR" <<'NODE'
const zlib = require('zlib');
const fs = require('fs');
const outDir = process.argv[2];
fs.writeFileSync(
  `${outDir}/al2023.tar`,
  zlib.brotliDecompressSync(
    fs.readFileSync('node_modules/@sparticuz/chromium/bin/al2023.tar.br'),
  ),
);
NODE

tar -xf "$CHROME_DIR/al2023.tar" -C "$CHROME_DIR"

CHROME_BIN="$(node -e "
require('@sparticuz/chromium').default.executablePath().then(p => console.log(p));
")"

export LD_LIBRARY_PATH="$CHROME_DIR/lib:${LD_LIBRARY_PATH:-}"

npx remotion render "$ENTRY" "$COMP_ID" "$OUTPUT" \
  --browser-executable="$CHROME_BIN" \
  "$@"

echo "Rendered: $OUTPUT"

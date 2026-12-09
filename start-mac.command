#!/bin/bash
# Start af Julefrokostquizzen (Mac)
cd "$(dirname "$0")" || exit 1
if ! command -v node >/dev/null 2>&1; then
  echo ""
  echo "  Node.js er ikke installeret."
  echo "  Download og installér det her: https://nodejs.org  (vælg LTS)"
  echo "  Prøv igen bagefter."
  echo ""
  exit 1
fi
node mobil/server.js

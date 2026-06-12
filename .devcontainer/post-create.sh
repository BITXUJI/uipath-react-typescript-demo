#!/usr/bin/env bash
set -euo pipefail

npm ci
npm install --global @uipath/cli

if command -v uip >/dev/null 2>&1; then
  uip tools install codedapp || {
    echo "UiPath codedapp tool install failed. Run 'uip tools install codedapp' manually after the Codespace starts."
  }
fi

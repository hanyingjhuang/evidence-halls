#!/bin/bash
# Opens the game full screen in a separate, signed-out, offline browser window.
# Your own browser profile and accounts are never used, and the window has no network access.
# Quit with Cmd+Q.
DIR="$(cd "$(dirname "$0")" && pwd)"
PROFILE="$(mktemp -d "${TMPDIR:-/tmp}/mlsb-kiosk.XXXXXX")"
BROWSER=""
for B in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" "/Applications/Chromium.app/Contents/MacOS/Chromium"; do
  if [ -x "$B" ]; then BROWSER="$B"; break; fi
done
if [ -z "$BROWSER" ]; then osascript -e 'display alert "請先安裝 Google Chrome 或 Microsoft Edge。"'; exit 1; fi
"$BROWSER" --user-data-dir="$PROFILE" --kiosk --incognito --no-first-run --no-default-browser-check \
  --disable-sync --disable-extensions --disable-translate --disable-features=Translate,MediaRouter \
  --host-resolver-rules="MAP * ~NOTFOUND" --proxy-server="127.0.0.1:9" --proxy-bypass-list="<-loopback>" \
  --overscroll-history-navigation=0 --disable-pinch "$DIR/index.html"
rm -rf "$PROFILE"

#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

status=0
# Tidy exits 1 for warnings and 2 for errors. Tidy 5.8 still warns on valid HTML5
# (<div> groups inside <dl>, the img decoding attribute), so only errors fail.
tidy_status=0
tidy -q -e index.html 2>/dev/null || tidy_status=$?
if [[ "$tidy_status" -lt 2 ]]; then
  echo "PASS: HTML Tidy (no errors)"
else
  tidy -q -e index.html >&2 || true
  echo "FAIL: HTML Tidy errors. Use an HTML5-capable tidy (brew install tidy-html5)." >&2
  status=1
fi

if python3 - <<'PY'
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.targets = []
        self.ids = set()

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in {"src", "href"} and value:
                self.targets.append(value)
            if name == "id":
                self.ids.add(value)


parser = LinkParser()
parser.feed(Path("index.html").read_text(encoding="utf-8"))
missing = []
checked = 0
for target in parser.targets:
    parts = urlsplit(target)
    if parts.scheme or parts.netloc:
        continue
    checked += 1
    path = unquote(parts.path).lstrip("/")
    if path and not Path(path).is_file():
        missing.append(target)
    if not path and parts.fragment and unquote(parts.fragment) not in parser.ids:
        missing.append(target)

if missing:
    for target in missing:
        print(f"FAIL: missing local target: {target}", file=sys.stderr)
    sys.exit(1)
print(f"PASS: {checked} local file and anchor references checked")
PY
then
  :
else
  status=1
fi

# Scan public text, not source documents or instructions that name banned strings.
public_text_files=(index.html assets/css/site.css assets/img/*.svg)
banned_pattern='(^|[^[:alnum:]])(\+?60[ -]?|0)[1-9]([ -]?[0-9]){7,9}([^[:alnum:]]|$)|isaham[.]my|api[.]isaham|localhost|127[.]0[.]0[.]1'
if grep -nEi -- "$banned_pattern" "${public_text_files[@]}"; then
  echo "FAIL: banned string in public site text" >&2
  status=1
else
  grep_status=$?
  if [[ "$grep_status" -ne 1 ]]; then
    echo "FAIL: banned-string scan could not read public files" >&2
    status=1
  else
    echo "PASS: public site text has no banned strings"
  fi
fi

exit "$status"

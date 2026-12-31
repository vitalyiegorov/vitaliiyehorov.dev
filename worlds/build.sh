#!/bin/bash
# Builds the 3D worlds into the site: bash build.sh [flight globe orchestra railway ship]
set -euo pipefail
cd "$(dirname "$0")"
site=$PWD/..
worlds=${*:-flight globe orchestra railway ship}
bundle() { bun build "$1" --outfile "$2" --minify --target browser "${@:3}" >/dev/null; }

build() {
  [[ $1 =~ ^(flight|globe|orchestra|railway|ship)$ ]] || { echo "No world $1" >&2; return 1; }
  local public=$site/public/$1 page=$site/src/world/html/$1.html
  cd "$1"
  case $1 in
    flight) bundle flight.js "$public/flight.js"; node document.mjs "$public" "$page";;
    globe) bundle src/main.js "$public/globe.js" --define DEBUG=false; cp style.css "$public/"; cp index.html "$page";;
    orchestra) bundle src/main.js "$public/app.js" --define PROBE=false; cp style.css "$public/"; cp index.html "$page";;
    railway) bundle src/main.js "$public/app.js"; cp styles.css tokens.css "$public/"; cp index.html "$page";;
    ship) bundle src/world.js "$public/world.js"; perl -ni -e 'print unless m{^\s*// }' "$public/world.js"; node src/build.mjs "$page";;
  esac
  stamp "$public" "$page"
}

# One version for all files of a world, made from what is in them: browsers may keep the files for good.
stamp() {
  local end='(["'"'"'`)])' version
  version=$(cd "$1" && find . -type f ! -name .DS_Store | LC_ALL=C sort | while read -r file; do
    echo "$file"
    case $file in (*.js) sed -E "s/\?v=[0-9a-z]+$end/?v=\1/g" "$file";; (*) cat "$file";; esac
  done | cat - <(sed -E "s/\?v=[0-9a-z]+$end/?v=\1/g" "$2") | shasum -a 256 | cut -c1-8)
  find "$1" -name '*.js' -exec perl -pi -e "s/\?v=[0-9a-z]+$end/?v=$version\$1/g" {} +
  perl -pi -e "s/\?v=[0-9a-z]+$end/?v=$version\$1/g" "$2"
}

for world in $worlds; do build "$world" & done
for job in $(jobs -p); do wait "$job"; done

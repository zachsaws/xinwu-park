#!/bin/sh
set -eu
cd "$(dirname "$0")"
"${ESBUILD:-esbuild}" app.js --bundle --format=iife --minify --target=es2020 --legal-comments=inline --outfile=park.min.js

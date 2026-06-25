#!/bin/bash
find src -type f \( -name "*.js" -o -name "*.jsx" \) | while read file; do
  sed -i 's/\\\\/\//g' "$file"
done

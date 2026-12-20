#!/usr/bin/env bash
set -euo pipefail

SRC="${1:-Create_ViewEarn_logo_animation_46bbfa51.mp4}"
OUT="public/brand/intro"
mkdir -p "$OUT"

ffmpeg -y -i "$SRC" -an -c:v libx264 -preset slow -crf 27 -pix_fmt yuv420p \
  -movflags +faststart -vf "scale=1280:-2" "$OUT/viewearn-intro-720.mp4"

ffmpeg -y -i "$SRC" -an -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p \
  -movflags +faststart -vf "scale=854:-2" "$OUT/viewearn-intro-480.mp4"

ffmpeg -y -ss 7.8 -i "$SRC" -frames:v 1 -q:v 4 -vf "scale=1280:-2" "$OUT/viewearn-intro-poster.jpg"

ls -lh "$OUT"

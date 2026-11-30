#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "$0")/.." && pwd)
out="$root/out"
stage=$(mktemp -d)
trap 'rm -rf -- "$stage"' EXIT

mkdir -p "$out" "$stage/windows"
cp -R "$root/windows/." "$stage/windows/"
cp -R "$root/game" "$stage/windows/game"
cp "$root/windows/licenses/"* "$stage/windows/game/vendor/"

cd "$stage/windows"
go run github.com/akavel/rsrc@v0.10.2 -arch amd64 -ico kiss-club.ico -o resource_windows_amd64.syso
GOOS=windows GOARCH=amd64 CGO_ENABLED=0 go build -buildvcs=false -trimpath \
    -ldflags '-s -w -H windowsgui' -o "$out/KissClub-Windows-x64.exe" .

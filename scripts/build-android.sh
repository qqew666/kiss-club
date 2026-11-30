#!/usr/bin/env bash
set -euo pipefail

root=$(cd -- "$(dirname -- "$0")/.." && pwd)
out="$root/out"
sdk="${ANDROID_SDK_ROOT:?Set ANDROID_SDK_ROOT to your Android SDK directory}"
tools="${ANDROID_BUILD_TOOLS:-$sdk/build-tools/34.0.0}"
platform="${ANDROID_PLATFORM_JAR:-$sdk/platforms/android-34/android.jar}"
: "${KISS_R8_JAR:?Set KISS_R8_JAR to an absolute path to the R8 jar}"
: "${KISS_ANDROID_KEYSTORE:?Set KISS_ANDROID_KEYSTORE to an absolute path to the signing keystore}"
: "${KISS_ANDROID_STOREPASS_FILE:?Set KISS_ANDROID_STOREPASS_FILE to an absolute path to the keystore password file}"

stage=$(mktemp -d)
trap 'rm -rf -- "$stage"' EXIT
mkdir -p "$out" "$stage/classes" "$stage/dex" "$stage/assets"
cp -R "$root/game" "$stage/assets/game"

"$tools/aapt2" compile --dir "$root/android/res" -o "$stage/resources.zip"
"$tools/aapt2" link -I "$platform" --manifest "$root/android/AndroidManifest.xml" \
    -A "$stage/assets" -o "$stage/unsigned.apk" "$stage/resources.zip"
javac --release 8 -cp "$platform" -d "$stage/classes" \
    "$root/android/src/com/kissclub/game/GameActivity.java"
jar cf "$stage/code.jar" -C "$stage/classes" .
java -cp "$KISS_R8_JAR" com.android.tools.r8.D8 --min-api 26 --output "$stage/dex" "$stage/code.jar"
zip -q -j "$stage/unsigned.apk" "$stage/dex/classes.dex"
"$tools/zipalign" -f -p 4 "$stage/unsigned.apk" "$stage/aligned.apk"
"$tools/apksigner" sign --ks "$KISS_ANDROID_KEYSTORE" --ks-pass "file:$KISS_ANDROID_STOREPASS_FILE" \
    --ks-key-alias "${KISS_ANDROID_KEY_ALIAS:-kiss-club}" --v4-signing-enabled false \
    --out "$out/KissClub-Android.apk" "$stage/aligned.apk"
"$tools/apksigner" verify "$out/KissClub-Android.apk"

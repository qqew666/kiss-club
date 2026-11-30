# КиссКлуб

3D-кликер с Бойкиссером. Тапай по питомцу, зарабатывай монеты, покупай улучшения и собирай наряды. В гардеробе есть лавандовые чулки, бантик, худи, заколка и круглые очки.

## Скачать

- [Android APK](https://github.com/qqew666/kiss-club/raw/eba7c856b0f719a95946d3d6e93d13709a5e1ed5/KissClub-Android.apk) — Android 8.0 и новее. Использует системный Android WebView.
- [Windows EXE](https://github.com/qqew666/kiss-club/raw/eba7c856b0f719a95946d3d6e93d13709a5e1ed5/KissClub-Windows-x64.exe) — портативная версия для 64‑битных Windows 10 и 11. Для её запуска нужен [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/).

Обе версии содержат игровые ресурсы и работают офлайн. Прогресс хранится отдельно в каждой установке.

## Сборка

Общие игровые файлы лежат в `game/`. Чтобы открыть их в обычном браузере, запусти `python3 -m http.server --directory game`.

- Windows x64 на Linux и macOS с Go 1.25 — `./scripts/build-windows.sh`.
- Android на Linux с JDK 17+, Android SDK Platform 34, Build Tools 34.0.0 и [R8 8.9.35](https://storage.googleapis.com/r8-releases/raw/8.9.35/r8.jar) — задай `ANDROID_SDK_ROOT`, `KISS_R8_JAR`, `KISS_ANDROID_KEYSTORE` и `KISS_ANDROID_STOREPASS_FILE`, затем запусти `./scripts/build-android.sh`. Укажи абсолютные пути к JAR-файлу R8, хранилищу подписи и отдельному файлу с паролем. Псевдоним ключа можно задать через `KISS_ANDROID_KEY_ALIAS`. Значение по умолчанию — `kiss-club`.

Сборки появляются в `out/`. Лицензии сторонних компонентов находятся в `game/vendor/` и `windows/licenses/`.

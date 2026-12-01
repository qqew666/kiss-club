# КиссКлуб

3D-кликер с Бойкиссером и Мими. Тапай по питомцу, зарабатывай монеты, покупай улучшения и собирай наряды. Погладь питомца или помаши ему, чтобы увидеть его реакцию. Монеты, улучшения и покупки общие, а наряд сохраняется отдельно для каждого персонажа.

Персонажи в игре представлены фанатскими 3D-моделями. Бойкиссер (Silly Cat) создан [Mauzymice](https://x.com/Mauzymice/status/1539640058457751553), Мими — [Typh](https://x.com/crispytyph/status/1928246547604496745).

## Разработчик

[Maklyxa69 (@qqew666)](https://github.com/qqew666)

## Скачать


Обе версии содержат игровые ресурсы и работают офлайн. Прогресс хранится отдельно в каждой установке.

## Сборка

Общие игровые файлы лежат в `game/`. Чтобы открыть их в обычном браузере, запусти `python3 -m http.server --directory game`.

- Windows x64 на Linux и macOS с Go 1.25 — `./scripts/build-windows.sh`.
- Android на Linux с JDK 17+, Android SDK Platform 34, Build Tools 34.0.0 и [R8 8.9.35](https://storage.googleapis.com/r8-releases/raw/8.9.35/r8.jar) — задай `ANDROID_SDK_ROOT`, `KISS_R8_JAR`, `KISS_ANDROID_KEYSTORE` и `KISS_ANDROID_STOREPASS_FILE`, затем запусти `./scripts/build-android.sh`. Укажи абсолютные пути к JAR-файлу R8, хранилищу подписи и отдельному файлу с паролем. Псевдоним ключа можно задать через `KISS_ANDROID_KEY_ALIAS`. Значение по умолчанию — `kiss-club`.

Сборки появляются в `out/`. Лицензии сторонних компонентов находятся в `game/vendor/` и `windows/licenses/`.

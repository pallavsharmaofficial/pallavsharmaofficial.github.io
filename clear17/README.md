# Clear in 17

A 17-day program to stop cigarettes, beedis and joints: daily lessons, tasks, guided self-hypnosis sessions, a craving SOS and a progress tracker.

- Web: https://pallavsharmaofficial.github.io/clear17/
- Android: https://github.com/pallavsharmaofficial/pallavsharmaofficial.github.io/releases/download/clear17-android/clear17.apk

`index.html` is the whole app (no build step). Progress is stored on the device in `localStorage`.
The Android wrapper in `apps/clear17-android` loads this page and exposes `window.Clear17Android`
(`speak`, `stop`, `keepAwake`, `setReminders`, `cancelReminders`). It is rebuilt by
`.github/workflows/clear17-apk.yml` only when the wrapper changes; content changes here go live on push.

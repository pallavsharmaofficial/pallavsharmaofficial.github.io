# HoopLock on this site

| Path | What |
|---|---|
| `/hooplock/` | Shop owner's guide (Hindi / English) |
| `/hooplock/app/` | HoopLock shop app, built in **practice mode** (sample shop, runs fully in the browser) |
| `/hooplock/agent/hooplock-agent.apk` | Locker app the provisioning QR installs on customer phones (pilot signing key) |

Source: `pallavsharmaofficial/brandhoop`, branch `claude/keen-ptolemy-7q2r65`, folder `hooplock/`.

## Rebuild the app

Practice mode (what is here now):

```bash
cd hooplock/console && flutter build web --release --no-web-resources-cdn --base-href /hooplock/app/ --dart-define=HOOPLOCK_DEMO=true
```

Live, once the HoopLock server runs at https://YOUR-SERVER:

```bash
cd hooplock/console && flutter build web --release --no-web-resources-cdn --base-href /hooplock/app/ --dart-define=API_BASE=https://YOUR-SERVER
```

Copy `build/web/` over `hooplock/app/` here. The server must allow this origin (it does: CORS is open).
On the server set `AGENT_APK_URL=https://pallavsharmaofficial.github.io/hooplock/agent/hooplock-agent.apk`.

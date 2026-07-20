# Huru Radio

A free, 100% ad-free web-based radio player streaming live Kenyan FM stations.

## Features

- 🎵 Live streaming: 35 Kenyan FM stations, including Classic 105, Hope FM, Waumini FM, Kiss FM, Ghetto Radio, Radio Citizen, Radio Jambo, Capital FM, Homeboyz Radio, Kameme FM, and more
- 🚫📢 No ads, ever
- ⭐ Favorites tab — star a station to pin it, then switch to the Favorites tab to see only your stations
- 🔍 Search — filter the station list by name or frequency
- 🔁 Remembers your last-played station and volume level across reloads
- ⚡ Auto-retry buffering — if a stream stalls, it reconnects automatically instead of requiring manual clicks
- ⚠️ Flags stations that recently failed to connect, so you're not replaying a dead stream blind
- 📱 Responsive design — works on desktop, tablet, and mobile
- 🎨 No frameworks, no build step — plain HTML5, CSS3, and vanilla JavaScript

## Project structure

```
index.html   - page structure
styles.css   - all styling
app.js       - player logic (stations, playback, favorites, volume, watchdog)
package.json - project metadata
```

## Running locally

No build step needed — just open `index.html` in a browser, or serve the folder with any static file server:

```powershell
npx serve .
```

## Deploying

This is a static site, so any static host works. Easiest path with [Vercel](https://vercel.com):

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com), **Add New Project** → **Import Git Repository** → select this repo.
3. Framework preset: **Other**. Leave build/output settings as default (no build command needed).
4. Click **Deploy** — you'll get a live URL in about a minute.

GitHub Pages, Netlify, or Cloudflare Pages work the same way (point them at the repo root, no build command).

## Progressive Web App / Play Store

The app is a PWA (`manifest.json` + `sw.js`), which makes it installable straight from a browser ("Add to Home Screen") and is the required first step before packaging for Google Play.

To publish to Play Store:

1. Deploy to a live HTTPS domain (already done - see Deploying above).
2. Go to [pwabuilder.com](https://www.pwabuilder.com), enter the live URL, and let it validate the manifest/service worker/icons.
3. Use its "Package for stores" → Android option to generate a signed `.aab` file. This step also generates the `assetlinks.json` content needed to verify your domain owns the app - host that file at `/.well-known/assetlinks.json` on this same domain.
4. Create a [Google Play Console](https://play.google.com/console/signup) developer account (one-time $25 fee + identity verification).
5. Create a new app, upload the `.aab`, fill in the store listing (icon, screenshots, description, privacy policy URL, Data Safety form), and submit for review.

The app itself stores nothing on a server - favorites, volume, and last-played station live only in the browser's `localStorage` - so the Data Safety form can honestly say "No data collected or shared."

## Adding a station

Add an entry to the `stations` object in `app.js`:

```js
mystation: {
    name: 'My Station',
    tagline: 'Tagline here',
    url: 'https://stream-url-here',
    freq: '99.9 FM',
    icon: '📻'
}
```

The station selector, favorites, and playback all pick it up automatically — no other changes needed.

## License

For personal use only. Respect the copyright and licensing terms of each original radio stream.

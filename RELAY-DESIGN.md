# Relay / status-check server — design (not deployed)

This document sketches how Huru Radio could get server-side help with stream
reliability, without committing to building it yet. It's here so the
decision is easy to revisit later.

## The two things "a server" could mean

There are two very different designs hiding under "add a relay," and they
have very different cost and privacy implications. Worth separating them
clearly before deciding anything.

### Option A: Full audio proxy (not recommended)

The server sits between every listener and every station, re-streaming the
audio through itself (`listener → our server → station origin`).

What it would buy us: the server could retry a flaky origin faster/more
aggressively than a browser reasonably should, and could in theory hold a
short buffer to smooth over micro-outages.

Why it's a poor fit here:

- **Bandwidth cost scales with listening time, not request count.** Unlike
  a typical web API, audio streaming is sustained transfer for as long as
  someone listens. A handful of people leaving a station on in the
  background for hours is real, ongoing egress cost — this is a
  fundamentally different cost shape than the free tiers most serverless
  platforms are built around.
- **It breaks the core privacy claim.** Right now `privacy.html` can
  honestly say the connection is direct, device-to-station, and we never
  see it. A full audio proxy means every listening session flows through
  infrastructure we run — even with zero logging, that's a materially
  different claim to make and defend.
- **It doesn't fix the actual problem.** If a station's origin server is
  down, proxying through us doesn't make the origin less down. The main
  thing it buys is faster/more retries, which a client can already do
  (see the backed-off retry work already shipped).

### Option B: Lightweight status-check service (recommended if this gets built)

A small scheduled job — not in the audio path at all — periodically checks
all 34 stream URLs from the server side and publishes the result as a tiny
static JSON file. The app fetches that file on load (one small request,
not sustained streaming) and uses it to pre-populate the "may be down"
warnings, instead of relying purely on each individual browser's own
local failure history.

```
[cron, every 5–10 min] → HEAD/short GET each of the 34 stream URLs
                        → write station-status.json  { classic105: "up", heroradio: "down", ... }
                        → serve as a static file (same host as the rest of the site)

[client app, on load]  → fetch station-status.json (best-effort, ignored if it fails)
                        → merge with the existing local stationHealth data already in app.js
```

Why this is the better-scoped version:

- **Cheap.** It's a periodic small request per station, not continuous
  audio bandwidth. This comfortably fits inside any serverless free tier
  (Cloudflare Workers Cron Triggers, GitHub Actions on a schedule writing
  to the repo, Render cron jobs, etc.).
- **The audio itself stays direct.** Listening traffic never touches our
  infrastructure — only a small status file does. The privacy policy
  would need one honest addition (see below), not a rewrite of its central
  claim.
- **Solves a real gap.** Right now a brand-new user has zero signal about
  a flaky station until they personally hit a failure (or it's one of the
  two hardcoded seed stations). A shared, server-checked status feed means
  everyone benefits from *any* listener's — or the cron job's own —
  detected outage, in near-real time, not just their own device's history.
- **CORS-free.** Browsers can't reliably health-check most of these
  stream hosts client-side (many don't send CORS headers, so a `fetch()`
  health-check from the browser would just fail regardless of the
  station's actual status). A server-side check doesn't have that
  restriction.

## What would need to change

**New, small piece of infrastructure:**
- A scheduled job (cron) that does a `HEAD` or short-timeout `GET` against
  each of the 34 URLs in `app.js`'s `stations` object and records
  up/down + last-checked time.
- Somewhere to publish the result as a static JSON file the existing
  static site can serve — no dynamic server needed for the client-facing
  side.

**In `app.js`:**
- On load, fetch `station-status.json` (with a short timeout and silent
  failure — the app must work identically if this file is missing or
  unreachable, exactly like today).
- Feed its result into the existing `isFlakyStation()` logic as an
  additional signal alongside the local per-device `stationHealth` state,
  rather than replacing it — a station the fleet-wide check says is fine
  but that has failed twice in a row *for this user* should probably still
  show the warning for that user.

**In `privacy.html`:**
- One new paragraph, something like: *"Once a minute-ish, our server
  checks whether each station's stream is currently reachable, so the app
  can warn you before you tap a dead station. This check does not involve
  your device or any of your data — it's a background job that talks
  only to the radio stations' own servers. The audio you listen to is
  still a direct connection between your device and the station; it never
  passes through anything we run."*
- The "we don't have a server" line would need to become something like
  "we don't have a server in your listening path" — a real, if small,
  change to that claim that's worth being upfront about rather than
  glossing over.

## Rough cost/hosting notes (not a commitment, just orientation)

- A cron job hitting 34 URLs every 5–10 minutes is a trivial workload —
  this comfortably fits free tiers on Cloudflare Workers, GitHub Actions,
  Render, or Fly.io. Realistic ongoing cost: $0/month at this scale.
- No database needed — the output is one small JSON file, which can be
  committed back to the repo/host alongside the existing static files.
- Domain/TLS: none needed beyond what already exists for the static site.

## Recommendation

If this gets built, build Option B, not Option A. It's cheap, keeps the
core "direct connection, no listening data touches us" privacy claim
almost entirely intact, and actually closes a real gap (cold-start users
have no station-health signal at all today). Option A doesn't solve
anything Option B and the already-shipped client-side retry/cancel logic
don't already cover, and it's the one that would actually cost real money
and real privacy-policy trust.

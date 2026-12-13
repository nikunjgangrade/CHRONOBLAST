# ChronoBlast v10

ChronoBlast is a browser-based focus timer/PWA. **`ChronoBlast_V10.html` is the canonical app**; `index.html` redirects there. The V6/V7/V9 files are retained as historical snapshots and are not maintained.

## Run locally

Service workers and installable PWA behavior require HTTP(S), not `file://`. With Python installed, run `python3 -m http.server 8000` from this directory and open `http://localhost:8000/`. On GitHub Pages, deploy the repository contents as a static site. The service worker uses scope-relative URLs for repository subpaths.

## Features and data

- Timers, tasks, focus reports, and preferences run client-side.
- Browser storage is local to the origin/device; clear browser storage only after exporting anything you need.
- Session history is capped to the newest 5,000 records to keep local storage responsive. Export important history regularly.
- Calendar export is optional. Configure an OAuth 2.0 Web client in Google Cloud, enable Google Calendar API, and authorize the deployed origin. Events use deterministic IDs so retries do not create duplicates.
- Offline shell updates use a versioned service-worker cache. The app requests fresh shell assets when online and falls back to cached files offline.

## Verify

Run `npm test` to execute the source-level regression checks. For browser behavior, manually verify timer pause/reload/resume, daily totals near local midnight, offline launch, and Calendar retries with a test calendar before publishing changes.

# internship-dash

internship search dashboard — March 2027, Singapore, BBA profile.

## Live sheet sync

The app polls the **public** Central Internship Tracker sheet every 60s
(`ROLES` / `LEADS` / `PEOPLE` tabs via the gviz CSV endpoint) and re-renders
automatically when the data changes — add a LinkedIn profile or role in the
sheet and it shows up here within a minute. The header shows `● live · synced …`
(or `○ cached` if the sheet is unreachable). Overrides are keyed by
company+role / LinkedIn, so they survive sheet edits. Env: `SHEET_ID`,
`SYNC=0` to disable, `SYNC_INTERVAL` seconds.

## Rotating backdrops

Drop images into `static/backdrops/` — one is picked at random on each server
boot (`GET /api/backdrop`).

## Run

```bash
python3 app.py
# open http://localhost:8787
```

Binds to `127.0.0.1` only. Default port **8787** (`PORT`/`HOST` env vars override; clear error if busy).
Python 3.8+ standard library only — no pip install needed. Monochrome liquid-glass UI: the exact uploaded glass-sculpture image as the fixed backdrop (static/backdrop.png, cover) on black, grey glass panels, white/grey text, no accent color (warmth comes from the image itself); the exact uploaded monkey photo as logo (static/logo.png, header + favicon v7). No build step, no CDN.

## Tabs

- **Overview** — two big clickable glass cards: **Relevant March offers** (opens a simplified offer list) and
  **People contacted** (opens contact bubbles; updates automatically as you mark Sent in Outreach).
  Below: a pipeline **funnel** (relevant → explicit March → packets ready → applied), canonical role-family bars
  (each role counted once in its primary family), and an inbox-style **Follow-ups & deadlines** list
  (application deadlines + people to follow up with, last-contacted dates).
- **Pipeline** — explicit-March roles + confirm-March leads in one table. Filters: search, **BBA-relevant only**
  (default on; hides tech/IT/cyber/security/engineering/quant roles), **Explicit March only**. Status dropdown per
  row (saved locally), portal links, notes/eligibility flags, CSV export (`/api/export.csv`).
- **Outreach** — one list of people: Name, Company, Position, Why connect, LinkedIn, Status (sent / not sent, editable).
- **About** — search criteria/method, blockers/tasks, run help.

## Files

- `app.py` — stdlib HTTP server (`/`, `/static/*`, `/api/data`, `/api/override`, `/api/export.csv`)
- `static/` — SPA (vanilla JS, inline SVG charts) + `logo.png` (your exact monkey image, header + favicon)
- `data/*.json` — exported 2026-11-23 from the Drive sheet; updated 2026-11-24 from the conversation log in INTERNSHIPSTER
  (added *SCAPE Programmes Intern + MAS Polytechnic Mar-2027 as explicit-March; SGC/AHK as confirm-March lead;
  people list curated to the French network: FCCS/FrenchTech SG tier-1 + French-speaking SG recruiters) `AI HQ → Projects → INTERNSHIPSTER → "March 2027 Internships - Singapore"`
  plus `Au MINE IN/SH - lenny` (contacts/outreach). Local edits persist in gitignored `data/overrides.json`.
- `src/` + `parse_sheets.py` — re-export pipeline to refresh `data/*.json` from the Drive sheet

## Custom outreach lists ("+ New list")
The **Outreach** tab has a green **+ New list** button next to the search bar. Paste a shareable
Google Sheets link built on the *Outreach List Template* (in Drive → INTERNSHIPSTER; columns:
Name / Company / Role / LinkedIn link / Status / Angle — share it "anyone with the link can view").
The server imports it via the public gviz CSV endpoint into `data/lists/` (gitignored) and renders
each list as its own panel under the main people table. The **Angle** column is stored but never
rendered on the site — it lives only in the sheet.

Status on imported lists is a slider: red ✗ ↔ green ✓, no text. Toggles POST to `/api/lists/status`,
persist locally, and — if `SHEETS_WEBHOOK_URL` is set (see `scripts/sheets_webhook.gs`) — write
TRUE/FALSE back into the source sheet's Status column.

## Backdrop pool (UI upload)
About tab → **+ Add backdrop** uploads an image (png/jpg/webp, ≤15 MB) into `static/backdrops/`.
One image is picked at random on each server boot (`GET /api/backdrop`); a freshly uploaded one is
shown immediately.

## Security
No API keys or secrets in the repo (scanned, working tree and history). `data/overrides.json`,
`data/live_cache.json`, `data/lists/`, `.env*` and logs are gitignored. Set `SHEET_ID`/`PORT`/`HOST`
via environment variables only.

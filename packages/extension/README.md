# Kakuro Revisited — browser extension

Manifest V3 side panel extension. Offline Kakuro puzzles, five levels, pencil notes, timer.
No network calls, no ads, no tracking.

## Layout

| Path | Role |
|------|------|
| `manifest.json` | MV3 manifest, `sidePanel` + `storage` permissions, strict CSP |
| `src/service-worker.ts` | Sets `openPanelOnActionClick` on install and startup. Holds no state. |
| `src/sidepanel.ts` | Side panel controller: rendering, input, timer, worker bridge |
| `src/state.ts` | Pure game state: values, notes, selection, mistake checks |
| `src/storage.ts` | Validated `chrome.storage.local` reads and writes, fail-open |
| `src/worker.ts` | Puzzle worker. Runs the offline generator off the UI thread |
| `src/protocol.ts` | Message contract between panel and worker |
| `src/links.ts` | Store and site links. iOS link empty until a listing exists |
| `src/styles.css` | Side panel styles, light and dark |
| `scripts/` | Build, icons, screenshot, verify, zip |

State lives in `chrome.storage.local` under `kakuro:state:v1` and `kakuro:settings:v1`.
The service worker is stateless, so a worker restart never loses progress.

## Commands

```bash
pnpm install          # once, from the repository root
pnpm --filter @kakuro/extension build      # bundle to dist/
pnpm --filter @kakuro/extension icons      # rasterize app SVG to PNG icons
pnpm --filter @kakuro/extension verify     # Playwright smoke test
pnpm --filter @kakuro/extension screenshot # store screenshot
pnpm --filter @kakuro/extension zip        # store-ready ZIP
pnpm --filter @kakuro/extension typecheck
```

`verify`, `screenshot`, and `icons` need Playwright. They use the local install when present and
otherwise fall back to `C:/dev/logisim_revisited/packages/app`, `C:/dev/app-store-screenshots`, or
`D:/dev/app-store-screenshots`.

## Load unpacked

1. `pnpm --filter @kakuro/extension build`
2. Open `chrome://extensions`, enable Developer mode.
3. Load unpacked, pick `packages/extension/dist`.
4. Click the toolbar action. The side panel opens.

## Store notes

- `offline_enabled` is set; the extension makes no requests at runtime.
- Permissions are `sidePanel` and `storage` only.
- CSP blocks inline script, inline handlers, `eval`, and remote code.
- iOS App Store link is intentionally blank in `src/links.ts`; the footer hides it while empty.
- `screenshots/store-1280x800.png` is the 1280×800 Chrome Web Store listing capture, and `screenshots/sidepanel.png` is the 400×820 side panel capture.
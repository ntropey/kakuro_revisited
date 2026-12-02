# Chrome Web Store Listing — Kakuro Revisited

> Last Updated: 2026-11-25

## Store Listing

**Extension Name** [REQUIRED]
Kakuro Revisited

**Short Description** [REQUIRED]
Offline Kakuro puzzles in your browser side panel. Five levels, pencil notes, timer. Zero ads, zero tracking.

**Detailed Description** [REQUIRED]
Play classic Kakuro cross-sum puzzles directly in your browser side panel without leaving your current tab.

Every puzzle is generated locally on your device and verified to have a single logical solution, with no guessing required.
Choose from five difficulty levels ranging from Trivial warm-ups to Extreme challenges.
Keep track of candidate digits with built-in pencil marks, check for mistakes anytime, and pause or resume without losing your board.
Works 100% offline with zero ads, zero accounts, and zero analytics.

How to play:
1. Click the Kakuro Revisited toolbar button to open the side panel.
2. Select a difficulty level from the dropdown.
3. Click any white cell (or move with arrow keys) and enter digits 1–9 using the pad or your keyboard.
4. Toggle Notes (or press N) to jot down candidate digits in a cell.
5. Use Check whenever you want to verify placed digits.

Your current puzzle, pencil marks, elapsed time, and difficulty preference stay saved locally in your browser between sessions.

Website: https://kakurorevisited.com/
Publisher: https://revisitedlabs.com/

**Category** [REQUIRED]
Fun

**Single Purpose** [REQUIRED]
Lets users play offline Kakuro cross-sum logic puzzles in the browser side panel.

**Primary Language** [REQUIRED]
English

## Graphics & Assets

| Asset | Dimensions | Status | Filename |
|-------|-----------|--------|----------|
| Store Icon [REQUIRED] | 128×128 PNG | ✅ Ready | `icons/icon-128.png` |
| Screenshot 1 [REQUIRED] | 1280×800 | ✅ Ready | `screenshots/store-1280x800.png` |
| Side Panel Reference | 400×820 | ✅ Ready | `screenshots/sidepanel.png` |

### Screenshot Notes
`screenshots/store-1280x800.png` presents the live Kakuro Revisited side panel alongside key benefits: 100% offline puzzle engine, unique logic solutions, and zero ads or tracking.

## Permissions Justification

| Permission | Type | Justification |
|------------|------|---------------|
| `sidePanel` | permissions | Displays the Kakuro puzzle board, controls, and digit pad inside Chrome's side panel when the user clicks the extension toolbar icon, allowing play alongside any open tab. |
| `storage` | permissions | Saves the player's current puzzle board, placed digits, pencil marks, elapsed timer, difficulty selection, and played puzzle history locally via `chrome.storage.local` so progress persists across panel closes and browser restarts. |

No `host_permissions` are requested. The extension never accesses web page content or makes network requests.

## Privacy & Data Use

### Data Collection

**Does the extension collect user data?** No

| Data Type | Collected? | Transmitted Off-Device? | Purpose | Shared with Third Parties? |
|-----------|-----------|------------------------|---------|---------------------------|
| Personally identifiable info | No | No | — | No |
| Health info | No | No | — | No |
| Financial info | No | No | — | No |
| Authentication info | No | No | — | No |
| Personal communications | No | No | — | No |
| Location | No | No | — | No |
| Web history | No | No | — | No |
| User activity | No | No | — | No |
| Website content | No | No | — | No |

### Data Use Certification
- [x] Data is NOT sold to third parties
- [x] Data is NOT used for purposes unrelated to the extension's core functionality
- [x] Data is NOT used for creditworthiness or lending purposes

## Privacy Policy

**Privacy Policy URL** [REQUIRED]
https://kakurorevisited.com/privacy/

## Distribution

**Visibility**: Public
**Regions**: All regions

## Developer Info

**Publisher Name** [REQUIRED]
Revisited Labs

**Contact Email** [REQUIRED]
support@revisitedlabs.com

**Support URL / Email** [RECOMMENDED]
https://kakurorevisited.com/

**Homepage URL** [RECOMMENDED]
https://kakurorevisited.com/

## Version History

| Version | Date | Changes | Status |
|---------|------|---------|--------|
| 1.0.1 | 2026-12-02 | Added `homepage_url` (`https://kakurorevisited.com/`) and bumped version to align publisher display name (`Revisited Labs`) across Edge Add-ons & Chrome Web Store. | Ready |
| 1.0.0 | 2026-11-25 | Initial release: offline side panel Kakuro board, 5 difficulty levels, pencil notes, mistake check, timer, and local progress persistence. | Published |

## Review Notes

### Known Issues / Limitations
- Runs 100% offline; uses `chrome.storage.local` (not `chrome.storage.sync`), so no data leaves the user's device.
- Confirm before submitting that the Privacy Policy URL and Contact Email match the Chrome Web Store Developer Dashboard account.

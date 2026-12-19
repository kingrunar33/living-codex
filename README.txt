THE LIVING CODEX — v0.1
A local-first real-life RPG prototype. No dependencies, paid service, or ChatGPT required.

QUICK START (computer)
Extract the ZIP and open index.html in a modern desktop browser. If the browser blocks local file storage, use a local server instead. Local file storage behavior varies by browser. Export a backup before changing how you open the app.

LOCAL SERVER (optional; requires Python 3)
Open a terminal in this extracted folder and run: python -m http.server 8000
Open http://localhost:8000 in your browser. Stop server with Ctrl+C. Offline installation works only on supported secure origins (HTTPS or localhost).

PUBLISH / INSTALL ON IPHONE
1. Create a GitHub repository, upload the contents of this folder (index.html should be at the root), and keep private backup JSON files out of the repository.
2. In Settings > Pages, select Deploy from a branch, choose main and /(root), then save. GitHub Pages availability depends on account/repository settings. An alternative static HTTPS host also works.
3. Open the published HTTPS URL in iPhone Safari, choose Share > Add to Home Screen, turn on Open as Web App if offered, and Add.
4. Open the app online once to allow offline assets to cache. Export backups periodically from Settings. Browser and installed app may have separate storage. Restore a backup to transfer progress; no automatic sync.

FEATURES
Six interactive territories, character profile, custom quests, repeat/undo, XP and levels, attribute ranks, achievement milestones, journal, local storage, JSON export/restore. XP thresholds: 250 per character level, 100 per attribute rank. All XP comes from completed quests and is attributed to the selected territory. These game scores do not measure human ability.

LIMITS
Prototype, not an App Store package, hosted service, multiplayer game, or AI companion. Browser local storage is not encrypted and can be cleared; backups are also unencrypted. No external requests except the app's own assets when hosted. The territory interface is a menu-based world, not a navigable 3D environment. Starting title and XP values are provisional. For future releases change the service worker cache version when assets change.

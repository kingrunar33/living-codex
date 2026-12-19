THE LIVING CODEX — v0.3 JOURNEY EXPERIENCE (development)

A player-created real-life journey tracker. Begin one or many custom journeys; define personal checkpoints; select them on an interactive path, reach or reopen them, and visualize progress. Record moments on the journey timeline, or create quests linked to a journey. The Codex still accepts custom types, tags and links, and derives suggestions from recorded data. All content is supplied by the player. No starter goals, archetypes, categories, stories or private inputs are bundled.

DATA
Version 3 uses local storage key living-codex-journey-v3. If a version 2 shell is present and no version 3 save exists, the app validates and copies prior profile, quests and Codex entries; these start unlinked. The original shell and Genesis saves remain untouched and can be exported if present. Version 2 backups can also be imported into version 3. Backups and local storage are unencrypted. No AI, accounts, cloud synchronization or server is connected.

RUN
Serve this directory via a static HTTPS host or local server (python -m http.server 8000). Open the served URL in a modern browser. Test the responsive interface, home-screen installation and offline behavior before deploying. core.js contains the reusable data engine; app.js contains UI; styles.css contains neutral map visual design; sw.js caches app assets. Run core regression tests using node --test tests/core.test.js.

MILESTONE PROGRESS
Completion ratio is based solely on the player's created checkpoints. Checkpoints can be reached or reopened. XP is optional on quests and is based only on completion. No human ability claims, punitive streaks or coerced reward mechanics. No automatic advice or generated archetypes.

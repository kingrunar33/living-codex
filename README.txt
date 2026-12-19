THE LIVING CODEX — v0.2 UNIVERSAL SHELL

A blank, local-first, reusable RPG and knowledge framework. There are no seed campaigns, archetypes, territories, quests, record types or rewards. The player supplies these.

HOW TO RUN
Serve this directory with any static HTTPS host or a local Python server (python -m http.server 8000). Open index.html from the served URL. The manifest and service worker support installable/offline use on supported browsers; actual iPhone offline testing remains required.

STRUCTURE
index.html: app shell.
styles.css: neutral presentation layer.
core.js: versioned data engine independent from UI; validation and operations.
app.js: UI, local storage and backups.
sw.js: app asset caching, versioned per release.

DATA
The v0.2 key (living-codex-shell-v2) is intentionally isolated from the v0.1 key (living-codex-v1). Original Genesis data is never migrated, altered or deleted by this version; export it via Settings if available in the same browser. The new format has an optional custom profile, quest ledger and free-form Codex records (custom type, tags, and links to existing records). Experience is optional and user-defined per quest. There are no default attributes or leveling thresholds. The discovery layer derives recurring types, tags and suggested links from the player's actual records; connections require player approval. This is deterministic local pattern matching, not AI learning. Version 2 backups are validated before restoration. Data and backups are unencrypted and live solely on the device. No AI, cloud service, or authentication is connected.

NEXT
Test the blank flow, usability, responsive layout, offline PWA installation and backup restoration before merging. Future work: user-defined field schemas, archetype generation through a consent-based AI integration, theme/expansion templates, authentication and backend, MCP tools. Do not upload private backups to this public repository.

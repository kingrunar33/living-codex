THE LIVING CODEX — v0.4.1 AWAKENING — GUIDED CHECKUP

A personal-first digital RPG shell with one core character and player-created forms. No preloaded names, identities, archetypes, journeys, quests, tags or rewards. This branch includes the Journey Experience foundation from v0.3.

AWAKENING
First use opens a guided, one-question-at-a-time discovery checkup: chosen name, everyday roles, interests, skills, values, aspirations, imagery, optional personal note. Short answers and skipping personal questions are encouraged; finish early, return to earlier answers, or review/edit any answer before selecting a signature. Submitted answers and the current question are saved locally. Existing v4 profiles remain compatible. The Forge offers a guided checkup anytime without altering the adopted signature. Player-provided interests, abilities, values, aspirations and imagery are used to compose local candidate titles and lore. Candidates are deterministic, not AI-generated or guaranteed globally unique; the player can edit them or create a signature from scratch. Saving personal information and recording experience never changes the signature automatically. Only adopting a proposal changes it. Previous signatures are retained in history. A structured AI prompt can be reviewed and manually copied; nothing is sent to any service. Paste a conforming JSON response to preview imported proposals without automatic adoption. The future AI service should return structured suggestions only, and must not mutate the player record without approval.

FORGE & BEYOND
The core character has a signature archetype, profile and persistent lifetime XP. The Beyond permits player-authored potential forms with optional prerequisites linked to existing quests. When all required quests are complete, a form becomes available; transformation is voluntary and never awards duplicate XP. Undoing a required quest returns an unavailable active form to core. Removing a quest linked to a form is blocked until the form is removed. No preloaded forms exist. Journey and Codex retain structured player-created content.

DATA & PRIVACY
Version 4 uses living-codex-awakening-v4. If no v4 save exists, a valid v3 journey or v2 shell save is copied into v4 without modifying the original. Genesis v1 stays separate. v2/v3 exports can be imported; older local saves can be exported from Settings if present. Data is stored on this device; backups are unencrypted. There is no external AI service, auth, cloud sync, shared database or secret API key. Do not upload private player backups to the public repository.

TEST
Serve the app on a static HTTPS host or local server (python -m http.server 8000). Run node --test tests/core.test.js. Verify first-use flow, proposal selection/editing and rejection, signature history, quest prerequisites, mobile layout, service worker and backups before live deployment.

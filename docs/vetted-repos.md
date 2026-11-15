# Vetted outside repos

Outside code Maximus asked about, checked before use. Each entry names the exact version that was read: a later version
is new code and needs a fresh look. "Checked" means: read without running anything, searched for hidden install
scripts, scrambled code, downloads that run on the spot, secret uploads and stolen-password paths; license read.

Saved here so the Archivist (or a later session) can pick them up. Only anyCreature is copied into this repo.

## Copied in

### anyCreature: `tools/anycreature/`
- https://github.com/Ariescar/anyCreature: MIT, v1.2.0, commit `88041c1` (21 Sep 2026). ~480 stars.
- Turns one JSON description into a rigged, animated 3D creature (`.glb`). Node + Python, no browser.
- **Verdict: clean.** No network calls in the engine. Setup installs `three` (npm) and numpy, pillow, scipy (pip).
- **Watch:** `harness/publish.mjs` uploads to gobkit.com (CC0), only after an explicit yes. The `cards/` guides
  steer AI helpers and tell them not to mention token costs. Details in `tools/anycreature/ORIGIN.md`.

## Saved for later (not copied)

### VoiceStudio
- https://github.com/debpalash/VoiceStudio: AGPL-3.0, commit `dea861c` (11 Nov 2026). ~108k stars (28k in the
  reel weeks earlier: stars show popularity, not safety).
- Local voice cloning, dubbing, transcription; 16 voice engines. Electron rewrite in progress.
- **Verdict: genuine, active.** The `.exe` files in `bin/` are empty placeholders.
- **Watch:** scammers post fake "fix" commands in its issues; the project runs a bot to delete them. Never paste a
  command from an issue or comment. Install from the GitHub Releases page, not `irm … | iex` (that runs whatever
  the site serves that minute, unchecked). AMD GPU support is only RX 6000 (experimental); older cards run on CPU,
  slowly. Overlaps Maximus's own Voice Studio (Kokoro + his cloned voice). AGPL: if it ever runs behind a public
  website, that site's code must be shared too.

### VibeVoice
- https://github.com/microsoft/VibeVoice: MIT, commit `16fb2cb` (8 Oct 2026). Official Microsoft.
- **Verdict (first given 8 Nov, unchanged):** genuine, but the long-form voice code was pulled in Sept 2025 over
  misuse, it is marked research-only (not for commercial use), and it needs an NVIDIA GPU to run well.

### Social Analyzer
- https://github.com/qeeqbox/social-analyzer: AGPL-3.0, commit `c585f42` (8 Nov 2026). ~24k stars, since 2020.
- Finds a person's profiles on ~1,000 sites by name (OSINT).
- **Verdict: genuine tool.** Use it on yourself only (to see what's findable about you). Running it on other people
  is tracking them, and breaks many sites' terms.

### World Monitor (the "koala" one)
- https://github.com/koala73/worldmonitor: AGPL-3.0, commit `b67e3a3` (11 Nov 2026). ~90k stars, very active.
- Live dashboard of world news, markets, conflicts, flights and ships, with AI summaries. Big (≈10k files).
- **Verdict: genuine.** Install scripts only build local files; Telegram calls are its own alert feature; a long
  string in the code is a list of military aircraft IDs. Keys marked `VITE_` are the kind meant to be public, and
  its docs say not to put the ship-tracking key there in production.
- **Watch:** self-hosting needs many accounts and API keys (some paid). Use the public site before building on it.
- Picked instead of `hipcityreg/situation-monitor`, which has no license (no permission to reuse), stopped in Jan
  2026, and sends an API key through a stranger's proxy server.

## Checked, not saved

Janas (experimental, needs far more memory than Maximus's PC), BLA (makes code hard for AI to read; not needed for
server-side code), AutoGPT, OpenHuman, Multica (real AI-agent platforms; overlap with Claude; extra license rules on
AutoGPT's platform and Multica).

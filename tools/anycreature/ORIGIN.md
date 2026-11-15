# Where this folder came from

A copy of **anyCreature** by Ariescar, MIT license (kept in `LICENSE` here, as MIT requires).

- Source: https://github.com/Ariescar/anyCreature
- Version: 1.2.0, commit `88041c1efb316370dd78963f422decd854fd9067` (21 Sep 2026)
- Copied: 11 Nov 2026, at Maximus's request, after a security read (see `docs/vetted-repos.md`)
- Nothing in this folder is changed from the original, except this note.

It is **not part of the website**: Next.js never loads it, and ESLint skips it. It's a tool that
turns one JSON description into a 3D creature (`.glb`), run by hand on a computer.

Before using it, know two things:

1. `harness/publish.mjs` uploads a finished creature to **gobkit.com** (the author's company), under CC0 (anyone may
   use it). It runs only after an explicit "yes" for that creature. Answer **no** unless you mean to give it away.
2. The guides in `cards/` are written to steer an AI helper. They tell it not to raise token costs. Long
   creature sessions can use a lot of tokens, so ask before starting one.

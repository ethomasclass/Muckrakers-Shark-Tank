# The Searchlight Fund: Muckrakers

A Shark Tank-style investing game for the Progressive Era (9th-grade US History, one 45–50 minute period). It's New York, 1906. The class is the board of *The Searchlight*, an invented magazine with a $1,000 Story Fund. Five real muckrakers pitch their crusades in first person: Jacob Riis, John Spargo, Ida Tarbell, Ida B. Wells-Barnett and Lincoln Steffens. A sixth pitcher, the invented yellow journalist Chester "Scoop" Malloy, is the trap. **Where Are They Now** reveals what each story really changed, by 1920 and in the long run.

Built on the For Lease engine (`ethomasclass/eastgatesharktank`), which is built on The Tank (`ethomasclass/transportrevshark`).

## Using it in class

- **Class game (projector):** *Start class game*. Publisher Cornelia Hale gives a 60-second briefing with the three tests (is it true, does it matter, is there a fix). Then come six pitches, each with a prospectus card, a voiced pitch with exhibits, 2 of 6 questions, and the decision. **Where Are They Now** is behind the teacher password.
- **Catch-up:** the same game on one device, investing on screen.
- **Teacher tools** (password): period, pitch order and shuffle, questions per pitch, decision clock, music, math-check calculator, leaderboard, and debrief notes.
- **Worksheet:** `handout.html` (two pages).

## Where things live

| What | File |
|---|---|
| Plan, scripts, Flow art prompts | `docs/GAME_PLAN.md`, `docs/SCRIPTS.md`, `docs/FLOW_PROMPTS.md` |
| Briefing and pitch scripts | `content/scripts.json` |
| Pitchers and prospectus cards | `content/pitches.json` |
| Exhibits (title, lead, facts, cue word) | `content/exhibits.json`; drawn cards in `js/art/cards.js`, Flow scenes in `assets/img/` |
| Question bank | `content/faq.json` |
| Payouts, reveal pages, clues, debrief | `content/teacher.enc.json` (encrypted) |
| Character sprites | `assets/sprites/<id>/`, listed in `content/sprites.json` (stand-ins in `js/chars.js` until then) |
| Voices and word timings | `assets/audio/` (`tools/voice.py`, ElevenLabs) |

### Teacher-only content

```sh
node tools/teacher_bundle.mjs decrypt   # writes content/teacher.json (git-ignored)
node tools/teacher_bundle.mjs encrypt   # a new password here changes it
```

> `docs/GAME_PLAN.md` lists the payouts for review. Remove that table before making the repo public.

## Hosting

`.github/workflows/pages.yml` publishes to GitHub Pages on every push to `main` (Settings → Pages → Source: GitHub Actions; the repo must be public, or on a plan that allows Pages for private repos). To try it locally: `npx http-server`.

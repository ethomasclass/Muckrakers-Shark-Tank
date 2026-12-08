# The Searchlight Fund: Muckrakers Edition — Game Plan

9th-grade US History, Progressivism mini unit. One 45–50 minute period.

It's New York, 1906. Back in April, President Roosevelt gave this kind of reporter a name: the **muckrakers**. The class plays the board of **The Searchlight**, an invented monthly magazine with a **$1,000 Story Fund**. Five real muckrakers pitch their crusades in first person, each built from the writing samples in the original packet. A sixth pitcher, an invented yellow-press reporter, is the trap. After the last pitch, **Where Are They Now** (teacher password) shows what each crusade actually changed, both by 1920 and in the long run.

The game runs on the For Lease engine (`ethomasclass/eastgatesharktank`), which already has the narrated briefing, like Supranational.

> Payouts are teacher-only. In the repo they live in `content/teacher.enc.json` (encrypted), the same as the other games. The working numbers are listed below so you can approve them. Delete this section before the repo goes public.

## Rules (same as The Tank and For Lease)

- The board has **$1,000**. After each pitch, students decide how much to put into that crusade. Every decision is final, and they won't hear the next pitch first.
- **Spend it all.** Money left after the last pitch is worth nothing, so the last pitch gets whatever is left.
- Pitch order is shuffled for each period and saved, so one class can't tip off the next.
- After each pitch, the class picks **2 of 6** questions.

## Timing (about 45 minutes)

| Part | Time |
|---|---|
| Lobby, how to play | 2 min |
| Briefing (Cornelia Hale, publisher) | 1 min |
| 6 pitches × (85-second pitch + 2 questions + decision) | about 27 min |
| Where Are They Now + payout table | 8–10 min |
| Debrief | whatever's left |

Teacher tools can drop to 1 question per pitch if a class runs long.

## Framing: The Searchlight

- **The Searchlight**, a monthly magazine on Park Row, New York. *Invented.* Its brand is a brass searchlight throwing a beam, with the motto "Turn on the light."
- **The briefing** is given by **Cornelia Hale**, the publisher. *Invented.* She sets the year, explains the word "muckraker," and plants the test for every pitch: **Is it true** (evidence: documents, photographs, named witnesses), **does it matter** (who is hurt, and how many), and **is there a fix** (a law or reform the story could push)? She also warns the board about the yellow papers that "sold a war in 1898."
- The board is paid when the country changes, not when the story gets people angry. That explains why the payouts follow reform impact.

## The six pitchers

| Pitcher | Crusade (from the packet) | Evidence they bring | The fix they want | Clue students should catch |
|---|---|---|---|---|
| **Jacob Riis** | Tenements: *How the Other Half Lives*, 1890 | Flash-powder photographs, rent records, death rates | Building codes: light, air, water, fire escapes | Already won the 1901 Tenement House Act in New York; this money spreads it |
| **John Spargo** | Child labor in coal breakers: *The Bitter Cry of the Children*, 1906 | Time in the breakers himself, wages, injuries | A federal child labor law and school for every child | He admits states move slowly and courts may block a federal law |
| **Ida Tarbell** | Standard Oil and railroad rebates: *McClure's*, 1902–04 | Company and court documents, rate sheets, interviews | Enforcing antitrust law, railroad rate rules | Documents behind every line; the government is already watching |
| **Ida B. Wells-Barnett** | Lynching: "Lynch Law in America," 1900, and "Lynching and the Excuse for It," 1901 | Statistics from white newspapers' own reports | A federal anti-lynching law, and organizing | She says plainly that Congress won't act soon |
| **Lincoln Steffens** | City corruption, St. Louis: *The Shame of the Cities*, 1904 | Court testimony, bribery records, named officials | Voters cleaning house: honest prosecutors, direct democracy | A prosecutor has already convicted boodlers; voters respond |
| **Chester "Scoop" Malloy** (the trap, invented) | "The Red Hand": an anarchist plot to poison the city's water | One paid, unnamed informant. No documents. | None. "The fix is a bigger headline." | Sells papers, not reform; helped hype the *Maine* in 1898; won't name a source |

**Malloy has to look as appealing as the others**: charming, quick, with big circulation numbers. He's a *yellow journalist*, not a muckraker. Telling the two apart is the lesson.

## Payouts (made per $1, teacher-only, for your approval)

These are scored on **reform impact**. Every real muckraker earns a positive return, and the reveal shows short-term and long-term results side by side.

| Crusade | Per $1 | By 1920 | In the long run |
|---|---|---|---|
| Tarbell | **+3** | Hepburn Act (1906); Standard Oil broken into 34 companies (Supreme Court, 1911); Clayton Act and FTC (1914) | Antitrust law is still used against monopolies today |
| Riis | **+2** | New York Tenement House Act (1901) copied by other cities; Mulberry Bend cleared for a park | Housing codes everywhere: windows, plumbing, fire escapes |
| Steffens | **+2** | Reform mayors and prosecutors; initiative, referendum and recall spread; 17th Amendment (1913), direct election of senators | Voters still pass laws by ballot initiative in about half the states |
| Spargo | **+1** | States raise work ages; Keating-Owen Act (1916) struck down by the Supreme Court (1918) | Fair Labor Standards Act (1938) finally bans most child labor |
| Wells-Barnett | **+1** | Co-founds the NAACP (1909); the Dyer Anti-Lynching Bill passes the House (1922) but dies in the Senate | Lynchings fall as her data spreads; the Emmett Till Antilynching Act becomes federal law in **2022** |
| Malloy | **−1** | The informant made it up. The water was fine. The Searchlight is sued for libel. | Yellow journalism shows why evidence matters |

Debrief prompt for the +1 pitches: *"Spargo and Wells-Barnett were right. Why did reform take so long?"* (Courts, the Senate filibuster, who could vote, and whose lives Congress counted.)

## Flow of a class game

1. **Lobby:** How to play, Start class game, Catch-up (solo), Teacher tools.
2. **Briefing:** Cornelia Hale, about 60 seconds, voiced, with 3–4 exhibits.
3. **Six pitches**, each with a prospectus card (what the money pays for, the fix, the promise), the voiced pitch with exhibits on the lantern screen, 2 of 6 questions, and the decision.
4. **Where Are They Now** (teacher password): one front page of *The Searchlight* per crusade, a "why it mattered" card, then the payout table and leaderboard.

## Worksheet (`handout.html`)

It keeps the packet's columns (**main idea**, **why it matters**, **investment**) and adds two: **evidence** (what proof they brought) and **the fix**. There's also a briefing box for the three tests, and a reflection question on muckrakers versus yellow journalists.

## Build order

1. ✅ Interview
2. This plan, plus scripts and question banks (`SCRIPTS.md`): **Ellis approves**
3. Google Flow art (`FLOW_PROMPTS.md`): style test first, then the cast, the stage and exhibits
4. ElevenLabs voices, after scripts are approved and the key is sent
5. Site (fork of For Lease), worksheet, teacher tools, encrypted reveal
6. Playtest with the math checked

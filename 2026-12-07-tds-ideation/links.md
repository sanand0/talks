# Source shelf — 7 December 2026 TDS course ideation

Prepared 8 Dec 2026 on LocalMCP2. Public-reader links and private authoring locators are deliberately separate. Never upload source data or private conversations merely because this file lists them.

## Verified recording and assets

| Asset | Actual local path | URL / status |
|---|---|---|
| Video | ~/r2/media/2026-12-07-tds-course-ideation.webm | https://media.s-anand.net/2026-12-07-tds-course-ideation.webm (HEAD 200, audio/webm MIME) |
| Audio | ./2026-12-07-tds-course-ideation.opus | https://github.com/sanand0/talks/releases/download/talks/2026-12-07-tds-course-ideation.opus (HEAD 200 after redirect) |
| Transcript | ./transcript.md | 385 lines, includes occasional editorial annotation |
| Meeting chat | ./chat.md | separate timestamped export; private IDs/links may require redaction |
| Comic | ./comic-page.avif | portrait 1055×1491 |
| Prompt | ./prompts.md | existing Build Prompt heading dated 01 Dec 2026; preserve original Metaprompt and comment |
| Story + research | ./story-context.md, ./research-notes.md | new authoring notes |
| This file | ./links.md | source and verification index |

Local ffprobe: duration 3653.542 seconds (60m53.542s), video 1280×720 AV1, Opus audio, embedded WebVTT, size 59,327,750 bytes. The speech ends ~60:36. Browser playback/caption seek is NOT tested in this prompt-only task. Remote correct host returns audio/webm despite video; test actual playback and captions later. User-supplied hyphenated https://media-s-anand.net/2026-12-07-tds-course-ideation.webm failed with curl HTTP 000. The audio name without "-course-" returned 404: use verified name above.

Original comic provenance (private authoring comment): https://chatgpt.com/c/6b174ee7-2498-83ec-869b-8467c9ad0e1f . Existing comment in prompts.md uses intended old name comic-page.avif; don't rename or change binary, use actual comic-page.avif. Inspect visually before describing imagery or writing alt. Planned future page URL https://talks.s-anand.net/2026-12-07-tds-ideation/ is not a published page; do not add catalog row yet.

## Previous Monday pages: reuse behavior and finish, not copy the layout

- 30 Nov — The Agent Quit. The Student Made the Top 10%. https://talks.s-anand.net/2026-11-30-tds-ideation/ ; ../2026-11-30-tds-ideation/{index.html,prompts.md,story-context.md,research-notes.md,links.md}. Read actual HTML: single video element, Story/Video, chapters, captions.vtt, two comics.
- 23 Nov — The Rat Race Has a Team Door https://talks.s-anand.net/2026-11-23-tds-ideation/ ; ../2026-11-23-tds-ideation/
- 16 Nov — The Score Can’t See Who Built the Solver https://talks.s-anand.net/2026-11-16-tds-ideation/ ; ../2026-11-16-tds-ideation/
- 9 Nov — Who Watches the Deadline Watchers? https://talks.s-anand.net/2026-11-09-tds-ideation/
- 2 Nov — Should a Student Even Read the Exam? https://talks.s-anand.net/2026-11-02-tds-ideation/
- 19 Oct — The Exam Has to Pass Its Own Exam https://talks.s-anand.net/2026-10-19-tds-ideation/
- 12 Oct — The Exam Is a Hypothesis https://talks.s-anand.net/2026-10-12-tds-ideation/
- 5 Oct — orientation https://talks.s-anand.net/2026-10-05-tds-orientation/
- Catalog ~/code/talks/README.md. No catalog edit, commit or push in preparation.

Aim for the previous pages' persistent media, story/video toggle, seekable quotes, synced chapter state, deep links/history, captions, accessible full transcript, readable mobile experience and source citations. Build a distinct visual narrative, not a new generic talk template.

## Public resources closely tied to this meeting

**Participation forecast:** https://files.s-anand.net/pages/tds-2026-09-p2-participation-forecast/ — HEAD 200. Local ~/r2/files/pages/tds-2026-09-p2-participation-forecast/{index.html,data.json,analyze.py,prompts.md}. The already-built analysis uses anonymized aggregate data including hourly standing guesses, 10/50-width bins and aggregate counts. Do not duplicate the entire standalone story. Integrate one or two most illuminating findings and link it. Do not publish the compressed raw guess export, exact timestamps or individual revision sequences as part of the talk. No need to modify the existing public analysis.

**Student tracker and separate poll:** https://p2-participation-tracker.onrender.com/ ; original discussion referenced in prior research https://discourse.onlinedegree.iitm.ac.in/t/project-2-question-1-participation-game-iitm-student-count-tracker-join-the-collaboration-to-guess-the-number-of-guess-ers/221210 ; poll https://discourse.onlinedegree.iitm.ac.in/t/participation-guess-1-mark/221197 . These were circulated by students; verify access/permission before quoting; don't authenticate to tracker or expose users. The creator reportedly cautioned estimate not census. WhatsApp evidence corroborates circulation and reported 214; backend unverified.

**Course and games:** https://tds.s-anand.net/ ; https://t.me/tdsiitmbot (student-facing bot, do not interact with it during build); public checkout ~/code/tools-in-data-science-public/2026-09/projects/02-project-2.md. User shorthand ~/code/tools-in-data-science does not match actual local checkout.
**Previous visual tasks:** https://files.s-anand.net/pages/tds-2026-09-p1-q7-picture-stories/ and https://files.s-anand.net/pages/tds-2026-09-ga4-q3-time-use-charts/ . Inspect published galleries if used as examples; no new individual private records.
**Chat portability demo:** https://github.com/sanand0/anand-chrome-tools (in meeting chat 16:48). Avoid copying personal chat exports.
**TDS Mitra:** described and screen-shared live, no independently confirmed exact public MCP repo link; don't guess. Termux official https://github.com/termux/termux-app . A public architecture diagram should show conceptual flow only.
**Music channel mentioned:** https://www.youtube.com/@ZetBitMusic (chat, Jaideep). Refer in prose only if relevant; no copyrighted audio playback. No direct reuse of private selfie/voice examples.

## Read-only local research locators

- ~/Documents/chatgpt/TDS 2026 09 P2 Participation Guess Analysis.md — primary results section ~20–322, second-round design ~334–506, final settlement ~819–907. Correct 606, 1,373, 346, 370/258/104/8; course owner chose half-life 100. Earlier scoring alternatives are not deployed rules.
- ~/Documents/chatgpt/TDS 2026 09 P2 Telegram Marks Negotiation.md — design and alternatives; older immediate-lock proposal superseded by current code.
- ~/Documents/chatgpt/TDS 2026 09 P2 Group Registration.md — group status/registration.
- ~/Documents/chatgpt/TDS 2026 09 P2 Telegram Game Ideas.md; TDS 2026 09 P2 Telegram Analysis.md; TDS 2026 09 P2 Telegram features plan.md — background.
- ~/Documents/chatgpt/TDS 2026 09 GA6 ROE Evaluation.md — review targets and rolling pairs, privacy separation of selfie staff review from singing GA6; do not publish reviewer lists.
- ~/Documents/chatgpt/TDS 2026 09 GA4 A4 Time Use Charts AI Newsrooms Analysis.md and TDS 2026 09 GA4 Time Use Charts.md — adjacent visual explanation context.
- ~/Documents/chatgpt/TDS advanced elective proposal.md and TDS 2026 09 TA Interviews.md — TDS Mitra as evidence of real initiative; not evidence for a public hiring judgment. Do not publish TA candidate analysis.
- ~/code/tds-network-games/TELEGRAM.md; src/telegram/games/{participation.ts,participation-2.ts,split-marks.ts}; GA6-REVIEW.md; FILM-FESTIVAL.md; FUN-GAMES.md. Check current docs and code before stating rule. The 8 Dec GA6 and 13 Dec forecast deadlines are future/ongoing relative to meeting; no fabricated result.
- ~/code/tds-network-games/.private/telegram/{events.jsonl,students.jsonl,progress.jsonl,participation-settlement.json} — private. Independent standard-library recount was done without exposing records. Filters kind guess_recorded, instance_id participation, exact verified domain ds.study.iitm.ac.in, event time before midnight 7 Dec IST. See research-notes.md. Do not run mutating settlement or deployment.
- ~/Documents/data/whatsapp/TDS _ Sept 2026 [120363430988346355@g.us].jsonl — scoped 3–7 Dec; observed tracker invitations and 214 report (6 Dec 09:59:27 UTC). Treat authors/handles/phones as private.
- ~/Documents/data/anand@study.iitm.ac.in/ — optional scoped student chat evidence if relevant; not exhaustively audited for this brief. Avoid broad harvesting. Other ChatGPT/Claude exports are private. Do not publish share-link contents without consent.

## Independent references

- Crowd estimates and social influence: https://doi.org/10.1073/pnas.1008636108 , https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299/ (Lorenz et al., 2011; controlled experiment, not direct causal evidence for TDS).
- Random number benchmark linked by Hritik: https://github.com/diegocp01/llm-random-number-benchmark ; dataset description https://huggingface.co/datasets/diegocp01/llm-random-number-benchmark/blob/main/README.md . Five numbers include 637; not proof of origin of any particular student guess.
- Simon Willison interview 29 Nov 2026 https://www.lennysnewsletter.com/p/coding-is-solvednow-what-do-we-do ; video https://www.youtube.com/watch?v=izuAcwXLDso . Prompt-injection discussion opinion, not a theorem. Counterweight https://genai.owasp.org/llm2026/llm012026-prompt-injection/ and https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html .
- Pairwise comparison theory and connectivity: https://cran.r-project.org/web/packages/rasch/vignettes/paired-comparisons.html .
- Omarchy 4.6 official release dated 2 Dec 2026: https://omarchy.org/news/2026/12/omarchy-4-6/ . Local model/agent skills, not evidence every computer can run it free.

## Actual quote/timecode pointers

Use story-context.md full map. Important clips: 04:06 phone-host remark; 08:10 Batman anecdote; 12:28–14:22 manual feedback; 18:08–20:40 reply restraint and labeling; 20:40–24:59 forecast/info lag; 24:59–31:23 odd guess 374 and peer network; 32:02 half-life; 33:43–34:09 benchmark; 39:54–40:23 singing and child's question; 41:48–43:59 evaluation and attention; 43:59 visual explainer; 52:55–55:32 outsider/group negotiation; 56:36 mirror; 57:37–60:36 Carlton on ET. Video timestamps expressed as elapsed minutes/seconds, including 60:36 = 01:00:36. Chat times are separate; check WebVTT/video for exact quotes.

## Publication boundary

This file is not an authorization to publish course student recordings or private discussion. Public data should be aggregates, anonymized examples and voluntarily made public remarks, with exact quote attribution checked. Never expose login details, tokens/cookies, confidential messages, linked identity joins, academic scores, group reasons, audio/video/face artifacts or live assignment exploits. Do not show private TA video-review portal. Round two and Split the Marks outcomes pending; no false completion. Proposed future catalog only after separate build/publication: 7 Dec 2026, TDS Course Ideation — Open Design Meeting, Sep 2026 cohort, Remote, possible title “They Built a Counter. It Counted the Wrong People.”

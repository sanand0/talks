# Links and source shelf — TDS 14 December 2026

Prepared 15 December. Separate public links from private authoring references. No publishing in this task.

## Actual media and provenance

| Asset | Local file / verified result |
|---|---|
| Video | ~/r2/media/2026-12-14-tds-course-ideation.webm ; https://media.s-anand.net/2026-12-14-tds-course-ideation.webm (HEAD 200, audio/webm) |
| Audio | ./2026-12-14-tds-course-ideation.opus ; https://github.com/sanand0/talks/releases/download/talks/2026-12-14-tds-course-ideation.opus (HEAD 200 after redirects) |
| Transcript | ./transcript.md, 469 lines with appended Chat |
| Comic | ./comic-page.avif, 1530×2720 portrait; original image, inspect actual visuals before alt text |
| Comic provenance | https://gemini.google.com/u/1/app/eadcdf996de7d3d7 (authoring reference, not assumed public or accessible) |
| Build prompt | ./prompts.md, under existing Build Prompt, 15 Dec 2026 |
| Notes | ./story-context.md and ./research-notes.md (full poll analysis and forecast verification) |

Video local ffprobe: duration 4776.000s = 79m36s, AV1 1280×720, Opus, embedded WebVTT, 75,940,420 bytes. Hyphenated media-s-anand.net failed with curl HTTP 000. Use **media.s-anand.net**. Audio release includes "-course-"; do not invent shortened filename. Server's video URL reports audio/webm MIME, so browser playback/seek and captions still need testing in future build. No video or audio modification or captions extraction during prompt-only preparation.

Proposed eventual page (not currently published): https://talks.s-anand.net/2026-12-14-tds-ideation/

## Previous talks and design conventions

- 7 Dec: **They Built a Counter. It Couldn’t See Who Was Missing.** https://talks.s-anand.net/2026-12-07-tds-ideation/ ; ../2026-12-07-tds-ideation/{index.html,prompts.md,story-context.md,research-notes.md,links.md}. Actual final title differs from the earlier proposed headline. First participation game and TDS Mitra, very direct narrative predecessor.
- 30 Nov: The Agent Quit. The Student Made the Top 10%. https://talks.s-anand.net/2026-11-30-tds-ideation/
- 23 Nov: The Rat Race Has a Team Door https://talks.s-anand.net/2026-11-23-tds-ideation/
- 16 Nov: The Score Can’t See Who Built the Solver https://talks.s-anand.net/2026-11-16-tds-ideation/
- 9 Nov: Who Watches the Deadline Watchers? https://talks.s-anand.net/2026-11-09-tds-ideation/
- 2 Nov: Should a Student Even Read the Exam? https://talks.s-anand.net/2026-11-02-tds-ideation/
- 19 Oct: The Exam Has to Pass Its Own Exam https://talks.s-anand.net/2026-10-19-tds-ideation/
- 12 Oct: The Exam Is a Hypothesis https://talks.s-anand.net/2026-10-12-tds-ideation/
- Actual catalog ~/code/talks/README.md. No catalog edit.

Read 7 Dec actual index.html (one persistent video element, Story/Video, chapters, captions.vtt, embedded story). Preserve the working media/story affordances, not visual repetition. Direct navigation and history, synchronized chapters, story quotes seeking the same player, keyboard/accessibility, responsive comic and captions are the series quality bar.

## Public adjacent work

- Round-one public analysis: https://files.s-anand.net/pages/tds-2026-09-p2-participation-forecast/ ; local ~/r2/files/pages/tds-2026-09-p2-participation-forecast/{index.html,data.json,analyze.py,prompts.md}. This is the round-one story, not the round-two results. A separate proposed round-two data story is in the ChatGPT analysis; don't replicate it here or assume published.
- TDS site https://tds.s-anand.net/ and bot https://t.me/tdsiitmbot (do not interact with live bot or expose hidden assignment details).
- Public pending-actions prompt shared by Anand in meeting chat: https://www.s-anand.net/blog/prompts/pending-actions/ . Local ~/code/blog/pages/prompts/pending-actions.md; context.py source ~/code/scripts/context.py. No private context dataset, personal log excerpts or private configuration in public page.
- Live form site https://forms.s-anand.net/ (as shared in recording). The actual response data is private, not an external results link. Use anonymized aggregate counts in research-notes.md; no embedding live form, raw response TSV or collecting answers from readers.
- Discourse links in meeting chat, e.g. https://discourse.onlinedegree.iitm.ac.in/t/can-an-ai-outguess-tds-students-my-first-research-experiment/221339 and https://discourse.onlinedegree.iitm.ac.in/t/what-setup-are-you-using-for-overnight-tds-work/221881/ . Access may require course login; do not expose private student names, support issue details, or private account URLs. Use for checking only, paraphrase themes.
- Earlier browser export/context repo https://github.com/sanand0/anand-chrome-tools (7 Dec recording). Only use safe conceptual diagram in this talk; actual personal screen share may show sensitive data.
- Time-use chart/picture-story context if helpful: https://files.s-anand.net/pages/tds-2026-09-ga4-q3-time-use-charts/ and https://files.s-anand.net/pages/tds-2026-09-p1-q7-picture-stories/ .

## Local, private sources (read-only)

**Liveform** ~/code/liveform-data/tds-ideation-2026-12-14/{form.yaml,responses.tsv,.liveform-types.json}. 13 question IDs; 115 rows, 11 distinct verified accounts, all per-question aggregate counts in research-notes.md. 14 Dec 12:09–13:44 UTC snapshot. Never include raw TSV or personal metadata in public assets. Form YAML choices are exact, no answer key stored. 
**Raw Telegram** ~/code/tds-network-games/.private/telegram/p2-final/{events.jsonl,students.jsonl,rows.tsv,history.tsv,progress.jsonl,settlement.json} ; separate published subdirectory. Raw histories private. Read-only recount from events+students validated both rounds and matched cohorts. Cutoffs in research-notes.md. Do not run settlement or deploy.
**Mechanics** ~/code/tds-network-games/TELEGRAM.md, src/telegram/games/{participation.ts,participation-2.ts,night-agents.ts}, exam repo ~/code/exam/ if needed. Night-challenge operator notes explicitly prohibit disclosure of future release times or private config. Course actual checkout ~/code/tools-in-data-science-public; 2026-09/projects/02-project-2.md is draft, not full live rules. 
**ChatGPT** ~/Documents/chatgpt/:
- TDS Course Ideation as a Lab.md — prep and quiz answer key near 1358–1385; GA2 809, skill transfer and Food Court answer source.
- TDS 2026 09 P2 Participation Guess Analysis.md — round 2 analysis and stage decomposition (~1305–1462), publication (~2045), follow-on standalone story prompt (~2093–2522), meeting takeaways (~2572 onward).
- TDS Measure Learning Transfer.md — 687 matched GA0/GA2, recovery denominator and comparison with terminal recording, unrelated question controls.
- TDS 2026 09 Food Court Price Wars.md — room and session context; actual room logs ~/code/tds-network-games/.private/realtime/food-court/ (first professional session vs Nov 11 morning/evening; avoid confusing Nov 10 and rehearsal).
- TDS Telegram always on agent.md; TDS Telegram Alternatives for Students.md — real student access concerns and operator plans. Do not reveal active/future question details.
- TDS 2026 09 Why Each Assessment for JK Class Committee.md; TDS 2026 09 Student Learning.md; TDS 2026 09 ROE Complaints Catalog.md — context for debate on learning vs fair opportunity.
**Student discussion** ~/Documents/data/whatsapp/ (TDS Sept 2026 group) and ~/Documents/data/anand@study.iitm.ac.in/ (TDS 2026 Google Chat), ~/Documents/{chatgpt,claude}/ (private). Scope 7–14 Dec if necessary to corroborate tracker redesign or workflow exchange. No broad mining or identifiable student histories. This pass did not independently review all these discussion archives or inspect Co-Mitra's actual repair trace. Treat chat anecdotes as such.

## Research sources (web-checked 15 Dec)

- Productive failure: https://doi.org/10.3102/00346543211019105 and https://eric.ed.gov/?id=EJ1308129 ; https://doi.org/10.1111/cogs.12107 .
- Crowds and information dependence: https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299/ and https://pmc.ncbi.nlm.nih.gov/articles/PMC3297389/ .
- Naive forecasts and evaluation: https://otexts.robjhyndman.com/fpp3/toolbox.html .
- Browser remote debugging scope/security: https://developer.chrome.com/blog/remote-debugging-port and https://chromedevtools.github.io/devtools-protocol/index.html .

Use short source-attributed paraphrase, not long quotations or claims that outside studies verify the class's learning. 


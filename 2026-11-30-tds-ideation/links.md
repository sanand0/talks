# Links and source map — TDS Course Ideation, 30 November 2026

Prepared 1 December 2026 on LocalMCP2. These are links and evidence pointers for the future Claude story/video page. URLs and local paths are **not equally public**. This index distinguishes public media, first-party private analytics, participant discussion, and independent research. Do not expose raw personal data or private rooms in public HTML.

## Original media: independently checked

| Asset | Local file | Verified URL / specifics |
|---|---|---|
| Main recording | ~/r2/media/2026-11-30-tds-course-ideation.webm | **https://media.s-anand.net/2026-11-30-tds-course-ideation.webm** — HTTP 200 on 1 Dec 2026 |
| Audio download | ./2026-11-30-tds-ideation.opus | **https://github.com/sanand0/talks/releases/download/talks/2026-11-30-tds-ideation.opus** — HTTP 200 after redirects |
| Complete transcript plus chat | ./transcript.md | 744 lines; “## Chat” appended near the end; unredacted student email in chat must NOT appear publicly |
| Full-color comic page | ./comic-page.avif | Existing **1055×1491 portrait**, ~130 KB. Do not regenerate or modify. |
| Single-panel black/white comic strip | ./comic-strip.avif | Existing **1254×1254 square**, ~38 KB. Do not regenerate or modify. |
| Claude prompt | ./prompts.md | Existing heading **## Build Prompt, 01 Dec 2026**; preserve **## Metaprompt, 01 Dec 2026** unchanged |
| Narrative | ./story-context.md | New 1 Dec editorial/source-driven story map |
| Research | ./research-notes.md | New 1 Dec quantitative checks, uncertainty and ethics |
| Source map | ./links.md | This file |

**URL correction:** the user-supplied https://media-s-anand.net/2026-11-30-tds-course-ideation.webm (hyphenated domain) **did not resolve** (curl 000). Correct host uses a **dot**: https://media.s-anand.net/2026-11-30-tds-course-ideation.webm, responding 200 even though remote Content-Type is **audio/webm**. Local ffprobe confirms **1280×720 AV1 video**, **Opus audio**, embedded **WebVTT subtitle track** and duration **6506.292s = 108m26.292s**, approximately 109 minutes. Browser-test playback, captions and seeking despite the MIME discrepancy; a 200 response is not sufficient.

**Existing comic provenance in private authoring comments only:**
- Full-color page: https://chatgpt.com/c/6b0e0ddd-fd30-83ec-9e34-f51f6af85939
- Single-panel strip: https://chatgpt.com/c/6b0e0d4d-0a4c-83ec-8caa-3a99aecc87a1

Do not insert these private ChatGPT conversation links as public reader citations. Inspect the actual imagery before writing alt text. These are illustrations, not photographic evidence of a student or exam. The future page address https://talks.s-anand.net/2026-11-30-tds-ideation/ is a **proposed destination**, not an existing page or publication approval.

## Previous Monday series: read the finished HTML and prompts

Source files are adjacent to this talk; emulate the high-functioning video/story reading experience, not identical design:

- **23 Nov, “The Rat Race Has a Team Door”**: ../2026-11-23-tds-ideation/{index.html,prompts.md,story-context.md,research-notes.md,links.md}; https://talks.s-anand.net/2026-11-23-tds-ideation/ . The design preview imagined priorities in a shared maze and identified a practice-door UX discrepancy.
- **16 Nov, “The Score Can’t See Who Built the Solver”**: ../2026-11-16-tds-ideation/{index.html,prompts.md,story-context.md,links.md}; https://talks.s-anand.net/2026-11-16-tds-ideation/ . Student builders and course scoring miss distinct forms of competence.
- **9 Nov, “Who Watches the Deadline Watchers?”**: ../2026-11-09-tds-ideation/{index.html,prompts.md,story-context.md,links.md}; https://talks.s-anand.net/2026-11-09-tds-ideation/ . Effective dates, live sessions and discovery.
- **2 Nov, “Should a Student Even Read the Exam?”**: ../2026-11-02-tds-ideation/{index.html,prompts.md}; https://talks.s-anand.net/2026-11-02-tds-ideation/ .
- **19 Oct, “The Exam Has to Pass Its Own Exam”**: ../2026-10-19-tds-ideation/{index.html,prompts.md}; https://talks.s-anand.net/2026-10-19-tds-ideation/ .
- **12 Oct, “The Exam Is a Hypothesis”**: ../2026-10-12-tds-ideation/{index.html,prompts.md}; https://talks.s-anand.net/2026-10-12-tds-ideation/ .
- **5 Oct, TDS orientation**: ../2026-10-05-tds-orientation/{index.html,prompts.md}; https://talks.s-anand.net/2026-10-05-tds-orientation/ .
- Other recent video-story treatments: ../2026-11-21-sutd-cv-workshop/index.html and ../2026-11-17-sutd-coil/index.html.
- Official catalog format ~/code/talks/README.md — **do not edit in the prompt-only task**.

Borrow **persistent video while switching story/video modes, in-text timestamp seeking and meaningful chapter labels, deep links, URL history, transcript/captions, responsive reading, keyboard, focus, reduced motion, comic zoom and credible source references**. Do not copy the earlier site's visual theme or color palette automatically.

## First-party authoritative course sources — read-only

**Course:** https://tds.s-anand.net/ and actual checkout ~/code/tools-in-data-science-public/2026-09/ . The older user path ~/code/tools-in-data-science/ does not exist on LocalMCP2.

**Actual scored exam (Sunday 29 Nov):**
- ~/code/exam/src/exam-tds-2026-09-roe.info.js — official late-Nov final instructions, opens maze 13:00–13:15 IST, 45-minute personal clock, four short games 15 marks each, maze weight 250, and explicit rules permitting AI/automation/collaboration. Contains per-email accommodations: NEVER republish the list.
- ~/code/exam/src/exam-tds-2026-09-roe.js, q-maze-roe.js, exam graders and question code. Do not publish hidden answers/teacher-only data.
- Actual Sunday maze config ~/code/tds-network-games/src/maze/worlds/roe.ts and stable design/source ~/code/tds-network-games/MAZE.md. Section **Changes, 29 Nov 2026: the ROE** is the authoritative chronology for changed admission cutoff and official score handling. Earlier practice documents are not final real exam rules.
- Score reconciliation from game ledger: ~/code/tds-network-games/.private/maze/roe-2026-11/{reconcile.json,reconcile.csv,exam-results.json,roe-verify.json}; **PRIVATE**. For public summaries use only aggregate counts independently checked and anonymized. No student-specific scores, tokens, hash chains, complaint IDs or recovery trace in the page.

**Data underlying the 3.18× comparison:** ~/code/tds-network-games/.private/maze/roe-2026-11/players.csv, matched by account to players.csv under these nine practice worlds: practice-sandbox, practice-tue, practice-wed, practice-thu, practice-fri, practice-labs, practice-v4, practice-open, practice-sat. One account per practice world. Recomputed as of 1 Dec:
- N=806 ROE institutional account records.
- Practice none 442: median raw maze score **17.86**.
- One 123: **23.24**.
- Two/three 133: **29.10**.
- Four-plus 108: **56.81**.
- **Practiced 364** of 806; 56.81 / 17.86 = **3.18**. Strong *association*, not causal learning. This excludes four standalone mini-game marks, and account participation is not independent verified human identity.

**Longitudinal/narrative source:** ~/Documents/chatgpt/TDS 2026 09 ROE Practice Maze Analysis.md; research sections toward end (lines 11976–12542) for 69 up/28 down among a strict 97-student matched subset, diversification, new Hosted API and counterexamples. Sections ~11311–11750 for exam first report, collaboration and task results. This is **a large chronological conversation** with earlier superseded interpretations. Always use later/explicitly corrected results, validate individual claims against independent synced datasets if needed. The private source conversation is not a public citation.

**Complaints and score recovery:** ~/Documents/chatgpt/TDS 2026 09 ROE Complaints Catalog.md . Early 30 Nov catalog roughly **255 issue records** across channels, **2 HIGH** deadline cases and a changing DONE count (**74 early, 79 later**)—don't claim counts of individual complainants or settled final grade outcomes. It also contains a candid critical evaluation of the 30 Nov meeting at ~line 804 onward; helpful for an editorially balanced story, NOT a source of direct student quotes when the recording itself is available. Companion comparison ~/Documents/chatgpt/TDS 2026 09 ROE Solver Skill Comparison.md and precursor ~/Documents/chatgpt/TDS 2026 09 ROE Challenge Ideas.md.

**Optional related repo context:** ~/code/tds-network-games/FUN-GAMES.md for the four selfie/singing/motion peer games. Avoid public replay of private media. Student-posted public repositories that benchmark solvers should be checked individually and cited only when their content is clearly authorized; a posted link is not proof it ran.

## Full recording timecode map — approximate until checked in video/captions

| Video clock | Why seek here |
|---|---|
| 03:54–11:49 | ROE goals, nine practice worlds, live poll, surprising data |
| 14:03–16:52 | Sarang's 2-practice → 94-exam story, manual navigation with specialist agent tools |
| 16:52–21:55 | Narrow task experts; shared solver ecology; raw maze mark cap reasoning |
| 21:55–24:45 | Deadline changes and authoritative score recovery |
| 25:15–32:26 | Adwitiya raises precise objections; Preethi and Swarnam add UI/notice details |
| 34:19–38:23 | Preethi on synergy, empowerment, model inconsistency; later replay sharing |
| 39:53–42:29 | Agent/manual orchestration tradeoffs and Carlton API recommendation |
| 46:21–50:33 | Lavanya: Claude refuses to continue; “am I missing something?”; top ten percent reveal |
| 53:17–58:54 | End-to-end lag vs telemetry/traps; unresolved conflict; API workaround |
| 59:06–64:15 | Graded fairness and deadline criticism; instructor overrules and leaves |
| 64:15–70:50 | JK responds on score fairness and learning design |
| 71:10–75:22 | Adwitiya says communication, reassurance and student trust matter |
| 75:22–80:40 | JK on moderation, career relevance and difficult assessment |
| 80:40–89:59 | Carlton on experimental curriculum and balancing educator viewpoints |
| 89:59–93:15 | Carlton admits students may be tolerating rather than enjoying course, learning must be communicated |
| 93:15–99:49 | Score distribution and short orchestrator prompt; proposed process examples |
| 100:01–102:05 | Karthikkumar on unsaved marks, Carlton repeats reconciliation outcome |
| 102:06–108:15 | Working student challenges rolling deadlines; faculty counterargument and conclusion |

The first audible tagged speaker is around **02:04**; the recording may have earlier footage than the transcription. Use the actual video's media clock and subtitle stream to validate anchor timing, not ChatGPT source event timestamps or wall-clock IST.

## Private discussion source locations (never public deep-link by default)

- WhatsApp group: ~/Documents/data/whatsapp/TDS _ Sept 2026 [120363430988346355@g.us].jsonl. Narrow to Nov 29–30 and terms “ROE”, “maze”, “deadline”, “lag”, “marks”, “agent”. A scoped check found hundreds of messages about joining windows, group tasks, missing marks, interpreting results and whether a phone can be used for the exam. These are personal messages: paraphrase themes anonymously rather than copying names/phone numbers.
- Google Chat export: ~/Documents/data/anand@study.iitm.ac.in/chat-2026-11.jsonl. Filter space_name “TDS 2026”, date Nov 29–30. Contains objections about notifications/popup slowdowns, people collaborating to deploy a site, a request to share what worked in ROE, and faculty/agent workflow discussion. Private Chat room message IDs, person identifiers, and direct interaction links should not appear in public assets.
- User's larger ChatGPT and Claude dumps ~/Documents/{chatgpt,claude}/: search narrowly for this ROE and distinguish post-exam analyses from meeting date. The full transcript alone already supports many named speaker quotes.

**One chat link** posted by Carlton at around 01:03 video time to a shared ChatGPT thread may be restricted and contain a model/prompt trace with hidden context. It was visible to meeting participants, but don't assume publication/reuse rights or embed session tokens. Prefer a manually verified, privacy-safe short generic “orchestrator chooses tools” example in the page. Avoid disclosing student emails embedded in the transcript chat.

## Independent research links, checked on the web

- Soderstrom & Bjork (2015), **Learning Versus Performance: An Integrative Review**: https://www.psychologicalscience.org/journals/perspectives/1745691615569000/ and UCLA publication https://bjorklab.psych.ucla.edu/publication/soderstrom-n-c-bjork-r-a-2015-learning-versus-performance-an-integrative-review-perspectives-on-psychological-science-10-176-199-doi-10-11771745691615569000/ . Immediate performance and long-term learning differ; cannot equate practice score with durable transfer.
- CAST, **Universal Design for Learning Guidelines 3.0** (2024): https://udlguidelines.cast.org/more/about-guidelines-3-0/ and https://udlguidelines.cast.org/engagement/ . Recognize learner variability and remove design barriers not essential to learning; not a blanket claim all surprise assessments are inequitable.
- European Commission, **Education and Training Monitor 2025**, genAI/learning section: https://op.europa.eu/webpub/eac/education-and-training-monitor/en/comparative-report/chapter-2.html . Independent learning-effects research is limited; no proof on this IITM maze.
- OECD **PISA 2025 results** (published 2026) AI/learning context: https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/student-school-life-and-beyond_861e5904.html . Self-reported learning practices/associations; do not infer causation.

## Claude later: verification and boundaries

- **JUST PROMPTS now**; no index.html yet, no rebuilt captions or images and no catalog edit. Keep the original transcripts and .opus untouched.
- When actually building later, the story must be strong **without pressing Play** but deepen via a persistent player, precisely seekable quotes, synchronized chapters, accessible transcript, back/forward URL deep-linking, and both original comics in distinct roles. Test on mobile and desktop.
- The transcript and analyses contain **academic records, course conflicts, student complaints, private contact details, participant voices and unreleased peer media**. A public meeting recording doesn't authorize publishing a new per-student dossier, a private complaint spreadsheet, full exam outcomes, or a list of private social messages. Use aggregated, anonymized data and quotes from speakers already voluntarily in the recorded discussion, with empathy and verification.
- Exact mark conversions, score normalization and final grades were still under faculty review during the meeting; don't claim a remedy was approved where it was only proposed.
- Future page target, not presently live: https://talks.s-anand.net/2026-11-30-tds-ideation/ . Possible title **“The Agent Quit. The Student Made the Top 10%.”** No push/commit/publication unless requested separately.


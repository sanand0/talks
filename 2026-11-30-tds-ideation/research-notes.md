# Research and verification ledger — 30 November 2026 TDS ideation

Prepared on LocalMCP2 on 1 December 2026. Use these notes to ground a future story/video page. **The recording is a nearly 109-minute, unusually difficult student–faculty postmortem.** Distinguish instructor claims, first-party code, independently rederived aggregates, private reports, published research, and hypotheses. Future Claude must check exact quotations and video timecodes before publishing.

## Evidence tiers and primary source

A. **Live 30 November meeting**: ./transcript.md (744 lines), local ~/r2/media/2026-11-30-tds-course-ideation.webm (108m26.292s, AV1/Opus/WebVTT). Embedded meeting Chat at transcript bottom. Includes Anand until ~64min, Jayakrishnan until ~80min, Carlton and students to ~108min. Do not truncate the story when Anand leaves.

B. **Code and authentic student instructions**: ~/code/tds-network-games/MAZE.md (sections “Changes, 29 Nov 2026” and score recovery); code src/maze/worlds/roe.ts and relevant engine/labs; ~/code/exam/src/exam-tds-2026-09-roe.info.js and question/server integration. The final code as of 29 Nov—not the superseded placeholder used 23 Nov—is the relevant version. Test configurations and exam source may contain student accommodations, secrets or live vulnerability details: **read privately; never expose account lists, keys, exact test answers or hidden grading configurations.**

C. **Original machine-synced game data**: ~/code/tds-network-games/.private/maze/{practice-sandbox,practice-tue,practice-wed,practice-thu,practice-fri,practice-labs,practice-v4,practice-open,practice-sat,roe-2026-11}/players.csv plus full event and answer logs. Last synched maze CSVs on 29 Nov. These are not public files; do not copy raw data to the story.

D. **ChatGPT source analyses**: ~/Documents/chatgpt/TDS 2026 09 ROE Practice Maze Analysis.md (large ~587 KB with many chronological versions; latest Sunday exam comparisons and later follow-ups near lines 11311–12542); ~/Documents/chatgpt/TDS 2026 09 ROE Complaints Catalog.md; ~/Documents/chatgpt/TDS 2026 09 ROE Solver Skill Comparison.md; ~/Documents/chatgpt/TDS 2026 09 ROE Challenge Ideas.md. Do not rely on earlier provisional claims when later sections correct them.

E. **Private student message archives**: TDS Sept 2026 WhatsApp JSONL and IITM Google Chat Nov 2026 JSONL. Useful to detect missing concerns and date sequence; they are NOT permission to publish direct messages, identity joins, exam data or private feedback verbatim.

F. **Independent education literature**: Soderstrom & Bjork 2015 (learning ≠ immediate performance), CAST UDL 3.0 (multiple ways to engage, represent and demonstrate knowledge and overcome access barriers), EU education evidence 2025 (limited experimental evidence of long-term LLM effects). These offer conceptual grounding, NOT evidence of TDS 2026's causal outcomes.

## 1. The first key statistic: practice exposure and exam performance

I **independently rederived** the practice participation groups from the nine practice-world players.csv files, matching by IITM student email against the 29 Nov authoritative world players.csv. Each world counts once per registered account; no account IDs are included in this note.

| Recorded practice-world count | N among 806 ROE student participants | Median RAW scored maze marks | Mean RAW marks |
|---|---:|---:|---:|
| None | **442** | **17.86** | **24.32** |
| Exactly one | **123** | **23.24** | **36.44** |
| Two or three | **133** | **29.10** | **39.25** |
| Four or more | **108** | **56.81** | **62.32** |

**Independent computation: 108 plus 133 plus 123 = 364 practiced, 442 unpracticed.** All 806 records in the scored ROE world are unique accounts with the observed institutional email suffix. These are account records, not independently verified unique human identities. Median across all 806 was **22.48** raw marks. Students with no recorded practice may have practiced elsewhere, played in a private group or studied materials without entering an official world; zeros are not proof of no preparation.

56.81 / 17.86 = **3.18×**. That is a **218% higher median mark** in an observational contrast. The transcript's poll asks “percentage difference” and guests guess 20–90%; don't quote the winning number as 80% or as a causal “practice increases marks by 218%.” Median and mean are not the same; medians are not changes in the same person's outcome. This is **unadjusted selection** for ability, tools, time and motivation plus practice effectiveness.

The original secondary analysis also reports:
- students who entered a practice world earned their first ROE mark sooner, attempted broader kinds of tasks, and reduced zero-score frequency;
- 4+ practice group scored in median **five** challenge families, versus **two** for never-practice; this outcome is intentionally rewarded by mastery/diminishing returns;
- among students scoring, median time to first mark 7.04 minutes for 4+ group vs 11.71 for none (the first-mark analysis excludes zero scorers; do not conflate those cohorts);
- more recent practice variants had stronger association with scores than the earlier easy labyrinth. World difficulty and reward algorithms also changed, so “9 identical practice sessions” is false.

For a public graphic show the four **medians** with denominators. Use raw-maze marks out of the **250-mark maze weight** only when explicitly describing course grading (250 is the cap for the maze component, not a fixed difficulty ceiling). The four standalone mini-games (15 marks each) are outside this median comparison and some were to be scored by peers later. Do not call the comparison a course-grade change.

## 2. Matched students: the score rises largely because they choose differently

Latest comparison in ~/Documents/chatgpt/TDS 2026 09 ROE Practice Maze Analysis.md near lines 12100–12542. It narrows to **97** students who earned at least 20 marks on **common challenge families** in their most recent practice and then entered the actual ROE. These are a more meaningful but HIGHLY SELECTED group.

- **69 improved**, **28 declined** in common-family raw total. Median change among the 97 reported **+12.08**. These counts are conditional on a strict practice-score threshold; do not say “69 improved and 28 declined” describes all 806.
- The 69 improvers gained average **+29.31** net marks. Decomposed: **+7.43** from challenge types attempted in both practice and exam; **+27.61** from familiar families newly attempted in ROE; **−5.73** from families they practiced but skipped in ROE. These components use the particular analysis matching rules.
- The 28 decliners averaged **−12.70** net marks: **−9.02** on task types attempted in both, **+6.71** from newly attempted families, **−10.39** from tasks they did during practice but skipped in ROE.
- Forecasting alone contributed mean **−8.79** points in the declining subgroup; **22 of 28** did worse at forecasting than their own latest-practice performance (as reported in the longitudinal analysis).
- Caveat: task parameter difficulty, reward tiers, check costs and time windows changed between worlds. It is *not* a controlled demonstration that a student acquired or lost a specific skill, and the analysis may include derived comparisons that require the upstream scripts or data to reproduce.

The durable behavioral result is **diversification/prioritization**, not universal skill mastery. The real maze caps the most rewarding level for each challenge family and gives diminishing incremental marks, so students who shift to additional families can do better without improving at any single familiar task.

**A particularly strong transfer probe**: the Hosted API task was entirely new in the real ROE. The secondary analysis reports **21.7% of practiced** students attempted it vs **12.2% without practice**; among those attempting it, mean marks **21.72** vs **16.81**. More recent practice may transfer into willingness or ability to attempt an unfamiliar API service, but self-selection, capability to deploy services, and paid agent/tool access remain major alternative causes. Do not call it an RCT, or confuse this new Hosted API with the older “Live API” practice tasks.

**Counterexamples**: a strong participant who exceeded 200 raw practice marks in one later world had only 74.82 in the actual ROE. Another student after eight practice rounds had 3.51. Different world scores are not directly comparable, and agent logs are needed to diagnose the reason; possible explanations include over-specializing in retired or changed tasks, model failure, deadline stress, chance and access. These are good narrative counterweights but avoid pseudonym → legal identity joins.

## 3. Real strategies heard live: no single universal agent workflow

**Sarang ~14:03–16:45**: a first practice entry yielded 2 marks and a real ROE 94. He tested an autonomous solver but chose **manual movement**, delegating discrete deployment/API/analysis tasks to Claude, Gemini or a browser extension. The word “manually” in the exchange refers to control/navigation, NOT answering every challenge unaided. The initial and final exam variants had different possible marks and scores; avoid a naive 47× interpretation.

**Preethi ~34:19–39:53**: reports initial impression of practice as a waste, then a team sense of synergy and empowerment; concurrently describes model changes, heavy pressure, inconsistent agent behavior and disappointment. The instructor replies first with 154 practice marks and later ~90 scored ROE marks. What she reports learning—collaboration and a belief she could succeed—is not summarized by either total. Self-report can be sincerely meaningful but is not a blinded transferable-skill measurement.

**Lavanya ~46:21–50:33**: reports never learning the maze layout herself; Claude in Chrome and ChatGPT split navigation/task workloads; agent abandoned partway through. The instructor says she nevertheless ranked in the **top 10%** of raw performance. The student's question is existential (“am I missing out on something from the course?”) not simply a technical grievance. Do not write “she learned nothing” or “she passed without participating”; she organized tools and adapted. The exact final score and percentile remain instructor observations, not independently checked here against the graded summary.

**Carlton ~40:24–42:29 and 96–99m**: says let agents navigate via API and cites a small orchestrator+subagent setup; in the chat he posts a claimed **142-word prompt** and model configuration, describing a top-five scored attempt while personally busy in Google Meet. This is powerful evidence of possibility, not a fair comparison with a student who never previously ran agents. The tool versions and prices he quotes are anecdotal and time-sensitive; don't claim his prompt is an independently reproducible benchmark unless running it against a permissible frozen practice world. Do not embed his chat share URL if it contains private access controls.

**Adwitiya ~25:15–32:26 / 47:42–49:20 / 55–64m / 72–75m**: used multiple agents, captured interface/console data and took manual control when navigation stalled. Articulates server/UI problems and high-stakes difficulty; another student reports different agent misunderstandings. Do not portray the person who reported lag as simply failing to discover the API—his description of queued clicks was not ruled out.

**Different task experts** from the speaker's live analysis: one student had a 24 in a forensics/streaming-style task, another nearly 25 in deployment, another 27 in API services while total maze score was under 40. Those illustrate **specialization**; before publishing names+marks, verify permissions/consent. Avoid naming a private student from the scoreboard if they weren't voluntarily presenting their performance.

## 4. Deadline and communication facts — TWO changes, not one

**Maze admission**: the game originally had a 1:00–1:45 PM IST arrival window, and the instructor changed admission cutoff on Sunday 29 Nov to just before 1:15 PM within minutes of starting. A personal **45-minute timer begins at entry**, with earned time/allowed accommodations. Code now says **entry before 1:15**, but the original student page was loaded by some before the correction. Anand explicitly acknowledged **mistake** in meeting at ~21:55–23:34. The complaint catalog on 30 Nov identifies a larger **possible 14-person stale-page candidate cohort**, including **2 high-validity identified complaints**. Candidate cohort ≠ 14 proven harmed students. Only a validated subset should receive a consequential remedy.

**Four separate short games**: one site state originally indicated until **4:00 PM**, and the instructor changed it to **1:45 PM**. The final question/game infrastructure instructed close at 1:45 (except accommodation list); this is a separate deadline issue that students, including Preethi, Swarnam and Adwitiya, contested. The instructor argues an alert would be unnecessary because in TDS students should routinely check dynamic deadlines. The students counter that information they saw earlier still guides their plan unless it is visibly superseded. **Deadline monitoring is a legitimate skill; silent reduction of an announced graded opportunity is a distinct design/fairness decision.** Neither follows automatically from the other.

**Student context**: academic ROE worth **20%** of course grade, four games worth 15 raw each and maze weight 250 raw before converting to course grades. Working professionals had schedule conflicts, and at least one chat participant said the recorded TA session had not been shared with them. Avoid claiming “all recordings were missing”; others pointed to available YouTube streams. Access/connection plans differ across students. Treat “practice participation predicts score” partly as *selection on availability*.

## 5. Backend speed is not the user's waiting time

During the call, Adwitiya describes actions that seem **queued and then execute in a burst** after apparent multi-second stalls. Anand notes server-level worst observed latency up to about **700 ms** and suspects maze teleport/revolving-door traps and network connectivity. Adwitiya explicitly distinguishes **intentional teleport mechanics** from queued click behavior, saying he had seen both.

The game changelog documents a production **500 WebSocket-bot rehearsal** run Nov 29: independent probes reported server p50 ~9 ms, p95 ~43 ms and max ~120 ms during that load. The 500-bot harness itself had ~650 ms round-trip because it drove many sockets from one laptop. These **do not prove a student's Chrome/Claude GUI path was fast**, nor that a specific user's issue was purely their connection. Server time excludes:
- browser/agent observation cadence and turn latency;
- client rendering and obscured click targets;
- input events scheduled/queued or replayed;
- connectivity variation, proxy/extension overhead and local CPU saturation;
- authentication redirects/popups and UI uncertainty.

Avoid equating a **measured healthy server** with a **measured healthy interaction**, or assuming all reported 10-minute stalls were caused by one server request. The correct follow-up is end-to-end traces correlated by client timestamps + server request IDs; screenshots and replay logs; expected-vs-actual UI state. Do not publicly expose internal URL/hidden scoring mechanisms for debugging examples.

## 6. Scores were recoverable; opportunity and trust are different

Actual maze source ~/code/tds-network-games/MAZE.md describes authoritative per-student signed results and a **maze:reconcile** workflow: compare game-ledger marks to latest saved exam row, insert missing/lower results, leave anomalously higher saved marks for review, use idempotent updates. The exam info states marks do not depend on pressing Save.

**30 Nov complaint research reports**:
- **155 student** records had approximately **3,970 raw maze marks** recovered.
- **522 student** records had **8,132.95 mini-game marks** recovered.
- 951 exam records checked in one reconciliation verifier, with zero discrepancies reported.
These are numbers **reported by a separate research pass** and need independent reconciliation of versions and incomplete peer-grading before public charting. Do not say “all lost marks have been awarded” or that the live gradebook is final for selfie/singing peer review.

The user compiled roughly **255 complaint RECORDS** as of early 30 Nov, across WhatsApp/Google Chat/Discourse and game audit. This is **not 255 unique complainants**. Morning register: **2 HIGH, 69 MEDIUM, 110 LOW, 74 DONE**; later the instructor's summary has **79 DONE**, and the catalog itself acknowledges not reconciling these counts. Any public stat needs timestamp, source and record definitions. If the story does not require exact counts, say **“hundreds of issue reports were triaged; a small number presented stronger documented fairness claims”**, without attaching blame or judging student character.

An especially consequential complaint class: student loaded stale official maze entry instructions and then could not enter before revised 1:15 deadline. That is unlike a model failing to finish a hard task or failing to find a maze exit: the **opportunity to play** was affected. Another class—external jigsaw popups blocking map navigation, icon occlusion by player indicators, music/video recognition quirks, group restart, browser stalls—may not show in a server-only error log. **Absence of an error in the server log does not prove a browser did not fail.**

**Potential moderator's lesson**: verify (a) what the system actually did, (b) what the student saw/understood at the time, (c) whether that changed fair opportunity and (d) a proportionate remedy, before (e) scaling score effects. The technical logs and students are complementary evidence.

## 7. What the instructor himself could learn from the meeting

The supplied complaints-research conversation includes a retrospective **meeting critique** near lines ~804–1038:
- The instructor's best unsolicited learning evidence came when Preethi described team synergy, but he first replied about the 154-point score.
- A student described a legitimate distinction between back-end request latencies and felt end-to-end stalls, and was initially met with a teleport explanation.
- At ~61–64m the instructor's “overrule” and momentary muting of Adwitiya prevented him from finishing a consequential timing/fairness argument. This should not be hidden, nor amplified into an unsupported claim about motive.
- After the instructor left, Adwitiya explained he wanted reassurance and responsive communication, not guaranteed extra marks.
- Carlton explicitly says the course may be failing to show students what they have learned and apologizes for that. This is real self-scrutiny and a natural third act.

**Do not write a public “teacher was bad” character profile.** A better article uses the exchange as an assessment-design discovery: a high-performing exam can still lose learning motivation and trust; a course that teaches verification, listening, and iteration ought to apply the same discipline to student feedback and access. Let the reader see the quotes and contradictions without inventing emotional motives.

## 8. External scholarship (verified public references; not studies of this class)

**Soderstrom & Bjork (2015), Learning Versus Performance: An Integrative Review**. Authors explicitly distinguish improvements on practice/performance from durable learning; metacognition can misread fluent immediate performance. Author's publication page https://bjorklab.psych.ucla.edu/publication/soderstrom-n-c-bjork-r-a-2015-learning-versus-performance-an-integrative-review-perspectives-on-psychological-science-10-176-199-doi-10-11771745691615569000/ and APS journal https://www.psychologicalscience.org/journals/perspectives/1745691615569000/ . Use this to justify **why 3.18× median score difference doesn't prove knowledge transfer**, not to infer anything about individual TDS students or agents.

**CAST, Universal Design for Learning Guidelines 3.0 (released July 2024)**. Official https://udlguidelines.cast.org/more/about-guidelines-3-0/ ; engagement and variability https://udlguidelines.cast.org/engagement/ . Guidelines emphasize reducing barriers in learning environments, multiple means of engagement, representation and expression, and learner variability. They do not say every TDS deadline policy is invalid; they motivate **testing accessibility and fairness separately from intended skill difficulty**.

**European Commission, Education and Training Monitor 2025**, https://op.europa.eu/webpub/eac/education-and-training-monitor/en/comparative-report/chapter-2.html . Notes experimental research on generative AI's learning effects remains limited and dependence may undermine effort; this does not directly test agentic maze exams. Avoid selective studies claiming that AI necessarily makes students smarter or less capable.

**OECD PISA 2025 first 2026 results (education context)**, https://www.oecd.org/en/publications/pisa-2025-results-volume-i_73451bc5-en/full-report/student-school-life-and-beyond_861e5904.html , shows widespread AI chatbot use and associations with learning practices. Released Oct 2026; **cross-sectional associations do not establish the causal effectiveness of this course or any student agent strategy**.

## 9. Suggested data/graphic verification checks for future Claude

1. Recompute practice-world-count cohorts independently from CSV and confirm 806, 442/123/133/108, medians 17.86/23.24/29.10/56.81. Use raw maze-only marks, not total across mini-games, and exact count of worlds.
2. If using **69 vs 28**, independently reconstruct common-family matched comparison or label it secondary researcher analysis, with its stringent N=97 filter and changed question design.
3. Show raw and student-reported timelines separately for **maze admission 1:45→1:15** vs **games 4:00→1:45**. Normalize timestamps to IST and preserve who saw which page when. Never invent broadcast/notification that wasn't there.
4. If citing a latency number, state whether it was Cloudflare server, independent simulated client, user browser, or agent harness. None is interchangeable with perceived end-to-end response time.
5. Confirm actual learner story against the video, not only ASR transcript, especially Lavanya's “I'm not going to play the game,” Sarang's “manual” clarification, Preethi's “empowered” report, and Carlton's “tolerating” reflection.
6. Keep source-version links to the two comics and prior talks; visually inspect AVIF images before choosing placement or alt text.
7. Verify all external research *on its own terms*, quote no more than necessary, do not import unsupported numerical causal effect sizes.
8. Check that every illustrative interaction uses **fictional task values, harmless endpoints and invented logs**. No passwords, score-recovery codes, model credentials, private student work, access logs, faces or unreleased question rubrics.
9. Qualitative fairness terms should be grounded: “The instructor acknowledged a specific changed deadline,” not “everyone's grade was manipulated”; “Student reported multi-second stalls,” not “server definitely crashed.”

**Strongest falsification prompt:** What observation would prove the class *didn't* learn durable agent orchestration? A repeated unseen task a week later with agents swapped/disabled, anonymized independent scoring and baseline prior competence, alongside workflow quality and troubleshooting outcomes. A rich short-term score difference would not settle it. Conversely, new-task Hosted API attempt rates and successful recovery after agent failure are the sorts of evidence worth collecting.


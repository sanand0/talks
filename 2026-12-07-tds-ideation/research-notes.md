# Research and verification ledger — 7 December 2026

Prepared on LocalMCP2 8 Dec. This is a private authoring reference, not a public source dump. The primary meeting is 7 Dec; P2 round one closed 7 Dec 00:00 IST; subsequent preparation, GA6 opening and round-two checkpoint are distinct times.

## Primary and local sources

- Full recording: ~/r2/media/2026-12-07-tds-course-ideation.webm, ffprobe 3653.542 s (60m53.542s), 59,327,750 bytes, 1280×720 AV1, Opus, embedded WebVTT. Transcript.md 385 lines; separate chat.md. Actual comic name comic-page.avif (not comic-page.avif in metaprompt), original source retained.
- Main analysis: ~/Documents/chatgpt/TDS 2026 09 P2 Participation Guess Analysis.md, first results ~20–322; second experiment ~334–506; approved scoring/settlement ~810–907. Later troubleshooting section is about an unofficial instructor account, not the DS count.
- Relevant complementary chats: TDS 2026 09 P2 Telegram Marks Negotiation.md; TDS 2026 09 P2 Group Registration.md; TDS 2026 09 GA6 ROE Evaluation.md; TDS 2026 09 P2 Telegram Game Ideas.md; TDS advanced elective proposal.md; TDS 2026 09 TA Interviews.md; TDS 2026 09 GA4 A4 Time Use Charts AI Newsrooms Analysis.md. The current course is changing; earlier prompt drafts are not deployed policy.
- Game code and documents: ~/code/tds-network-games/TELEGRAM.md, src/telegram/games/{participation.ts,participation-2.ts,split-marks.ts}, GA6-REVIEW.md, FILM-FESTIVAL.md, FUN-GAMES.md. Course source ~/code/tools-in-data-science-public/2026-09/projects/02-project-2.md. Read-only. Do not run settlement/sync/deploy or modify any live assignments.
- Public analysis: ~/r2/files/pages/tds-2026-09-p2-participation-forecast/{index.html,data.json,analyze.py,prompts.md}. data.json contains aggregate/binned data; analyze.py documents privacy contract. Use existing public aggregate data, not the individual event histories or exact time/guess CSV. URL HEAD 200 on 8 Dec.

## 1. Independently reproduced counts from original Telegram ledger

Ran a separate Python standard-library aggregation (not merely re-reading the existing DuckDB analyzer or report) against ~/code/tds-network-games/.private/telegram/{events.jsonl,students.jsonl}. Select only events with kind guess_recorded, instance_id participation, exact verified domain ds.study.iitm.ac.in, at < 2026-12-07T00:00:00+05:30. Join students by student_id. Sort each student's events by event ID to identify first and final guess. Count unique student IDs, not Telegram messages or registration clicks. All aggregate values below were independently reproduced unless explicitly marked reported.

| Metric | Value | Definition |
|---|---:|---|
| Eligible participants | 606 | distinct qualifying student records with valid guess |
| Guess events | 1,373 | initial + revisions |
| Revisions | 767 | events minus unique participants |
| Ever guessed 606 | 0 | not even an intermediate guess |
| Final median | 401 | actual 606, ~33.8% lower |
| Final mean | 479.556 | rounded 480; ~20.9% below actual |
| Underestimated | 450/606 = 74.3% | final guess < 606 |
| Impossible final guesses at time of submission | 346/606 = 57.1% | final guess < cumulative distinct eligible participants at that event timestamp |
| Revised at least once | 370 | two or more accepted guess events |
| Improved among revisers | 258 | smaller final absolute error vs first |
| Worsened among revisers | 104 | larger final absolute error |
| Same error | 8 | equal absolute error |
| Closest error | 6 | fourteen final guesses of 600 |
| Last valid submission | 3.796 seconds before cutoff | event at in epoch ms, not conversation timestamp |
| True count at 6 Dec 15:30:45 IST | 451 | first eligible submissions through that timestamp |

These match public analysis. The excluded non-DS-domain participants are unofficial practice, not included in scoring. "Nobody guessed exactly" does not mean nobody got full marks: score normalizes to closest.

Exact examples of convergence reproduced:

| Number | Distinct students ever submitting it | Students' final guess |
|---:|---:|---:|
| 374 | 23 | 12 |
| 251 | 15 | 6 |
| 637 | 6 | 3 |
| 484 | 5 | 4 |
| 600 | 32 | 14 |

A class that is allowed to share solutions can converge on false information. But this is a **possible mechanism**, not a measured causal network. Do not confuse counts of events, ever-guessing accounts and final guesses. In the transcript [24:59] the instructor says "23 students pick 374"; label as ever, not final. Chat at 26:33 says the Acegrade experts predicted 374, then speakers speculate about copied numbers/LLMs. No confirmed originating source or causal attribution; don't accuse students of coordinated misconduct. Forecasting an endogenous count differs from an ordinary fixed-target guessing question.

Public data.json and primary analysis report (not all independently rederived here): 316→206 median absolute error among revisers; 216 new participants Sunday; 427 final guesses Sunday; 94 final guesses in last hour of which 22 new; last-hour median 430. At the end of Thursday, Friday and Saturday reported cumulative counts 132, 288, 390; midnight 606. The public replay uses binned times and standing latest guesses, not just final submissions; use its actual t/n/p50/bins definitions. The analyzer has a tracker.after_tracker convention differing from the textual 17-after-11:15 observation, so do not mix thresholds; omit that minor count unless precisely checked.

A mathematically impossible estimate assumes final count cannot decrease and participants are counted once; the game ledger enforces that definition. A student without the authoritative counter cannot know the lower bound. Avoid the framing "57% knowingly made impossible predictions." Some may misread the question, be joking, intentionally use a low guess, or rely on incomplete sources. Similarly, revisions improve in about 70% of revisers, but revisers self-selected and extreme initial guesses can regress toward the mean; no randomized causal result.

## 2. Tracker evidence and coverage limitation

The private WhatsApp archive was scoped to 3–7 Dec, TDS Sept 2026 group. I confirmed repeated circulation of https://p2-participation-tracker.onrender.com/ with instruction to sign in AFTER submitting in Telegram, and the 6 Dec 09:59:27 UTC message reporting "Folks participation tracker shows only 214". Earlier analysis aligns this with 451 actual eligible participants (independently verified at 15:30:45 IST). 214/451 ≈ 47.5%; an observed coverage ratio at approximately one time, **not a general estimator with known sampling probability**, not an audited tracker backend or guarantee identities are deduplicated.

Original Discourse thread referenced by the analysis: https://discourse.onlinedegree.iitm.ac.in/t/project-2-question-1-participation-game-iitm-student-count-tracker-join-the-collaboration-to-guess-the-number-of-guess-ers/221210 . It reports the creator explicitly warning the counter is only an estimate and advising upward adjustment. Separate poll: https://discourse.onlinedegree.iitm.ac.in/t/participation-guess-1-mark/221197 . These are course community links, access may require login. No new public disclosure of tracker user lists, student names, phone numbers, posts or identity joins. Quote direct private message only if consent; a paraphrase plus anonymous aggregate is enough. Do not claim the tracker failed to work as specified. The sampling mechanism is the educational point.

Sushmita and others confirm a peer poll and the Acegrade group during the call [26:20–31:23]. A potential model preference of 637 is separately mentioned [33:43–34:09]. Neither confirms a causal origin of 374. The external benchmark below is a different prompt distribution. Use "suggests hypotheses" not "six students used AI."

## 3. Actual scoring and follow-up experiment

src/telegram/games/participation.ts defines PARTICIPATION_HALF_LIFE=100, exponential score normalized between min and max observed absolute error. For error d, closest c, furthest f, h=100:
score = (2^(-(d-c)/h) - 2^(-(f-c)/h)) / (1 - 2^(-(f-c)/h)).
Special-case endpoints and closest ties; don't imply an exactly correct guess is necessary for full marks. Approximately halves per extra 100 error, not per absolute 100 without offset. User selected h=100 to set baseline and motivate improvement. First analysis settlement says mean 0.312, median 0.250, 14 full, 1 zero, 122 at least half. These are historical report values; the first-party formula is verified, not a new re-settlement. Do not expose the .private/telegram/participation-settlement.json identities or individual marks.

TELEGRAM.md documents Participation Guess 2, closes 2026-12-14T00:00:00+05:30; students see Sunday 13 Dec EOD IST. Checkpoint 2026-12-13T00:00:00+05:30, end of Saturday 12 Dec. The count of distinct DS participants before checkpoint is frozen as of cutoff, surfaced in /games and /open participation-2; announcements optional. Early last guess 0.25, final up to 0.75, late entrant can earn only 0.75; all eligible valid guessers count in final total. **Precise mark conversion for round two is not yet decided** per docs. Compare same learners before/after if later evaluating transfer; two interventions (feedback and official count) and cohort changes limit causal attribution. The first round's raw result is public; second round remains live and outcome cannot be known on 8 Dec.

## 4. TDS Mitra — what is and is not established

Hritik describes this at 01:03–18:55 and gives a screen demo. Claude Code found an open-source Discourse MCP; it is hosted on Android with Termux (connector, not LLM inference), tunnel to ChatGPT, project context, dot checks every 30 min, after manual correction for about two days. He reports fewer irrelevant replies and a helpful acknowledgment policy. These are **the operator's observations and demonstration**, not measured precision/recall, number of tickets resolved, time saved, no guarantee of ongoing unattended reliability. Don't assert a specific repository URL for the Discourse MCP until screen/video or exact known source identifies it. Don't rely on ASR "official" ambiguous statements to say Discourse has no official MCP worldwide. API scopes depend on TA privileges and deployment.

The notable engineering insight is a feedback loop: see post → decide whether to intervene → draft reply → human review/correction → accumulate context → repeat. Human-authored "when NOT to answer" is as important as a long prompt. Context may build up across chats but is not proof underlying model weights changed. Distinguish inference, persistent instructions/history, scheduling and memory.

Carlton [20:19] calls for clearly labeling agent answers and human clarification on marks. Mayank [08:10] reports hidden HTML comment joke was refused; no guarantee of resistance to other injections. Do not reproduce credential/cookie discussions as instructions, provide endpoints, session headers or access to a real school moderator. A forum-connected agent with read/write privileges sees untrusted external content, so least privilege, approval for consequential actions, logging/undo and escalation remain appropriate.

Anand [16:26–17:40] demonstrates chat export to Markdown, shared GitHub repo in chat: https://github.com/sanand0/anand-chrome-tools . No copying private exported conversations. A local backup may improve portability but also creates sensitive data retention risk.

## 5. Evaluation bottleneck, media and attention

The meeting's ~315 total video comparisons, ~300 by Anand, ~4,000 target are **reported at 40:23**, not today's final counts. Private celebrity video review and GA6 singing are distinct. Source GA6 analysis ~570–825: 435 technically valid selfie videos in that earlier report; eight distinct reviews each would require at least 435×8/2 = 1,740 pairwise votes, additional votes for uncertain ranking. Do not combine the 4,000 aspirational target with eight as if they were one calculated requirement. Review count is not reviewer count. Pairwise preferences can have position/familiarity bias, inconsistent criteria, insufficient opponent connectivity or many votes by a single reviewer. A win-rate metric is not an absolute truth about creative quality.

GA6-REVIEW.md (first-party code/docs checked) says campaign starts 8 Dec 00:00 IST, closes 20 Dec EOD IST; initial freeze 580 songs, 571 playable, 9 silent pending. These details concern singing, not selfie. Eight valid choices (A/B/Equal) for one GA6 review-participation mark; can skip broken/unjudgeable; optional reactions; voluntary Popcorn afterward. For ROE creative grade, distinct reviewer coverage target and separate formula; don't present participation as preference. Accessible fictional text joke alternative exists for students unable to judge audio. Keep exact media/links private; no images or voices derived from student artifacts in public talk. Student consent for peer comparative playback does not mean permission to publish to web.

Rolling comparisons: keep one clip briefly, introduce another, so listener needn't replay two every time. Implementation chooses retained clip before vote, avoids overcounting same reviewer for retained recording, monitors coverage. Five-seed simulation reports modeled 24.0→18.8 sec listening per comparison, with 10% replay assumption; at 350 reviewers 83% versus 100% eight-reviewer coverage (rolling vs fresh) and lower rank correlations. At 750 both coverage 100%. These are simulations, NOT measured learning or live speed. They illustrate the trade-off between reducing cognitive load and independent judgments. Quote only numbers that add narrative value.

The call's claim mandatory reasons reduced engagement/quality is an observation, no controlled effect or comparable population established; test it if desired by comparing optional/required explanation conditions with coverage, quality, accessibility. The visual-explainer idea [43:59] should distinguish readable, correct, relevant, verifiable and visually attractive. Prior Time Use Charts/Picture Stories galleries are useful examples, not proof every nice chart is comprehensible.

Music/video/voice cloning discussion is anecdotal. The instructor says a multilingual real-time voice demo impressed him; don't claim identity can no longer be verified or broadcast a cloned voice/likeness. No copyright-dependent playback. The Omarchy announcement was verified separately; costs include hardware, power and operations. Speaker product entitlements/prices from meeting are date-sensitive, unverified as current; omit pricing claims unless checked against official docs.

## 6. Split the Marks — actual rules vs meeting proposal

Read TELEGRAM.md and src/telegram/games/split-marks.ts. Zero-mark Form a Group: 3 distinct linked students, bot admin, each /join; one current group; 8 Dec EOD IST is registration reporting checkpoint, not necessarily hard close. Split the Marks one-mark individual max, **1.5 combined** per trio; declarations exactly 0, 0.5, 1, nonempty reason ≤200 characters. Deadline **12 Dec EOD IST**. At deadline grade latest answers only if all three name the same trio and have exact pattern. Otherwise zero. Can revise; no early lock. An earlier plan's atomic immediate payout is NOT current behavior. If switching groups/answers affects other students, discuss only in fictional educational illustration, not how to exploit. Don't publish student IDs, group records, marks or reasons. Avoid prescribing barter of assignments, social pressure or coercion.

The discussion of allowing outsiders [52:55–56:05] is a **policy design exploration**, not a decision granting permission. Actual group eligibility requires linked students. Do not invent student eligibility or override teacher. Carlton asks objective; Anand distinguishes recruitment vs negotiation, Adwitiya points to collaborating with people assigned/found rather than chosen. There may be learning under either rule; not all behaviors are intended learning. Incentives can induce generosity, strategic bargaining, random allocation, pressure, fake reasons, selection or conflict. A student proposal (from prior analysis) to offset teammates' forecast losses with higher split marks is an example of student-invented insurance, no evidence of implementation or adoption.

End-term statements [57:37–60:36] are discussion of prior term's shift toward reasoning without agents, not a binding preview of the upcoming official paper. Prasanna handles ET; check official policy for logistics. Some basic recall remains.

## 7. Independent online fact checks (8 Dec)

- Termux official repository https://github.com/termux/termux-app describes Android terminal/Linux environment. Supports plausibility of a phone-hosted connector, not validation of Hritik's deployment.
- Simon Willison's conversation with Lenny Rachitsky, “Coding is solved—now what do we do?” 29 Nov 2026: https://www.lennysnewsletter.com/p/coding-is-solvednow-what-do-we-do and https://www.youtube.com/watch?v=izuAcwXLDso . Prompt-injection discussion around 52–58 minutes; nuanced opinion, not proved eliminated.
- OWASP prompt-injection guide https://genai.owasp.org/llm2026/llm012026-prompt-injection/ and https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html . Untrusted inputs plus privileged actions remain risky; least privilege and appropriate human approval.
- Lorenz, Rauhut, Schweitzer and Helbing (2011), “How social influence can undermine the wisdom of crowd effect”, PNAS 108, 9020–9025. https://doi.org/10.1073/pnas.1008636108 and https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299/ . A controlled simple-estimation experiment, not a causal explanation of this class.
- Hritik's benchmark link https://github.com/diegocp01/llm-random-number-benchmark ; independently checked dataset description https://huggingface.co/datasets/diegocp01/llm-random-number-benchmark/blob/main/README.md . In its 1–1000 experiment 60% of 4,786 answers were among five numbers including 637; not "most models choose 637" nor a prediction task. No evidence linking these six students to that benchmark.
- Paired comparison graph/Bradley–Terry explainer https://cran.r-project.org/web/packages/rasch/vignettes/paired-comparisons.html . Connected comparison graph needed to identify relative positions; no universal fixed number of reviews guarantees ranking.
- Official Omarchy release https://omarchy.org/news/2026/12/omarchy-4-6/ published 2 Dec 2026 (news listing https://omarchy.org/news/). Supports local/network model integration with skills; specific hardware requirements matter.

## Verification gate for future Claude page

Reproduce central counts from aggregate or source ledger; show sample, time, denominator and eligibility; avoid identity histories. Verify exact spoken quotes and times using original video/captions. Separate meeting evidence, independent post-meeting computation, source docs, private reports, simulations and future hypotheses. The main counterargument is that the tracker intentionally measured a partial count and the students may have been making rational estimates with scarce evidence. Credit their initiative. Do not convert a coverage problem into a moral judgment or claim AI makes independent thinking impossible. Preserve the actual tentative outsider-team question; current games are live, no outcomes for second forecast or split. Do not publish staff review links, private student recordings or restricted data. 


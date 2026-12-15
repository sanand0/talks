# Story context — TDS Course Ideation, Monday 14 December 2026

Prepared 15 December 2026. The tenth Monday open-design meeting revisits last week's participation forecast, runs a quiz about the course, and debates what turns practice into learning. The 79m36s recording has two distinct parts: Anand's live quiz and discussion (~00–60m), then faculty/student questions about sharing methods, always-on agents and security (~60–79m). Read the full transcript, including the embedded meeting chat. Do not end when Anand leaves.

## Where this episode fits

- 19 Oct: The Exam Has to Pass Its Own Exam — verification.
- 2 Nov: Should a Student Even Read the Exam? — agent orchestration.
- 9 Nov: Who Watches the Deadline Watchers? — reacting to changing information.
- 16 Nov: The Score Can’t See Who Built the Solver — judging capability.
- 23 Nov: The Rat Race Has a Team Door — coordinating in a shared maze.
- 30 Nov: The Agent Quit. The Student Made the Top 10%. — score, learning and fairness differ.
- 7 Dec: **They Built a Counter. It Couldn’t See Who Was Missing.** — the first participation game, a voluntary tracker, hidden population, TDS Mitra.
- **14 Dec: the crowd has become astonishingly accurate. Has the individual become wiser?** Students' forecasts improve, but a trivial baseline beats most of them. The team itself fails to anticipate the magnitude. The next pedagogical step is not simply another score, but the ability to inspect one's own method, make a prediction, get feedback, and revise.

## Opening: a result that surprised the teachers

Working title: **The Class Got the Answer Right. Most Students Still Lost to the Baseline.**

Alternatives:
- **91% Improved. A One-Line Forecast Beat Most of Them.**
- **649 Students. Their Average Guess Was 649.4.**
- **The Exam Asked the Teachers a Question.**
- **What Did You Learn From Getting It Wrong?** (particularly if the comic emphasizes the logging/feedback loop)

Last week, 606 students forecast how many would answer a question. The final median was 401. The student-built voluntary tracker had seen 214 when the official ledger counted 451. This week the actual number rose to **649**. The mean of final guesses was **649.3559**, the median **650**. No final guess was exactly 649. In the meeting Anand is visibly surprised that the collective mean is less than half a person away. He recalls Surowiecki's book and draws the practical lesson "consult the crowd before trusting your own intelligence." Keep the surprise; correct the inference. This is an ex-post aggregate, not a forecast everyone could have accessed before the deadline or evidence of superiority to a well-benchmarked agent. No independent held-out comparison with an AI forecast was run.

Then the reversal: of **537** returning students, **490 (91.25%)** forecast more accurately, but of all 649 round-two students **378 (58.24%)** had final forecasts less accurate than simply repeating last week's answer, **606**. 242 beat it, 29 tied. The two facts coexist. It is an improvement across rounds, not proof that individual students acquired sophisticated forecasting skill. The easy historical prior was a major advantage.

The live form makes this a human story rather than just a chart. Asked what percentage of repeat players improved, **5 of 9** chose 50–74%; only **2 of 9** chose the correct 75–100% bracket. Some thought less than half. The teacher's quiz exposes the teachers'/attendees' own incomplete knowledge. These are **11 self-selected participants across a mixed student/staff form**, not a census of instructors. At the live answer reveal Anand says he did not know the answer in advance; he consults an agent. Respect the user's instruction to participants to guess without looking up answers.

See research-notes.md for independently reproduced counts and the entire 13-question aggregate response table. This is the primary new evidence beyond the prior talk.

## Four-beat discovery arc

### 1. The pupil taught the teacher to automate (00:45–09:18)

Hritik opens with TDS Mitra replies he says were generated without case-by-case guidance. They concern WebSockets, Telegram, sessions, schedule, missing links, and student support. He reports the bot actually checked for a missing link and acknowledged escalation rather than pretending to know. No measured accuracy/response-time or independent proof of escalation; don't portray an unsupervised support agent as infallible.

Anand says he borrowed Hritik's approach and called his own agent **Co-Mitra**. A student reported a failed Telegram relink; Anand asked an agent not merely to reply but investigate, fix, deploy and reply. He reports that the problem involved the Google Cloud project's OAuth branding/session expiry, a privacy page, verification and deployment. This is the operator's account, not an independently audited root-cause report. Do not expose the student's name or Google Cloud project, credentials, account/session data, infrastructure configuration, URLs containing authorization tokens, or any privileged action instructions. The remarkable thing is transfer **from a TA to a teacher**. Anand calls it his first full-fledged end-to-end infrastructure automation without verification and proposes another experiment with post-facto validation. Treat as a risk/learning question rather than encouragement to deploy without review. Co-Mitra is the callback to 7 Dec, not a second full TDS Mitra story.

### 2. The quiz that surprises its own course team (09:18–27:43)

Invite the reader to take 2–3 of the actual quiz questions before revealing historical results. Do not claim the quiz questions are exams or graded. The form initially says "Guess first. No need to look up answers." The first six are knowledge questions about the class; the latter seven are design opinions or hypothetical decisions.

Round one: 606 participants, 1,373 guesses, mean 479.56, median 401.
Round two: 649 participants, 1,353 guesses, mean 649.3559, median 650, zero exact final guesses, count revealed 24h before closing **534**. At the time of reveal there were 534 eligible students, and 115 more joined by close. The mean is within 0.36 of final actual and median within 1. Yet the **median individual absolute error for returning students** is still 49. A single near-perfect aggregate does not imply individual forecasts are near-perfect.

537 students played both games; 490 got closer. Their mean absolute error (MAE) fell from 233.229 to 60.456, their median absolute error from 206 to 49. For the 447 returning students who also submitted before the checkpoint, mean error at four stages was **232.02 → 76.07 → 70.51 → 60.23**. 90.8% of observed reduction happened between the last answer in Game 1 and first answer in Game 2; 3.2% with pre-checkpoint revisions, 6.0% after checkpoint. These are temporal arithmetic shares, not causal estimates. They had seen (or been offered) the previous result, feedback, peers' guesses, new tracker incentives, and could use AI. The target changed; the design was not randomized.

**The decisive baseline:** Everyone predicting 606 in Game 2 would have an absolute error of 43. On the same 537, this simple rule yields lower MAE than their real 60.46, and achieves about 110% of observed reduction from 233.23. Not a causal estimate of "110% of improvement came from knowing 606." All 649 final forecasts: 242 better, 29 tied, 378 worse than 43. Use the historical rule as a feasible forecast before the game. The ex-post mean of all final guesses is *not* such a feasible baseline; the first-day median of 650 (reported in prior analysis; validate date window if publishing) is a better prospectively available crowd example, provided one could observe/collect it.

**New information isn't automatically useful:** of 280 early participants whose final guess differs from their final pre-checkpoint guess, 152 improved, 128 worsened (no equal errors). Preethi asks if students who did not change were excluded. Anand confirms. The denominator is not all 649 or all 534; not everyone saw/read the notice. The fact that 115 arrived after the checkpoint does not mean anyone could have known that number. 534 is a lower bound, not a forecast of final participation. Avoid saying updating was a coin flip in general or feedback causes harm.

Two other quiz results show how much remains unknown: earlier failure recovery for a local LLM server was reported at 63.8% vs 22.1% for recording a terminal session, with different task definitions and cohorts; the quiz's plurality picked terminal recording (4/9), only 3/9 got local LLM right. Morning TDS Food Court rooms had average 95.57 vs evening 94.13 vs first professional workshop 88.06, per prior analysis; 5/9 picked evening and only 3/9 picked morning. Do not infer students generally outperform industry professionals: this is three particular sessions, different rooms/conditions, repeated/self-selected players and no randomization. These source-analysis numbers are not independently re-derived in this preparation unless stated otherwise. The key is that attendees do not automatically know which exercises worked, even when they teach/use them.

### 3. Give the learner a memory, not only a mark (27:48–48:27)

JK's crucial question at 27:48: **"what are they gaining out of this practice is not being captured."** Students report using solvers and doing tasks but not necessarily feeling they learned. Repeated performance can improve with context, model or tools, without durable transferable understanding. The missing evidence is a trace of the attempt, decision, outcome and reflection. This is the continuation of the 30 Nov episode, not an argument that all practice is worthless.

Anand shows a personal system at 29:59: while commuting, agents ask him binary decisions; he responds, saves decisions to a JSONL log, and a daily pending-actions prompt turns them into next actions/prompts. One actual decision is whether the next participation game teaches random samples versus biased samples or **influencing the outcome** instead of just predicting it. He picks the latter. This is an example of an agent reducing human effort while eliciting useful judgment. Not a completed new game or an experiment result. Public prompt link from chat: https://www.s-anand.net/blog/prompts/pending-actions/ . No private decision log excerpts or unrelated personal context.

Carlton at 35:01 explains exporting his own AI chats to reason about subscriptions, tool usage and reusable patterns. Hritik at 37:59 reports students asking "Just show me your setup" rather than another assignment walkthrough. JK says instead compare your setup with a peer's and adapt to your context; there isn't a single best workflow. Carlton at 41:10 suggests showing how the task was solved as part of assessment. Anand demonstrates his personal context explorer and passive capture of conversations, transcripts, messages, repo indices etc. The numbers he quotes are a momentary self-report; don't reproduce the private dashboard, email/WhatsApp/phone data or personal counts as spectacle. Teach the *architecture* abstractly: capture selectively, index with provenance, let agents retrieve with permission, ask user for high-value decisions, record results, reflect. More data is not necessarily better. Redaction, consent, least privilege and retention are part of a responsible context system, not optional extras.

### 4. Put confidence, reflection and safety to the test (48:53–79:36)

At ~48:53 Anand turns on more poll questions: guess historical GA2 participation, optionally buy insurance with some of a hypothetical mark; choose a mystery task based on your own capabilities, bid for a task; debate/courtroom design choices. The form is ungraded, later submissions may be after the live discussion. **Do not confuse hypothetical prices with actual marks.**

GA2 historical target is reported as **809 distinct institutional students with a saved result**, not prospective prediction of a future assignment. Nine guesses: median 700, mean 704.22, range 459–968, closest error 9. Eight of nine purchased hypothetical insurance: four chose ±25 for 0.75, four chose ±100 for 0.5, one exact-only, nobody ±5. Pairing each person's guess and chosen contract, only two would earn hypothetical credit, both 0.75. The total 1.5/9, mean 0.167. Use aggregate counts only, no per-person answer history. The correct answer comes from the earlier answer-key analysis; raw GA2 archive was not independently checked in this preparation. The instructor had not publicly revealed the answer when asking insurance in transcript; not proof no participant knew it. Don't interpret this small, non-random, retrospective sample as innate risk aversion or statistically generalizable calibration.

Auction form: 6/9 choose fixing a broken web app, 1/9 predict human preference, 2/9 keep credits, none hidden fact. Anand says he'd buy the web-app task; JK would pick human preference because of his context. That is a better scene than a generic risk chart: expertise changes which risk is attractive. If payout is gross and price is lost on failure, net expected gain = p × payout − cost (relative to keeping credits); break-even success probabilities 40%, 40%, 37.5%. No known true p for any student or tasks; the same option is not universally optimal. Bid game has a different allocation: only the highest bidder pays, can lose the price if unable to solve; no task was bought or scored. No recommendation that maximizing bid is optimal. Courtroom: 6/8 want mixed student+LLM judge, 5/8 want flagged human review for a suspected mark-trade, 2 a new independent student judge, 1 independent verdict. The hypothetical says an LLM finds a trade; in real use this is a flag, not adjudicated fact. Show the tension between efficiency and accountability.

At 52:51 JK explicitly invokes Manu Kapur's **productive failure**: attempt, feedback/consolidation and try a related task. Anand accepts at 53:55: after seeing score, ask students what they did and what they'd change; a follow-up tests the hypothesis. This is a concrete course-design decision to explore, not a claim it was implemented that evening. The debate is between discover-it-yourself pedagogy and explicit formative feedback. Literature supports problem solving followed by instruction under appropriate conditions, not deliberate confusion or withholding feedback without limit. A reader should be able to *try, see, explain, retry*. That is the story's ending principle.

**Stay through the later 20 minutes.** At 61:51 Hritik proposes collecting approaches/logs and making a course knowledge library; Carlton requests a prototype for Wednesday. No claim students must publish raw logs or that it already exists. At 65:24 students ask about GA6–GA8 timing; deadlines were reported/planned, not reliable current instructions. At 66:38 Karthik describes an overnight monitoring bot and worries whether silence means nothing happened or his agent failed. A notification-driven design can be less wasteful than repeated polling; actual delivery, receipt and response are distinct. Do not expose future release windows, tokens, exact challenge content, bot implementation tricks or guidance for evading Telegram limits. Adwitiya at 71:02 says he commissioned an architecture and tested implementation in less than 20 minutes (his report), **doesn't completely understand what was built**. JK asks for the creation trace, not just the end result. At 74:45 Karthik raises a serious concern: browser debugging access can cover Gmail and other tabs even if the job is only Telegram. This is the final counterweight to passive capture and automation. Use separate scoped profiles, minimal permissions, safe execution boundaries, explicit authorization and inspection; no exposure of real cookies, sessions, file trees or private logs. JK's suggestion of sandbox/VM is reasonable conditional isolation; his unrelated ads/WhatsApp surveillance anecdotes do not establish causal surveillance or invalidate encryption. Don't imply that because some data is online there is no incremental privacy risk. The movie tangent can be omitted; the video ends during a student's point, so do not invent a neat spoken closing.

The editorial ending can be: **A mark tells you what happened. A trace tells you how. A new attempt tests whether you've learned.** And a trace must itself be safe to collect and share.

## Chapter map (approximate, verify exact cues in video)

| Elapsed | Scene |
|---|---|
| 00:45–03:18 | Hritik shares recent Mitra replies |
| 03:18–09:18 | Co-Mitra report, end-to-end repair, start live quiz |
| 09:18–17:19 | attendees guess first six questions; some form responses still arriving |
| 17:19–23:55 | results reveal, 91%, 54%, actual 649 and aggregate 649.4 |
| 23:55–27:43 | crowd intelligence vs agent, baseline, Preethi challenges denominator |
| 27:48–34:15 | JK on metacognition, Anand's commute decision loop |
| 35:01–41:25 | Carlton's chat analysis, Hritik asks for setup, adaptable workflows |
| 41:25–48:27 | personal context architecture, Datasette/Turbopuffer discussion |
| 48:53–52:51 | insurance, learning by discovering |
| 52:51–54:40 | productive failure and explicit feedback agreement |
| 54:40–59:46 | mystery task, auction, courtroom design polls |
| 59:52–63:42 | purpose of ideation, Hritik's knowledge library and prototype request |
| 63:42–66:38 | talk summaries and GA schedule questions |
| 66:38–72:32 | overnight monitoring, student reports creation trace, uncertainty |
| 72:32–74:45 | film analogy (optional; not essential) |
| 74:45–79:36 | browser-debugging/data scope, sandbox/privacy concerns; truncated ending |

## Suggested interactions (choose 2–3)

1. **Take the class quiz.** Ask the exact 50–74 vs 75–100% question (and the 54% update question) before revealing actual numbers and the small n=9/n=10 form distributions. Clearly separate answer correctness from policy votes. No identity, session metadata, IP, exact timestamps, or raw TSV. Use modest labels and counts; do not claim representative faculty results.
2. **Baseline switch.** Start with a 91% improvement headline. Toggle MAE round 1 → round 2 → repeat 606. Reveal the 378 worse / 29 tied / 242 better distribution. Next show the four-stage matched-447 error trajectory and the share of reduction at each stage. Keep the 537 and 447 cohorts separate. Make the reader *feel* how a good baseline can invalidate an overconfident learning claim.
3. **The 534 reveal.** Ask reader to predict after hearing 534, explain why a lower bound doesn't tell the remaining arrivals, and reveal 649 plus 152/128 for those who changed. Don't provide live game answers or imply revision always helps.
4. **Buy a margin of error.** Replay the *historical, fictional points* GA2 question, choose ±0/5/25/100 and payout, reveal 809, then aggregate results. Make it local, ephemeral, no personal data collection, no real marks/money. State target is prior analysis and no direct archive recount. Or use entirely synthetic alternative with true target defined up front. Avoid combining the form's first reveal with the actual historical quiz if that spoils it.
5. **Learning log with safety.** Illustrated loop: attempt → compare with baseline → decide what to change → new task → inspect result. One toy example of intentionally scoped agent access, evidence and feedback. Let reader toggle what changes when a workflow log omits the decision or leaks a credential. Do not demonstrate actual debug-port exploit or display personal trace. A concrete, funny fictional example is better than a sprawling context dashboard.

Inspect existing portrait comic-page.avif (1530×2720) visually; don't describe its content from filename. Use it as a meaningful turning point, legible in the page, accessible alt text and full-size view. Working title may change after inspecting comic and recording. 


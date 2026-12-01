# Story context — TDS course ideation, Monday 30 November 2026

Editorial working notes for a future Claude build, created 1 December 2026. This meeting was a POSTMORTEM of the scored Sunday 29 November ROE, not a preview of its mechanics. Source authority: the 108m26s original WebM, all of transcript.md INCLUDING the long post-Anand discussion, and independently synced first-party ROE practice data. The transcript contains an embedded chat with personal emails, public names and links; any public page must redact those.

## The Monday series has arrived at its own exam

- 12 Oct — The Exam Is a Hypothesis: if agents solve problems, what can a test still teach?
- 19 Oct — The Exam Has to Pass Its Own Exam: students and solvers stress-test the game.
- 2 Nov — Should a Student Even Read the Exam? skills and humans around software.
- 9 Nov — Who Watches the Deadline Watchers? dynamic scheduling and the price of missing a live window.
- 16 Nov — The Score Can’t See Who Built the Solver: students build tools, teachers reconsider what marks mean.
- 23 Nov — The Rat Race Has a Team Door: shared maze, prioritization, co-op puzzles, observability, scarce time and relative scoring; it was then a proposal being tested.
- **30 Nov — The real ROE happened yesterday.** Instructors show large score improvements with practice. Students explain what they learned, what their agents did and did not do, and what broke. The *measurement of learning* becomes an argument about *fair assessment*; the faculty, not just the students, must learn.

**Strongest thesis:** A student can get an excellent grade and still be uncertain whether they learned anything. An agent can solve a question and still leave its human helpless when it quits. The test should measure the **ability to choose, recover, specify and verify with imperfect agents**—but fair assessment also requires **reliable timing, accessible interfaces, visible learning, recoverable scores and trust**. The course has to pass its own exam.

## The first scene: “Claude said, I'm not going to play the game”

**Lavanya ~46:21–50:33** describes practicing with Claude in Chrome and ChatGPT. She has little idea of the actual maze layout because agents did most of the exploring. In the scored ROE she combines them: one explores, long tasks go to the other. Then, with what she recalls as 15–20 minutes remaining, Claude refuses to continue: “I'm not going to play the game.” Her painful question: **“So, am I missing out something from the course?”**

Anand responds: “Despite Claude ditching you, you are in the top 10%.” She says she didn't know. This is remarkable in **both directions**. The student thinks the tool failure exposed a personal learning gap. The instructor sees performance excellence in a test designed for human-agent orchestration. She may have learned to assemble tools and steer them, but whether she could recover without either tool is unmeasured. Don't make the heroic claim that she “solved the exam without understanding it”; she consciously chose a workflow and did well by the published benchmark. Don't imply top ten percent is a final official moderated course grade; it is instructor-reported raw ROE standing.

At ~14:03–16:45, a **contrasting strategy** emerges. Sarang starts with 2 practice marks and ends with 94 on the scored exam. When Anand asks if he did it “manually,” Sarang explains that he **personally navigated** and used AI for specific subproblems: Claude helped build a GitHub Pages deployment tool, Gemini answered some tasks, and a browser extension captured console data for analysis. So “manually” is shorthand for **manual routing + AI-assisted task work**, not no AI. The important learned ability may be knowing **when to stop delegating**. Compare these two humans instead of staging a simplistic human-vs-AI competition.

Possible titles:
1. **The Agent Quit. The Student Made the Top 10%.** — strong human hook, exact direction supported.
2. **She Passed the Maze. She Asked What She Had Learned.** — softer but central learning question; avoid claiming she passed the overall exam before final grading.
3. **The Exam Scored 90. The Student Felt Defeated.** — another student (Preethi) scored ~90 and felt disappointed after 154 practice; these are distinct people, so don't conflate them.
4. **Three Examiners: The Score, the Student, and the System** — insightful but abstract.
5. **Who Grades the Experiment?** — connects the course's own process defects to teacher accountability.
6. **The Best Test Was the Student's Complaint** — provocative but dismissive of actual positive achievements unless handled carefully.

**My editorial favorite:** **“The Agent Quit. The Student Made the Top 10%.”** But Claude should inspect **both** existing AVIF comics before deciding final headline, placement and rhythm; the one-panel strip may favor a funny alternative.

## Proposed four-beat discovery arc

### 1. They practiced; the scores jumped (00–24:45)

Anand asks students and TAs to guess how much stronger the scores would be among those who entered four or more practice rounds than those who didn't practice. Guess range is broad (20%, 50%, 80%, 90%); the real data surprise everyone. From nine practice worlds matched to Sunday 29 Nov ROE, the **median raw maze marks** were:
- 0 practice worlds: **17.86** marks, N=442.
- 1 practice: **23.24**, N=123.
- 2–3 practice: **29.10**, N=133.
- 4+ practice: **56.81**, N=108.

Among 806 institutional ROE participants, **364** entered at least one practice world. The 4+ versus none ratio is **3.18x**, or **218% higher median**, not “80% improvement” or a randomized causal treatment. Those who practiced may be more motivated, more knowledgeable, have paid agents, better connectivity, more time, or been in active peer groups. **Even if it is not individual causal learning, it is valuable evidence that practice exposure and effective preparation are strongly associated with the outcome.**

Sarang's **2 → 94** and several student specializations are examples, but marks across different practice maze versions are **not on the same scale** (scoring/tier mix changed), so don't call that a 47× measurement of skill growth. The real improvement must be examined at common question families and in actions, not two differently scored exams.

The later 24–30 Nov longitudinal analysis is richer:
- For **97** participants who earned at least 20 common-family points in the latest practice, **69 increased** their common-family raw marks, **28 declined**. Same-person change is more informative than comparing different volunteers, but tasks/stakes and difficulty still changed.
- Among 69 improvers, the largest contribution came from **trying additional challenge families** (mean **+27.61** marks on newly attempted families). They did not merely become better at the questions they had previously solved. The 28 decliners saw particularly large drops in forecasting (mean **−8.79** within that subgroup), and did not compensate with breadth.
- One new Hosted API task **had not appeared during practice**. Those with any practice were more likely to attempt it (21.7% versus 12.2%), and their conditional mean was higher (21.72 versus 16.81). This is **suggestive of transfer** but selection and survivor effects remain.
- Strong counterexamples: an exceptional practice participant around **220** marks in one version earned **74.82** ROE marks; another with eight rounds and 89.93 open-v4 points earned **3.51** in the real ROE. These changing scales and different question supply mean “decline” must be defined carefully.

The compelling beat is the difference between **getting better at the same task** and **getting better at choosing what to attempt**, then adapting when a new task appears. That is a plausible human-agent skill with observable evidence—not a proof that TDS pedagogy caused long-term learning.

### 2. The humans invented three different solutions to the same exam (14–51m)

Sarang controls navigation himself and employs separate AI tools for deployment, analysis and answer generation. Lavanya lets multiple agents run the maze, then sees one abandon the assignment. Carlton [40:24–42:29] argues humans should often avoid direct UI manipulation and let well-designed agents interact through APIs; he says his own Codex setup with a short orchestrator prompt reached a **top-five raw scoreboard**. This is his **self-report in the meeting and a pinned shared-chat trace**, not an independent blinded benchmark. He brings a different level of preparation, expertise and possible access than a first-time learner; his ~142-word prompt or ~20-minute session doesn't show the experiment was equally reachable to all.

Preethi [34:19–38:23] makes a more surprising point: she initially thought maze practice was pointless, then her group developed **“synergy”** and a sense of **empowerment**—but agent tools behaved inconsistently and the actual exam was stressful. Anand interrupts the heart of her self-reported learning by noting her **154-point practice high**. This shows a subtle educational blind spot: **the teacher reaches for marks precisely when the student is reporting confidence, collaboration and capability**. Don't turn it into a villain scene; highlight that it is easy for even data-driven instructors to overlook the thing they intend to measure.

Preethi later says she did **not** use replay sharing even though session replays existed. Anand describes a desirable reusable learning loop: record → inspect agent mistakes → compare with peers → modify skill/prompt → predict what will happen in a **new** task. This was proposed/encouraged; don't pretend it was widely adopted or validated.

### 3. Then the exam itself was put on trial (21:55–80:40)

There are **TWO distinct deadline problems**:
- **Maze entry** was initially advertised to allow admission through just before **1:45 PM IST**, then tightened to **1:15 PM** minutes into the exam. Anand explicitly acknowledges this reversal as **his mistake**, with at least two identified students who loaded the stale instructions and did not reload. A later complaint triage identifies a **larger possible stale-page cohort** with about 14 accounts, two clear complainants; names, eligibility and remedy need verification. A claimed intent to teach vigilance does **not** remove a duty to communicate consequential rule changes clearly.
- **Four separate games** were presented with a **4:00 PM** deadline in one exam page state but changed to **1:45 PM**. Several students say the lost window was not signposted/they had already left the exam page. Do not mix their eligibility or impact with the maze admission cohort.

Adwitiya, [25:15–32:26, 55–64:11, 71–75:22], raises timing, end-to-end lag, icons hidden by other players, blocking jigsaw notifications and difficulty relative to preparation. He says the changes were **“unethical”** in the context of graded, consequential work. Anand itemizes concerns at ~31:31, but later interrupts, overrules him and mutes him briefly while the student is articulating the timing objection. Adwitiya's final, profound point (after Anand leaves around 64 minutes) is that he and his classmates **look up to teachers** and need proactive communication and assurance that issues will be heard. He came to feel he was **tolerating** the course rather than excitedly learning. Treat both perspectives fairly, **never as “whiny students vs tough teacher.”**

**Latency trap for data storytellers:** The course developer says the measured server call maximum was ~700 ms; a student describes multi-second UI/click queues. These can **both be true** because server response time is not end-to-end time on an overloaded device/browser/agent queue, and more than one command can stack. The instructor suggests some teleport confusion; the student explicitly distinguishes intentional teleport tiles from **queued mouse events**. If the story uses this exchange, DO NOT conclude the student simply misunderstood traps or had poor internet. The proper measure is end-to-end action latency plus queued inputs, client frame rate, rendering/overlap, network and agent turns. Missing telemetry remains an uncertainty; inspect independent load tests before any performance verdict.

**Marks recovery:** the team reconciled authoritative maze/game ledgers to recover marks even without clicking Save; the instructor says so near 23:56 and Carlton repeats a verified communication at 101:48. The 30 Nov complaint research reports **155 students recovering ~3,970 maze marks**, and **522 recovering 8,132.95 standalone-game marks**. The underlying separate registers need verification of population, cutoff, idempotency and any pending peer-graded games. This addresses a real failure mode, but does not answer access-loss or misleading instruction claims. Don't assert all marks/complaints were finally settled or all standalone media had been graded.

**Complaints catalog:** as of the 30 Nov morning register, roughly **255 complaint records** (NOT 255 distinct students) were categorized; two HIGH stale-deadline cases, other categories with evidentiary/impact variation, many recovered/closed. The DONE count subsequently changed in the instructor's own summary. Record counts depend on timestamp, definition and merging; avoid sensational, false counts. Some medium complaints lack corroborating logs, but **absence of a server-side error is not proof a student did not suffer interface or connectivity failure**. Separate proof of system facts from adjudication of an individual's eligibility.

**A tempting but false conclusion:** the team fixed Save, so the exam was fair. Recovery fixes score transport, not equal information/access; and a student could still lose a chance to enter. Conversely, students may feel lost, but the score record can show real progress; listening doesn't mean awarding every requested mark. It's possible to respect both.

### 4. An experimental class needs a feedback and accountability loop (64–108:26)

**Do not end at ~64 minutes when Anand leaves. More than 40 minutes remain**, including the most important human and institutional lessons. JK (who later must leave for sleep) and Carlton debate whether a three-credit course can prepare students for rapidly changing AI work while still respecting CGPA. They promise **operational review and moderation**, not universal extra marks. They distinguish intentional difficult assessments from technical mistakes that need remedies.

Adwitiya [~72:00–75:22] says he wants reassurance **before** he must escalate criticism and that the course became something to *tolerate*. At [~89:59–91:24] Carlton candidly observes that the course may be failing to communicate **what students have gained** and explicitly apologizes for mistakes. His line “they're not afraid of criticism” is a *stated ideal*, not proof every complaint was handled well. Carlton also says the faculty themselves face cognitive overload and serve as counterweights to each other. The course team is learning by being challenged.

At [93:15–99:30], another student questions the score distribution and what methods the test expected. Carlton says he deliberately attempted ROE with a sparse prompt and low direct effort as a baseline, but this **experienced faculty benchmark** cannot replace a novice baseline. He proposes publishing anonymized high-performing workflows and what they learned—not just results. At [100–108m], a working student raises unannounced/rolling deadlines and conflicts with work. Carlton says he has **opposed** that policy internally while acknowledging the instructor's rationale: agents should watch changing opportunities. The unresolved design question is **which parts of real-world volatility are essential for learning, and which are simply avoidable assessment inequity?**

**Strong ending:** “The instructors wanted students to learn when to trust agents. The students needed to learn when to trust the exam. On Monday, both sides discovered they were still learning.” This must be earned from the specific scenes, not inserted as an inspirational slogan.

## Cast and how to use them responsibly

- **Anand**: sets task/agent frontier and challenge policy, takes responsibility for maze entry time change, recovers marks; is quick to translate student anecdotes into raw-score evidence and sometimes prematurely shuts down objections. He leaves at around 64 minutes; do not attribute post-64 dialogue to him.
- **Sarang**: human-guided maze navigation and AI-specialist tasks, not “without AI.” 2 in an early practice version, 94 in scored ROE; these aren't directly comparable competence scales.
- **Lavanya**: high-performing orchestration, mid-ROE model abandonment, uncertainty about what she learned; top ten percent is an instructor's immediate observation, not final published grade.
- **Preethi**: explains unexpected collaboration and empowerment plus the stress, mixed agent behavior, dynamic deadlines and notes UI issues.
- **Adwitiya**: articulate student critic; accepts pedagogical ambitions, disputes implementation and consequential exam fairness; visible risks of interruptions/muting by instructor. Let him be an equal contributor to the inquiry, not a foil.
- **JK / Jayakrishnan**: attempts systematic debrief, student-relevant normalization, human-human-agent collaboration; late-night/New Zealand connection; eventually leaves around 80 minutes.
- **Carlton**: human/agent boundary and API argument, own orchestrator benchmark, listens after Anand/JK depart, explicitly acknowledges learning-communication gaps and lost enjoyment; his “ride the dragon” metaphor can be visually memorable, if not overloaded.
- **Sushmita / Susmita**: student describes practice optimization, unexpected exam issues and agent refusing due to “malpractice” interpretation (in meeting chat). Name spelling check in video and comments.
- **Karthikkumar**: later working-student perspective on rolling deadlines and fairness; asks to know what other candidates did, pushes against pedagogy that disrupts work.
- **Other students**: high scoring specialized tasks, later collective improvement/decline patterns. If showing private marks, anonymize unless the specific result was voluntarily shared publicly and permission/reuse is clear.

## Video timeline for precise seeking (verify WebVTT, not only transcript)

| Approx local video | What happens | Meaning |
|---|---|---|
| 02:04–04:58 | Students arrive; Adwitiya requests time; Anand presents learning question | The room has both achievements and unresolved grievances |
| 05:04–11:49 | Poll guesses practice impact; instructor surprised | Make the reader guess before revealing 3.18x association |
| 11:49–13:55 | Human vs agent learning, jobs judged by team output | Capability vs attribution |
| 14:03–16:52 | Sarang 2 → 94, manual navigation + AI subtools | “Manually” doesn't mean no AI |
| 16:52–21:55 | Extreme specialization and open-source solvers; score normalization | One high score can hide a narrow skill |
| 21:55–24:45 | Two changing deadline regimes, some recoverable marks | Instructor takes some responsibility, disputes others |
| 25:15–32:26 | Adwitiya's 4–5 concerns; chat joins critique | Instructor hears and partly summarizes |
| 32:26–37:57 | TA preparation, Preethi's synergy / empowered practice, agent instability | The most human learning evidence |
| 37:57–42:29 | Replay sharing, APIs vs GUI, Carlton orchestrator pitch | A possible compounding learning loop |
| 42:43–46:21 | Sushmita's unexpected app behavior, optimization, instructor feedback | Strong students can still fail to transfer |
| 46:21–50:33 | Lavanya's agents / model refusal; instructor top 10% reveal | The contradiction at the heart |
| 50:33–59:15 | API vs visible lag, agent refuses exams, what counts as trap | End-to-end experience vs server telemetry |
| 59:15–64:12 | Adwitiya raises grade weight and late changes; heated exchange | Timed exam policy is consequential |
| ~64:12 | Anand leaves call | The story must continue |
| 64:20–70:50 | JK acknowledges review, balancing innovation and fairness | Real governance, not empty reassurance |
| 70:50–80:40 | Student trust, tolerating course, faculty response and calibration | Both student and educator are assessed |
| 80:40–89:59 | Carlton's case for experimentation, limitations and CGPA | A competing view, unproven employment claims |
| 89:59–93:15 | Carlton on enjoyment and course failure to communicate learning | Natural editorial pivot |
| 93:15–99:49 | Score distribution, facilitator's “lazy student” benchmark, workflow example | High-performing trace does not equal novice accessibility |
| 100:01–102:05 | Missing Save concern; authoritative score recovery | What was actually fixed |
| 102:06–108:15 | Working students and rolling deadlines; faculty counterargument | Ends with unresolved tradeoff, not false consensus |

## Visual/interactions: no more than 2–3 headline moments

1. **The human–agent switchboard.** Three anonymized archetypes from the actual session: (A) human navigates, specialist agents solve (Sarang); (B) two agents divide tasks, human supervises (Lavanya); (C) one orchestrator delegates to subagents (Carlton). Let reader choose which path survives an agent refusing to continue. **Do not show or reconstruct hidden real ROE questions or GUI controls.**
2. **A practice association, not a learning proof.** 4 bars 17.86 → 23.24 → 29.10 → 56.81, with N and raw-maze context and gentle in-chart notice “Different students; not randomized.” At reveal swap to an individual longitudinal cohort and **69 vs 28**. If slide uses mean or marks capped 250, recalculate; never label these as official grades.
3. **The teacher's dashboard has a blind spot.** The large number 154 (Preethi practice) occupies one lane; the words “we formed a group” / “felt empowered” occupy another. Reveal that neither alone validates sustained transfer and that subjective learning is still a legitimate output to measure. Avoid sensationalizing her score or downplaying her concerns.
4. **Two deadline clocks.** Separate maze entry (1:45 → 1:15) from four games (4:00 → 1:45); show the last page the student actually saw and the changed page, and an alert/no-alert toggle. All clocks IST and properly labeled. This should illustrate *information asymmetry*, not provide an exploit/method to contest the user's grading.
5. **The latency illusion.** A 30ms/100ms backend turn can coexist with a multi-second UI agent backlog; illustrate distinct layers of request → server → browser render → queued click → agent observation. Numeric model must be labeled *illustrative* unless actual traces are available. Avoid declaring Adwitiya's experience bogus or proven.
6. **Performance vs learning vs fairness Venn / scorecard.** Small, accessible labels, not a dashboard: a real task outcome, a demonstrated transferable capability, and an inspectable fair opportunity. Different evidence each requires.
7. **A replay-annotation mini-lesson** showing a near-success, model refusal, human takeover and retrospective “what would you do next time?” choice. Use entirely fictional synthetic logs, not private replay or actual agent tokens.
8. **Cartoon placement:** use full-color comic-page.avif at the turning point where the broader course narrative becomes visible. Use monochrome comic-strip.avif as a comic relief beat near agent refusal, overloaded exam or feedback, ONLY after actually inspecting both so the jokes aren't contradicted by the content. A comic isn't a factual screenshot.

## Evidence and editorial ethics

- **Preserve the conflict**; a story that only praises the unconventional exam misrepresents the last hour. Conversely a story that solely condemns the exam discards real observed improvement and creative human–agent strategies.
- **Do not call self-selected practice causal learning**, or compare raw points across changed practice scales without controlling task families.
- **Do not call a failed agent “proof” the student is helpless**, or call a high grade proof the student learned. Measure transfer via new tasks, process evidence and later replication.
- **Do not mistake successful score reconciliation for equal opportunity**; admission failures, stale directions and inaccessible interaction are different.
- **Do not claim that low backend latency disproves long UI waits**. Keep uncertainty and evaluate client-side traces.
- **Do not repeat secret student emails/pseudonym joins, complaint register identities, unreleased graded question answers, video of students without consent, private chat logs, passwords, access tokens, or specific embarrassing anecdotes not made public by speakers.**
- **Do not presume any particular remedy was approved.** JK and Carlton promised normalization and review, not a specific curve or a second exam.
- **Do not let the original research serve as a speaker:** many striking 29/30 Nov counts were computed after the Sunday exam or during Monday morning; do not attribute them to a participant if not in the recording.
- **Avoid name/identity gossip**; if a notable student is in the video speaking voluntarily, a short accurate quote with consent/visibility context is different from publishing a new joined profile about their academic record.

**Closing test for Claude:** Without a lecture about AI, the reader should be able to answer: *What did practice predict? What did Lavanya and Sarang do differently? What did Preethi learn that the scoreboard missed? Which failures were technical, which were assessment policy, and which remain uncertain? What should a verifiable agent-era exam measure next term?*


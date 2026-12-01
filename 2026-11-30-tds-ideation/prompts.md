# Prompts

## Build Prompt, 01 Dec 2026

<!--
cd ~/code/talks/
claude --model opus --effort medium
-->

<!-- Original metaprompt/source: https://chatgpt.com/c/6ad6b3d4-12a0-83ec-97b2-e792263fffb5 -->

<!-- Full-color comic-page.avif provenance: https://chatgpt.com/c/6b0e0ddd-fd30-83ec-9e34-f51f6af85939 -->
<!-- Single-panel comic-strip.avif provenance: https://chatgpt.com/c/6b0e0d4d-0a4c-83ec-8caa-3a99aecc87a1 -->

```markdown
Create a memorable, rigorous and visually original **single-page interactive talk story** for the **Monday 30 November 2026 IIT Madras Tools in Data Science course ideation postmortem**, eventually at **2026-11-30-tds-ideation/index.html**. The meeting recorded on 30 Nov runs **108m26.292s**, substantially longer than the previous Monday calls. It begins with course learning outcomes and ends with a deeply consequential exchange about whether students have been learning or merely tolerating the class. The real Sunday 29 November 2026 ROE maze just ended. This is **not** another exam design kickoff: it is the day the course team itself is examined.

**THIS IS A BUILD PROMPT FOR CLAUDE TO EXECUTE LATER.** The current request is to prepare JUST PROMPTS, story context, links and research. When executed later, create the finished page and minimal supporting assets, but **never** change the course, exam or network games, student datasets, original video/audio/transcript or existing comics; do not commit, push or publish. This preparation phase must not create HTML.

## Read first and establish source hierarchy

1. **./transcript.md**, ALL 744 lines, including the appended meeting **## Chat** and the entire **post-Anand segment from about 64:00 to 108:15**. Do not stop when the main lecturer leaves: Adwitiya's most revealing feedback to Carlton and JK, Carlton's acknowledgment of gaps, score-recovery reassurance and a working student's final deadline objections occur later. Timecoded transcript is an ASR/edited extraction; inspect decisive lines in the original video and embedded WebVTT before using exact quotes or attributing emotions. Beware chat entries with private student email and external private share links.
2. **./story-context.md**, which proposes two human openings, a four-part discovery arc, a precise time map and the distinctions between student experiences and course intent. Treat it as a working hypothesis: rewrite ruthlessly for clarity and emotional impact after reading the recording.
3. **./research-notes.md**, with independent practice participation counts, limits of observational comparisons, longitudinal score evidence, deadline chronology, latency evidence, score reconciliation versus fairness, and scholarly context. Trace major numbers back to first-party original data.
4. **./links.md**, which gives correct published video/audio URLs, both comic provenances, prior Monday talk pages, precise local data paths and independent reading. Use public links for the eventual reader; keep private workspace/source identifiers out of public HTML.
5. The user-requested **~/Documents/chatgpt/TDS 2026 09 ROE*.md** (four matching files): **Practice Maze Analysis**, **Complaints Catalog**, **Solver Skill Comparison**, and **Challenge Ideas**. The primary Practice Maze Analysis is a *large chronological analysis* with earlier drafts/provisional counts and later corrected outcomes. Focus on the late Nov 29–30 sections, especially the latest ROE report and longitudinal improvement breakdown near lines 11311–12542. The complaints catalog includes a useful critique of this exact meeting near line 804 onward. These are research sources, **not public artifacts to upload, expose or quote from as student testimony**.
6. Relevant code and synced evidence, read-only: **~/code/tds-network-games/MAZE.md**, its **“Changes, 29 Nov 2026: the ROE”** chapter, actual world game/lab source and .private/maze/*/players.csv; **~/code/exam/src/exam-tds-2026-09-roe.info.js**, actual grader and reconciliation source; **~/code/tools-in-data-science-public/2026-09/** (the actual repo on LocalMCP2; ~/code/tools-in-data-science/ is absent). User-authorized narrow exploration of past chats, student WhatsApp/Google Chat discussions and other repos is for **checking narratives and omissions**, not publishing identifiable student discussions, game logs or grading data.
7. **Read actual HTML + prompts for completed previous Monday talks**, not their summaries: ../2026-11-23-tds-ideation/{index.html,prompts.md,story-context.md,links.md} (“The Rat Race Has a Team Door”); ../2026-11-16-tds-ideation/ (“The Score Can’t See Who Built the Solver”); ../2026-11-09-tds-ideation/ (“Who Watches the Deadline Watchers?”); ../2026-11-02-tds-ideation/ and ../2026-10-19-tds-ideation/. Also inspect the recent SUTD talk story pages if they improve the video interface or narrative design. Use the applicable coding, design, data-story, interactive-storytelling, interactions, memorable-explanations and verification skills. **Carry over experience and quality, not repetitive composition, headings or CSS.**

## The story most worth telling

At **~49:25**, Lavanya says she let her agents explore the maze throughout practice, so she barely knows the actual layout. In the real ROE her tools worked together until **Claude stopped cooperating mid-exam**: “I'm not going to play the game.” She asks, **“So, am I missing out something from the course?”**

At **~49:50**, Anand replies, “Despite Claude ditching you, you are in the top 10%.” She did not know.

That's the entire theme in two sentences. **The scoreboard says the student excelled. The student's question says the outcome was incomplete.** It is not a contradiction to be waved away with reassurance. The test rewards orchestration, making tradeoffs and using tools; on that measure she appears to have done well. But was she better at **recovering from an agent's breakdown, understanding its capabilities, identifying the next opportunity and learning independently**? The raw mark doesn't measure all that. Even the student isn't sure. A *learner-experience gap* remains whether or not her rank is excellent.

A second player changes the interpretation. Sarang [14:03–16:45] went from **2** raw marks in the first practice version to **94** in the real scored ROE. His initial agent navigator didn't work reliably, so he **navigated manually**, using Claude to build a reusable GitHub Pages deployment tool, Gemini for other tasks and an extension to capture debugging data. **He didn't “avoid AI”; he learned where to give AI the job and where to take control himself.** His two raw scores come from different practice/ROE versions with changed difficulty and maximum, so don't claim it is literally 47-fold human learning.

A third gives a high-level perspective: Carlton [40:24–42:29; 96–99m] used a concise ~142-word orchestrator prompt and reports reaching the **top five** on a raw leaderboard while spending much of his time elsewhere. That is a faculty expert's **anecdote** with prior knowledge and tools, not proof a novice should have done the same or that the system was universally fair. He favors agents using structured APIs over humans fighting the graphical UI.

The design question is **not** “Did humans or AI win?” It is **“What did the human actually learn to manage, and what does a mark tell us about that?”**

**Working headline:** **“The Agent Quit. The Student Made the Top 10%.”** Alternative “She Scored in the Top 10%. She Asked If She'd Learned Anything.” Both remain subject to inspecting the two provided comics, the video and narrative rhythm. Avoid saying she “passed the whole course” or “learned nothing”—neither is established. A test score that feels like failure to a learner is a story, not evidence that she failed.

## A possible four-beat narrative, not chronological minutes

**1. Guess how much practice mattered (~05–22min).** Turn Anand's live poll into a reader interaction. He asks how students who entered **four or more** practice worlds fared compared with those entering **none**. Present plausible guesses (20, 50, 80 percent). Then reveal the **actual median raw maze marks** for **806** scored ROE participants, independently rederived on LocalMCP2 by matching nine practice-world players.csv files:
- **No practice: N=442, median 17.86**.
- **One: N=123, median 23.24**.
- **Two/three: N=133, median 29.10**.
- **Four or more: N=108, median 56.81**.

The difference is **3.18×** in medians, or **218% higher** for the 4+ cohort, not a causal effect of practice. Those students selected themselves into more practice, potentially have more time, stronger prior skills, more capable agents, paid tools or better networks. This is a large, useful **association**. Don't smooth away the surprise, but don't imply a randomized causal finding. “Practice helped” is a plausible interpretation but not the only one.

The deeper analysis shows *what* changed. Within the selected **97** who scored ≥20 points in retained challenge families in their latest practice, **69 improved** common-family ROE marks and **28 declined**. Among the improvers, most net improvement arose from **attempting different challenge families** (+27.61 mean newly attempted-family marks), not simply getting better at the same type. The 28 who declined were hurt particularly by forecasting and failed to compensate by broadening their task portfolio. A genuinely **new Hosted API** challenge had higher attempt rates among practiced students (**21.7% vs 12.2%**); an exploratory sign of transfer, not causal proof. Some exceptionally high practice performers declined dramatically as the rules changed. Score scale, stakes and task mix changed; reproduce only if you can reconcile the analysis to raw records, or cite as secondary cohort analysis with explicit definition.

**2. Three strategies, no one universal agent (~14–51min).** Sarang uses human navigation and specialist assistants. Lavanya delegates navigation and hard subtasks to different agents but meets a mid-exam refusal. Carlton uses a compact orchestrator, a subagent stack and structured APIs. Their “successful” choices differ. The skill may be **knowing when to delegate, monitor, intervene and recover**, not writing a single magic prompt. One student’s model refusing a task because it misinterprets “exam” as prohibited help despite the course permitting agents is a separate failure mode, not something to mock. Show the consequences of a failed agent handoff. Do not invent details of private API credentials or exam answers. Contrast agent output with human decisions rather than presenting model logos as the whole explanation.

**3. The course measured marks, but a student reported something else (~32–64min).** Preethi says she initially considered the practice games a **waste of time**. Then her group formed, shared help and developed an unexpected sense of **synergy and empowerment**. Her agent tools behaved unpredictably during the real ROE, making it hard to choose between manual control and automation. Anand initially responds by looking up her **154-point practice score**. That is a memorable blind spot: the most inspiring evidence of learning in this meeting was a student's *account of belonging and new confidence*, not the number. Don't make subjective confidence proof of durable transfer; the teacher's score data is also useful. Put the two measures side by side and let the reader see why both matter.

Then the genuine grievances arrive. There were **two distinct changes** on Sunday 29 Nov, not one:
- Maze **admission cutoff** first presented as ~**1:45 PM IST**, later changed to just before **1:15 PM**, a few minutes into the exam. Anand calls this his **mistake** [~21:55–23:34], and complaint triage subsequently identifies a possible stale-page cohort, including **two high-validity cases**. A stale page is a problem if students rely on its official information; detecting “students loaded the page but didn't reload” is not evidence they knew the new cutoff.
- **Four independent mini-game deadline** first shown as **4:00 PM**, later reduced to **1:45 PM**. Students argue they did not receive clear notification; faculty argue deadline monitoring is part of an agent-era skill. Those aren't equivalent to “any random date is fair because students should use agents.”

Students also report **hidden map icons behind crowd overlays, jigsaw notification popups, missing control, slow multi-second click queues** and difficulty on more demanding real tasks. Server telemetry from a 500-bot rehearsal can be healthy while client/agent latency is terrible; a Cloudflare round-trip is **not** a full UI/agent path measurement. The instructor initially says some jumps may be designed teleport traps; Adwitiya clearly distinguishes deliberate traps from clicks piling up and firing later. Preserve this unresolved distinction. Good observability requires tracking both sides, and good teaching requires listening before diagnosing.

**4. The exam itself must learn (~64–108m).** Anand leaves around 64 minutes after a tense exchange with Adwitiya about the 20%-weight ROE and deadline reductions. **More than forty minutes remain. The story MUST follow them.** JK and Carlton continue. JK insists scores will be reviewed/normalized and the team must learn from specific technical issues. Adwitiya says what he sought from teachers was **communication and reassurance before students have to escalate** and that a course that once sparked curiosity now feels like something to **tolerate**. His criticism is strong, but it comes from engaging with the course, not a desire to avoid learning.

Carlton [~89:59–91:24] admits the faculty may be failing to communicate **what learners have gained**, apologizes for mistakes, and says they want students to enjoy rather than endure the course. At ~95–99min he suggests showing what high-performing workflows did, not just their score. At ~100–102min he confirms that, according to communications received from Anand, the team recovered authoritative marks when students had failed to paste results and Save. At ~102–108min a working student raises the costs of rolling midweek deadlines; Carlton says he **opposed that policy internally** but acknowledges the idea behind it: real-world information doesn't arrive on a learner's timetable.

The payoff: **the teachers have also learned what their exam does not yet measure, and must decide which friction is pedagogically useful versus which is avoidable or unfair.** Don't end with a cheerful claim everyone agrees or every complaint is resolved. The goal is credible reflective teaching: a course that invites students to verify AI ought to verify its own rules, feedback, interface and learning claims.

## Hard data and fairness guardrails

- The **806-person practice comparison** is **maze-only raw marks** from actual scored world, and excludes peer-reviewed/fun-game marks. Four game marks and moderated course grades aren't the same distribution. Final conversion was still being discussed on 30 Nov.
- **0 / 1 / 2–3 / 4+** groups represent number of **distinct practice worlds entered**, NOT number of full, serious 45-minute attempts. No practice record ≠ zero prior preparation.
- **3.18× is median contrast, not evidence 218% individual learning**. Strong selection effects, differing tools and changing tasks. The 97-matched 69 vs 28 comparison is an additional selected longitudinal subgroup; explain its threshold.
- Do not conflate pre-exam evidence from **23 Nov** with **29 Nov actual scored ROE**, or a student's **initial practice score** with a calibrated practice-to-ROE comparison.
- The actual Sunday exam info states **250 raw maze marks**, plus four 15-mark games, with total ROE worth **20% of course score**. This does not mean every student could or was expected to reach 250. The instructor explains the calibration uses a strong-performance reference; don't imply 250 is a percentage or “a normal student should get 250.”
- The complaint catalog has **records**, not counts of distinct students. Morning categorization of **255** reports included **2 HIGH, 69 MEDIUM, 110 LOW, 74 DONE**, while the author's later summary said **79 DONE**. Exact counts evolve; don't build a deceptive complaint “verdict” chart or publish student-specific complaints without consent.
- Authoritative recovery was reported for **155 students / ~3,970 raw maze marks**, and **522 / 8,132.95 mini-game marks**. Confirm original reconciliation cutoff and pending peer marking before presenting those as settled final grades. **Recovering marks ≠ restoring someone's chance to enter** and does not by itself resolve a deadline-notice dispute.
- **A server measuring subsecond requests does not falsify a student's experience of multi-second rendering, batching or agent delay.** If you show a latency stack, use a generic conceptual illustration unless a full client/server trace is available.
- Distinguish **an instructor's mistake already acknowledged**, **a student-reported experience not yet adjudicated**, **an official accommodation decision** and **a pedagogical design choice**.
- A public story should not shame, de-anonymize or profile specific lower-scoring students, include private WhatsApp/Google Chat posts, student emails in the transcript, medical/accommodation status, replays and score journals, face/video/audio submissions, API tokens or internal server data. Named speakers present voluntarily on the recording can be quoted briefly with precise attribution, but publishing new combined student-performance profiles requires care.
- Don't treat “they can use AI” as blanket permission to access secrets, impersonate, attack systems, or disregard consent.

## Make this interactive where it actually improves understanding

Choose **two or three** mechanisms, not a dashboard of every number:

1. **Guess the practice effect.** Invite a reader to predict 20%, 50%, 80% then reveal four actual medians with sample size, units and a one-sentence non-causal caveat. If possible, reveal a second plot of **improvers vs decliners** in the stringent common-family subset. One graph should visually show that **diversifying** tasks can matter more than maximizing one task.
2. **The agent handoff test.** Three hypothetical role cards: human pilot + AI specialists (Sarang style), dual-agent explorer/solver (Lavanya style), and orchestrator with subagents (Carlton style). An agent refuses to play halfway. Ask the reader who should notice, switch modes and recover; show why a top score doesn't fully reveal contingency skill. Fictionalize UI and tasks to avoid copying a private graded maze.
3. **Two deadline clocks, one page.** Show an invented but faithful student journey: load original official instructions, navigate to maze, return later to a different game deadline, realize a change happened without conspicuous notice. Keep the **maze 1:45→1:15** and **mini-games 4:00→1:45** clearly separate, use IST and distinguish policy from UI defects. Let the reader discover the fairness/design implication without prescribing automatic marks.
4. **The latency mismatch.** Place server time, browser response, queued input and agent turn on one labeled flow. Show that 40ms at the server can coexist with seconds at the user (all illustrative); never claim the server was down or the student's network was at fault without end-to-end measurements.
5. **A learner-outcome meter that isn't a score.** Contrast “I scored 154” with “we formed a group and felt empowered.” Ask which is evidence for task performance, collaboration, confidence, and transfer. Reveal that neither alone proves sustained capability.
6. **A replay-based retrospective** with entirely fictitious synthetic events and an editable “what will you change?” check. The original course has replay export and reflection prompts, but the meeting shows these were underused.

Do not build all six. Use an original visual grammar that suits the **existing** illustrations. **comic-page.avif is a full-color portrait 1055×1491 explainer comic**; **comic-strip.avif is a black-and-white square 1254×1254 single-panel gag**. Both already exist in this directory. Inspect them visually before placement; give each a specific narrative job, readable mobile layout, useful alt text, and optional full-size zoom. Do not regenerate either, and do not mistake comic visual metaphors for photographic/source evidence. Preserve their separate provenance comments.

The article must make sense without interactivity or playback. Big, legible text and strong contrast matter: many of these readers are older professionals or students on mobile devices. No tiny timeline labels or hidden information that requires hover.

## Video and interaction quality bar

Use the actual tested video URL **https://media.s-anand.net/2026-11-30-tds-course-ideation.webm**, NOT the nonresolving **https://media-s-anand.net/2026-11-30-tds-course-ideation.webm**. Local ~/r2/media/2026-11-30-tds-course-ideation.webm is **6506.292 seconds**, AV1 video 1280×720, Opus audio and embedded WebVTT. The server replied HTTP 200 but with **audio/webm MIME**; browser-test actual video/audio/captions/seek. Audio fallback is ./2026-11-30-tds-ideation.opus and **https://github.com/sanand0/talks/releases/download/talks/2026-11-30-tds-ideation.opus**, verified HTTP 200 after redirects. Use the full transcript for accessible search and citation; do not expose the private email address pasted into the meeting chat.

Emulate the finished Monday talks' behavior:
- A **single persistent video element** across Story and Video/Transcript views, not a player remount that loses current time.
- In-paragraph timestamp links and chapter boundaries at important changes in topic, synchronized seek/current-chapter UI, deep-linked time state and correct browser back/forward history.
- Captions from actual video WebVTT or verified extracted captions, transcript accessible by keyboard and screen reader, native media controls, no autoplay, speed control if appropriate, reduced-motion and focus states.
- Sources integrated where claims are made, not a bibliography-only afterthought; precise public research links and a clear “data is observational” note for charts.
- Fully responsive, legible at mobile and desktop, smooth but nonessential animation. All figures must have text equivalents and avoid using color as the only channel.

Independent contextual research already traced in links.md: **Soderstrom & Bjork, Learning Versus Performance (2015)**; **CAST UDL 3.0 (2024)**; EU Education and Training Monitor 2025's limited learning-effects evidence; OECD PISA 2025 published in 2026. These support **skepticism about conflating performance, learning and access**, not claims about this particular class.

## A final editorial and technical verification gate

Don't write until you can answer: **What is the one question this episode resolves?** It should not be “How many students got marks?” but something closer to **“What happens when the human-agent partnership succeeds on the scoreboard and fails the learner's own expectations?”** Show at least one finding that could falsify your interpretation: the 28 common-family decliners, the strong students with poor exam outcomes, or the surprising new-task attempts by practiced students.

Before handing over a built page, independently check:
1. Exact people/quotes/video timestamps across 108m26.292s, including the long discussion after the instructor leaves.
2. The four practice categories, Ns and medians against the real player CSVs; meaning of **69 improved / 28 declined** in the selected 97-person matched cohort; raw maze vs peer games vs moderated course grade.
3. Two separate deadline changes, what each official page actually said, which students may have seen stale information, and difference between a system defect and the instructor's intended challenge.
4. Real source of each claim (video, first-party game code and logs, secondary analysis, private chat, external peer-reviewed source, personal testimony, synthetic illustration). No fabricated numbers or false causal arrows.
5. Privacy of student data, complaint identities, live scoring, conversation links, screenshots, legal rights of media, and whether AI transcripts contain accidentally pasted emails.
6. Both comics at native aspect ratios, their distinct alt text and full-size treatment.
7. Working video playback, captions, deep-linked seek/history, mobile readability, keyboard/reduced-motion and chart alternatives. If the audio/webm MIME issue blocks playback, disclose/solve it in the future page build without altering this prompt-only task's source media.

After the future build, a catalog row may describe 30 Nov 2026, TDS Course Ideation — Open Design Meeting, Sep 2026 cohort, Remote; possible title **“The Agent Quit. The Student Made the Top 10%.”** Link to eventual page **https://talks.s-anand.net/2026-11-30-tds-ideation/**, recording, audio, transcript and both comics.
```

<!-- claude --model opus --effort medium --resume 899a902a-a1da-40ad-89ad-5b82b7d818f9 -->

## Metaprompt, 01 Dec 2026

<!-- https://chatgpt.com/c/6ad6b3d4-12a0-83ec-97b2-e792263fffb5 -->

Similarly, on @LocalMCP2 create JUST PROMPTS (and story context, links, sources, etc.) a new talk for the TDS course ideation session we had recently in ~/code/talks/2026-11-30-tds-ideation.
Keep this similar to the past talks we've had on TDS course ideation on Mondays.

The video https://media-s-anand.net/2026-11-30-tds-course-ideation.webm is also available locally at ~/r2/media/
The .opus file has been uploaded to GitHub releases.
comic-page.avif is available and was sourced from https://chatgpt.com/c/6b0e0ddd-fd30-83ec-9e34-f51f6af85939
comic-strip.avif is a single-panel comic sourced from https://chatgpt.com/c/6b0e0d4d-0a4c-83ec-8caa-3a99aecc87a1
Relevant analysis: `~/Documents/chatgpt/TDS 2026 09 ROE*.md`

~/code/{exam,tds-network-games,tools-in-data-science} have additional context.
Feel free to explore other repos, past ChatGPT chats at ~/Documents/{chatgpt,claude}/, student discussions at ~/Documents/data/whatsapp/ and ~/Documents/data/anand@study.iitm.ac.in, and any other sources.
Research online, fact-check, etc. like with previous stories.

Include the prompt, context, links, sources, etc. for Claude, nudging it to design similar to the previous talks.

prompts.md already exists. Insert the new prompt inside the same file, under the "Build Prompt" section.

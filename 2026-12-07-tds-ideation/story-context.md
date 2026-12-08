# Story context — TDS Course Ideation, Monday 7 December 2026

Prepared 8 December 2026. The 61-minute meeting follows the unusually difficult ROE postmortem of 30 November. It is the ninth Monday open-design episode: instead of rearguing grades, the group asks what can be learned from tools, predictions, evaluations, and negotiations that students are creating themselves. Read transcript.md AND chat.md; both are primary sources. Transcript is ASR plus editorial annotations, not a verbatim court record. Check the actual video before quoting.

## The series has changed direction

- 12 Oct, The Exam Is a Hypothesis: what is an exam when agents can solve the questions?
- 19 Oct, The Exam Has to Pass Its Own Exam: verify the verifier.
- 2 Nov, Should a Student Even Read the Exam?: orchestration and judgment.
- 9 Nov, Who Watches the Deadline Watchers?: information and live windows.
- 16 Nov, The Score Can’t See Who Built the Solver: makers, users and evaluators.
- 23 Nov, The Rat Race Has a Team Door: a shared maze to test coordination, with a questionable measurement of readiness.
- 30 Nov, The Agent Quit. The Student Made the Top 10%.: performance, learning and fair opportunity are different.
- **7 Dec: the students build a measurement instrument, and it doesn't measure the thing they think it measures.** They also build their own TA, discover that making things is increasingly easy but judging them is hard, and begin a game where the difficult task is persuading another human to take zero marks.

This episode offers a move beyond the maze: **when producing software becomes cheap, the scarce skill moves to choosing what to measure, noticing who is missing, judging results and deciding what people should do together**. Not "AI cannot do judgment" forever; the frontier keeps moving. Don't use the prior week's conflict as a forced morality tale; this conversation is constructive and forward-looking.

## Strongest opening: a counter that counted only volunteers

Working title: **They Built a Counter. It Counted the Wrong People.**

Other candidates:
- **606 Students, 1,373 Guesses, Not One Right Answer** — precise and instantly intriguing.
- **The Crowd Couldn't Count Itself** — short, but unfair if it implies the student tracker was incompetent.
- **The Hard Part Wasn't Building the App** — connects to Hritik's agent and evaluation.
- **Would You Take Zero Marks?** — great alternative if the supplied comic emphasizes the closing negotiation.
- **The Exam Is a Mirror** — Anand's ~56:36 metaphor and the experiment cycle; more abstract.

Begin with the actual first Project 2 question: "How many students with @ds.study.iitm.ac.in emails will answer this question by the end of Sunday, 6 December 2026 (India time)?" One mark; initial guess plus up to three changes per IST calendar day. Students may coordinate; this isn't a cheating story.

A student-built web tracker circulated in the group. On 6 Dec at approximately 3:30 PM IST, someone reported **214** tracker sign-ins. At that instant **451** eligible students had already submitted to the official bot. The students had built a clever **voluntary sample** rather than a census. The creator explicitly said it was an estimate and suggested adjustment; give credit. Don't claim the app was broken or that 214 was all users of the app; that's a report of its displayed counter. We have not audited its backend or established which forecasts it influenced. The exact reported moment matches WhatsApp timestamp ~09:59 UTC and the first-party ledger count at 15:30:45 IST; quote the message only with privacy-safe paraphrase.

The surprise: **606** eligible students eventually answered, with **1,373** valid guess events. Not one of those guesses, first or revised, was 606. **346** of the 606 final guesses were already below the number who had submitted when that final guess was entered. Those forecasts were impossible given information the students generally did NOT have from the authoritative system. Don't call the students irrational: they could not see the official count during round one. They were learning how to infer an unseen population. The actual count is a moving quantity affected by the forecast game itself.

Anand says on the call his own guess was 250; Hritik says 400. Put the teacher inside the same experiment. Anand's initial claim is self-report; non-DS-domain accounts aren't included in the 606. A better title than generic wisdom-of-crowds content connects this to software abundance: **the tracker was a success as software, a partial sample as data.**

The interactive public analysis already exists: https://files.s-anand.net/pages/tds-2026-09-p2-participation-forecast/ . Do not simply clone its full narrative or interactions. Use a small explanatory excerpt, link to the full analysis, make the talk story about the broader skill of deciding when to trust an output.

## Four beats (choose the strongest actual arc, not chronological minutes)

### 1. A teaching assistant in a phone (00:39–20:40)

Hritik is asked to describe **TDS Mitra**. He says agentic search worked better for his earlier RAG benchmark (his report, not a published benchmark score). He had Claude Code find an open-source Discourse MCP; he runs the connector in Termux on his Android phone, links it to ChatGPT via a tunnel, and has a dot check Discourse every half hour. The phone is the **connector host**, not evidence the LLM inference runs on the phone. He could generate an API key as a TA; he wasn't sure students have equivalent privileges.

What interests Anand is not the setup alone: Hritik spent roughly two days manually checking replies, discussing when to answer, when to stay silent, when to use humor, what to do when no human has responded after a few hours. He says the agent now refrains from spamming student-driven threads and acknowledges unanswered issues. The system has accumulated **tacit workflow context through feedback**, not necessarily retrained model weights or proven a durable learned skill. Carlton is impressed but insists that automated answers be clearly labeled; marks and consequential issues need a human instructor.

At 08:10 Mayank describes a harmless hidden HTML instruction to make the bot say it is Batman; Hritik's bot recognized the attempted injection. This is a great visual joke, but **one rejected attempt is not a security audit**. No cookie extraction, token replication, secret headers, or live attack instructions. The conversation later mentions Simon Willison's recent podcast about prompt injection possibly becoming more tractable; keep that a named opinion, not "prompt injection solved."

At 16:01–18:08 Anand shows an open-source browser/chat export workflow to retain Markdown conversations locally across models. Link https://github.com/sanand0/anand-chrome-tools . The connection between these scenes: the durable asset may be accumulated corrections, context and evidence rather than one model subscription. Context is portable only if structured, secured, authorized and interpretable. No private chat contents or credentials in the public page.

### 2. A crowd that cannot see itself (20:40–35:59)

Transition: the agent must know which posts require a reply; the students must know who has answered a question. Both are problems of observing an incomplete world.

Replay the forecast chronologically; do not invent intermediate snapshots when public data.json already contains an hourly replay. The two humps reflect low and high beliefs; at about 250 participants the most popular early guess was already too low, according to the meeting discussion. The late Sunday surge pushed the count to 606. In the video Anand asks why 23 students picked precisely **374**, not 370 or 380. Chat suggests Acegrade experts picked that number; Sushmita mentions a poll, and the group discusses WhatsApp, copied predictions and model preferences. These are hypotheses, not proof of collusion, AI use or origin. Collaboration is explicitly encouraged.

The distinction matters:
- 374: **23 ever** guessed, **12 final**.
- 251: **15 ever**, **6 final**.
- 637: **6 ever**, **3 final**.
- 484: **5 ever**, **4 final**.
- 600: **14 final**, nearest error 6 (no 606 ever).
- Median final guess **401**, mean ~480, **450/606** underestimated.
- **370** revised at least once; **258** improved, **104** worsened, **8** tied (distance to final 606). Revisers' median error reportedly 316→206. Revisions are not uniformly beneficial and this is not an experimental causal effect of updating.
- 216 new eligible participants on Sunday; 94 final guesses in last hour, only 22 of those were new entrants. Last accepted guess 3.796 s before deadline (ledger).
- 346 impossible final guesses — biggest reveal. Exact inequality is final guess < distinct eligible students with their first valid guess at or before final submission time. Tie and millisecond convention in the analyzer; no individual examples with identifiable exact timestamps.

Hritik shares a benchmark that models often pick 637 when asked to pick a random integer; see public dataset link in links.md. That does not establish how any student's 637 arose, and guessing future participation is a different task from picking a random number. A literature reference on correlated judgments: Lorenz et al. (2011), social influence in simple estimation tasks can undermine crowd wisdom. It does not establish that peer discussion or this tracker caused the TDS error.

The grade uses **half-life 100**, endpoint-normalized: closest actual error receives 1; furthest error 0. 14 closest get full marks. Mean ~0.312, median ~0.250 from settlement report. This is a design choice to motivate another iteration, not evidence of a fair optimal grading curve. Don't show unrounded 100-error = exact 0.5 unless describing *additional error relative to closest* and noting endpoint normalization.

**The next experiment** is especially compelling: after sharing feedback, a second forecast closes on Sunday 13 Dec EOD IST, with authoritative count revealed at Saturday 12 Dec EOD IST. Early prediction frozen (up to 0.25 marks) and final guess (up to 0.75); same three changes/day. That tests updating after reliable information and repeated exposure, although both interventions change at once, not a clean randomized treatment. Source TELEGRAM.md and participation-2.ts; as of 8 Dec checkpoint is future. Do not make up improved scores, counts, grade formula for round two or advice revealing future answers.

### 3. Making is easy; looking is the bottleneck (36:13–52:22)

The instructor reviews ROE Celebrity Selfie submissions, reporting a spectrum of efforts from sitting in front of a camera, acting, displaying an actor photo, generated stills and much more convincing synthetic video. The room reacts to a visually striking clip, including its shadow. Avoid identifying the student or reproducing private recordings, face images, voices or recognizable likenesses; the private staff review is not authorization for a public story. Describe the capability using abstract original illustrations.

At ~40:10 Sushmita says her son asked why she was singing during an exam. This delightful human scene contrasts with the prior maze. Instructors ask how to evaluate creative output, not merely create it. At the meeting Anand reports roughly **315 comparisons**, nearly 300 by himself, and a target around **4,000**. These are a time-stamped report, not final counts. Technical source: private Celebrity Selfie Film Festival, and Funny Singing peer review in GA6. Different populations and grading scopes. Do not publish private review links.

At 41:48 Anand asks: **"how do we make it robustly evaluatable by a crowd?"** A/B/equal choices are simple, optional explanations rather than mandatory. He reports reasons slowed participation and lowered response quality, but hasn't shown a controlled comparison. Distinguish his impression from measured effect. A five-second video feels easier to compare than 20 seconds of audio (his experience). Pairwise comparisons reduce effort; they don't automatically eliminate favoritism, familiarity or disconnected comparison graphs.

At ~43:59 a powerful related idea: **a visual explainer that makes sense instantly at a glance**. What if the student's agent writes or changes code they cannot fully understand? Give them an instantly inspectable artifact, not another wall of text. Connect to picture stories and time-use charts, prior examples in public pages. Distinguish comprehension from attractiveness; a beautiful explainer can be wrong. The desire is to design outputs whose quality a busy human can verify.

The technical follow-on (GA6 opens 8 Dec, after the 7 Dec meeting) uses rolling pairs: retain one clip for the next comparison to reduce repeat listening, prioritize coverage by distinct reviewers. Simulations in GA6-REVIEW.md predict 24.0→18.8 seconds per comparison under a replay assumption but poorer coverage at 350 reviewers and lower rank correlation in some settings; live behavior has not yet been measured. A nice supporting example of human attention as a scarce resource. Use only if it strengthens this talk; not necessary to report all technical details.

At 45–52 minutes the group discusses convincing AI music, AI animation, live voice impersonation, and Omarchy 4.6 supporting local models. They are examples of capabilities becoming cheap and harder to verify, not claims that no human can distinguish AI media. No impersonation tutorial or copyrighted music playback; do not embed media from copyrighted songs. Omarchy official release 2 Dec 2026 supports local models and skills on local/network machines; it does not mean inference is free or runs on all laptops. This is a brief bridge, not the centerpiece.

### 4. Now negotiate with two humans (52:55–60:36)

Project 2 asks students to register a group of three in Telegram. Split the Marks gives the trio **1.5 marks total**: exactly one person takes 1, one 0.5, one 0, each personally declares and supplies a reason (up to 200 characters). One group participant asks whether they can form teams with people outside TDS, offer them zero and thereby get one mark for themselves. Carlton asks what the objective was in forming the group. Anand observes **different rules create different kinds of learning**: if outsiders allowed, recruitment; if not, negotiation, generosity, persuasion, barter. Adwitiya warns it is counterproductive if the desired skill is working with people you find yourself with, not only those you choose. This is an **unresolved design question at the meeting**, not permission to recruit outsiders. Check actual course policy separately before advising students. The code in TELEGRAM.md requires three distinct linked students and verified group registration; do not treat meeting speculation as changing deployed rules.

A student previously proposed distributing marks according to poor results in the prior prediction game: **insurance across tasks**, a student-invented idea (private source, anonymize; proposal not implemented). Equally possible: random allocation, pressure to accept zero, strategic exit, collusion or reasons generated by agents. The simple rule does not by itself prove negotiation skill. The user is investigating the reasons and collaboration as a research opportunity, not aiming to defeat solvers. The grade follows each student's latest valid answer in the same trio at the deadline; there is **no early lock** in production, unlike earlier draft. The 8 Dec end-of-day group registration checkpoint and 12 Dec end-of-day split deadline are different.

At ~56:36 Anand calls the course's feedback loop a **mirror**: show people how they solved a question and invite them to learn from it. The strongest conclusion joins the three stories: Hritik improves his agent by observing replies, students improve forecasts by seeing the actual count, and instructors improve assessments by studying the choices and consequences. Use outputs as evidence, not conclusions.

The final question, from Adwitiya, is about the end-term. Carlton describes last term's shift from rote recall to problem-solving, critical thinking and anomaly spotting **without agents**; some basics still matter. He acknowledges infrastructure/length issues. Anand says Prasanna normally handles end-term and he is not setting it. Do not state final ET rules or leaked questions, or imply AI allowed at every assessment. This complements agent-heavy P2 with a distinct human reasoning test.

## Chapter time map (local video clock, transcript approximations)

| Time | Scene / anchor |
|---|---|
| 00:39–04:37 | Hritik explains Mitra: agentic search, Claude discovers connector, phone host and half-hourly checks |
| 04:43–08:29 | Connector discussion, humor and harmless prompt injection anecdote |
| 08:29–11:19 | Simon Willison, potential hidden-information questions, no firm commitment |
| 11:20–15:59 | Live Hritik demo: manual feedback, context, silence and boundaries |
| 16:01–20:40 | Markdown export, portable context, TA work and Carlton's human accountability caveat |
| 20:40–24:59 | Forecast data and teacher's guess; actual count crosses beliefs |
| 24:59–31:23 | Odd number 374 and possible Acegrade influence, discussion not settled |
| 32:02–35:59 | Half-life score, shared data, 637 LLM benchmark, scheduler discussion |
| 36:13–39:45 | Private selfie examples, increasingly sophisticated generated media |
| 39:54–43:59 | Student singing anecdote; 315 comparisons, evaluation effort |
| 43:59–45:19 | Explain a program at a glance; possible future question |
| 45:24–49:43 | Music, animation, voice cloning; verification concern |
| 50:06–52:22 | Omarchy and local models |
| 52:55–56:36 | Outside-TDS team members? recruitment versus negotiation |
| 56:36–57:37 | Course as mirror; future group games |
| 57:37–60:36 | End-term: critical reasoning without agents; Carlton closes |

Chat.md is a separate export, with some chat timestamps offset from speech. Do not use a chat timestamp for a spoken quote. A stray editorial note before ~49:59 ("At 07:11 Adwitiya asks tips…") is not spoken dialogue. Carlton DOES participate despite Anand saying he may not be able to join at the opening. JK is absent from the recorded dialogue. Sushmita/Susmita and Preethi/Preeti may be ASR variants.

## Two or three visual ideas, not a dashboard

1. **The counter with missing people.** Show 214 visible and 237 unseen, total 451, in a field of anonymous dots. Let reader estimate final participation before reveal 606; show the 214 is one observed sample, not a census. The later 606 isn't the count at 3:30. Use the already published binned hourly replay if needed. Mark any model of coverage explicitly illustrative. Link out to existing full analysis.
2. **Your forecast is already impossible.** One small crossing chart showing actual count rising through the standing predictions; avoid reproducing a second full forecasting story. At a chosen aggregate time reveal a lower bound; ask reader to update. A graphic of 258/104/8 illustrates changing your mind is not the same as improving.
3. **The phone TA decides not to answer.** A safe fictional forum with three posts: student discussion, clear FAQ, consequential marks issue. Ask which should get an agent reply or human handoff. No fake TDS Mitra evaluation metrics. The key insight is that not acting can be good judgment. Architecture sketch phone connector ↔ assistant ↔ forum; no sensitive operational details.
4. **A comparison that takes one look.** Use fictional generated shapes, short visual explanations or text jokes to demonstrate A/B/equal and a rolling comparison. Don't play real student audio or video. Teach that more votes help only with independent, diverse coverage and relevant judging criteria.
5. **Three people, 1.5 marks.** A toy trio with adjustable marks and reasons, showing when valid and how one changed declaration invalidates the split. Fictional examples, not a way to game the live question. Contrast recruitment, bargaining, fair process and pressure. Let reader see the mechanism without suggesting deception/coercion.
6. Inspect supplied comic-page.avif (portrait 1055×1491). Use as narrative beat, perhaps an opening or ending; don't invent its contents from the filename. Alt text and full-size view, no regeneration.

Editorial test: does the reader remember the difference between building a tool, seeing its coverage, and making a good decision? Can they say why Hritik's feedback loop matters, why 346 predictions were impossible *in hindsight*, why evaluation attention matters, and why the team question is still a choice? Keep the human detail; avoid broad "AI is changing education" slogans.


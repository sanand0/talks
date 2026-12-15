# Prompts

## Build Prompt, 15 Dec 2026

<!--
cd ~/code/talks/
claude --model opus --effort medium
-->

<!-- Original metaprompt/source: https://chatgpt.com/c/6ad6b3d4-12a0-83ec-97b2-e792263fffb5 -->

<!-- Full-color comic-page.avif provenance: https://gemini.google.com/u/1/app/eadcdf996de7d3d7 -->

```markdown
# Build brief — TDS Course Ideation, Monday 14 December 2026

Build a memorable, evidence-led interactive talk story for the tenth Monday TDS open course-design meeting, in 2026-12-14-tds-ideation/index.html. The prior week's story ended with a crowd that could not count itself. This week the crowd estimates its final size to within half a person, **91% of returning forecasters improve, and a one-line forecast still beats most individuals**. The live audience underestimates that improvement. The course team then debates how to make practice produce learning, not just marks. The final 20 minutes show the tradeoff of always-on agents and sharing workflow traces: powerful automation, uncertainty about whether it works, and security.

**This is a prompt for the later Claude build. The present task is JUST PROMPTS and supporting research.** In the subsequent build, write only the talk's page and necessary derived assets within this directory; leave original transcript, comic, audio/video, course data, form, previous stories, course/game code and grading untouched. No commit, push, deployment or catalog edit without separate instruction.

## Read first

- **transcript.md** (469 lines, including the appended meeting chat). Full recording is 79m36s. Read beyond Anand's departure around 60m; the last quarter is important. The video ends during a student's security discussion, not a tidy formal closing. Check original video/captions for exact words and speaker times.
- **story-context.md** — editorial thesis, scene-level arc, exact timestamp anchors and candidate interactions. **research-notes.md** — independently rederived round-one/round-two Telegram numbers, all 13 liveform question distributions, historical quiz answers, GA2 hypothetical insurance analysis, data definitions, caveats and outside research. **links.md** — verified media/provenance and source locators. The notes are working research, not content to dump into the page.
- Actual prior completed talks, especially ../2026-12-07-tds-ideation/{index.html,prompts.md,story-context.md,research-notes.md,links.md} (“They Built a Counter. It Couldn’t See Who Was Missing.”), ../2026-11-30-tds-ideation/, ../2026-11-23-tds-ideation/, ../2026-11-16-tds-ideation/ and ../2026-11-09-tds-ideation/. Read their actual HTML. Borrow their persistent media, Story/Video mode, chapter/quote seeking, deep links, and accessible long-form storytelling, not a uniform visual theme.
- **~/code/liveform-data/tds-ideation-2026-12-14/{form.yaml,responses.tsv}**: original live poll and stored responses, private. See aggregate table in research-notes.md. Recompute read-only if necessary. Don't expose raw TSV or identities, IPs, user agents, tokens, Google IDs, exact individual answer sequences, or collect new reader data. The form was ungraded; 115 records from 11 distinct verified accounts, 8–10 answers per question; some submitted later than live discussion. Not a representative teacher or student sample.
- **~/Documents/chatgpt/TDS Course Ideation as a Lab.md**, especially ~1246–1292 and ~1358–1385 (quiz creation and answers); **TDS 2026 09 P2 Participation Guess Analysis.md** ~1305–1462 (same-student comparisons, stage attribution, baseline), ~2045 (publication), ~2093–2522 (separate proposed round-two data story), ~2572 onward (meeting takeaways); **TDS Measure Learning Transfer.md** ~107–139, and **TDS 2026 09 Food Court Price Wars.md**. See notes for differences in verification levels. Relevant source-only context in TDS Telegram always on agent.md, TDS Telegram Alternatives for Students.md, TDS 2026 09 Why Each Assessment for JK Class Committee.md. The actual course checkout is ~/code/tools-in-data-science-public (not ~/code/tools-in-data-science).
- First-party forecast ledger **~/code/tds-network-games/.private/telegram/p2-final/{events.jsonl,students.jsonl}**, as defined in research-notes.md. Read-only. Do not run settle/deploy or disclose private histories or answer keys. Telegram docs and src/telegram/games/{participation.ts,participation-2.ts,night-agents.ts} explain actual mechanics. Current P2 course page is a draft, not complete live policy. No active/future night-challenge times, hidden configuration, assessment answers or student data.
- Public round-one story https://files.s-anand.net/pages/tds-2026-09-p2-participation-forecast/ ; local ~/r2/files/pages/tds-2026-09-p2-participation-forecast/. A separate, more extensive round-two story was requested in the archived analysis; do not clone it or assume it is published. Use this talk to tell the broader story about baseline, reflection, human feedback and agent setup. Read relevant code/design/data-story/interactive-storytelling/interactions/verification skills before building.

## Story thesis and opening

**Candidate headline: “The Class Got the Answer Right. Most Students Still Lost to the Baseline.”** Alternatives: “91% Improved. A One-Line Forecast Beat Most of Them.” or “649 Students. Their Average Guess Was 649.4.” Inspect the actual comic before deciding; don't force a headline at odds with its imagery.

Begin with the quiz asked on the call: **What percentage of students who played both guessing games forecast more accurately the second time?** Give the reader a chance to guess: 0–24%, 25–49%, 50–74%, 75–100%. The actual meeting form: 5 of 9 chose 50–74%; 2 chose 25–49%; 2 chose 75–100%. Only 2 of 9 were in the right bracket. Do not describe this as the entire faculty getting it wrong. This is a small voluntary mixed attendee sample, a delightful moment where the course itself surprises its designers.

The reveal is **490 of 537 = 91.25%**. Last Monday the median guess was 401 against 606 actual. This Monday the final median is 650 against 649 actual; mean is **649.3559**, rounded 649.4. No final guess was exactly 649. The collective mean is remarkably close, but is an ex-post statistic, not something every student could have known while submitting. At the same time, the previous answer 606 is a feasible naive forecast, with error 43. **378 of 649 students** (58.2%) made a worse forecast than this. Same-student mean absolute error fell from 233.23 to 60.46; using 606 would have produced 43. This is not an argument against practice; it is an argument for distinguishing improved results, better inputs, skill and reflection. The two rounds weren't a randomized experiment.

A three-part contrast — actual crowd aggregate, individual forecasts, simple historical baseline — is the intellectual anchor. It is also a story of instructors learning from their students.

## Suggested narrative, not a meeting-minutes page

### 1. The learner becomes the teacher (00:45–09:18)

Follow up last week's TDS Mitra. Hritik demonstrates replies he says were produced without per-case guidance. Anand borrowed his approach and built Co-Mitra: on a student-reported Telegram relink problem, an agent investigated, reportedly corrected an OAuth branding/expiry issue, created a privacy page, dealt with verification/deployment, and posted a reply. This is Anand's account, not an independently audited infrastructure trace; no student name, login, project, cookie, secret, privileged configuration or detailed deployment instructions. His first end-to-end infrastructure automation without human verification is an interesting risk, not a recommended production practice. The strong narrative point is **the teacher is copying the pupil** and choosing to learn from the outcome.

Use this as a short scene, not a repeat of 7 Dec's phone-based agent architecture. Then cut to Anand asking the room to guess how well it knows its own class.

### 2. Guessing the guesses (09:18–27:43)

Use 2–3 factual questions from the actual live form, not all thirteen as a long quiz. The archived poll counts support a reader-facing reveal:

- Game 2 had 649 participants versus 606: 9 of 10 got which game was bigger.
- 490/537 returning students improved: only 2/9 got the correct bracket.
- 152/280 post-checkpoint changers improved: 3/10 chose 50–74%, another 3/10 chose 75–100%, 2 each lower bracket.
- Prior task recovery: local LLM server 63.8% versus terminal recording 22.1% per prior matched GA analysis; 3/9 picked local LLM, 4/9 terminal, 2/9 same. Validate exact task definitions and denominators before making this a headline. Different skill/difficulty/agent context, not causal evidence that students learned three times more.
- Prior Food Court room means: TDS morning 95.57, evening 94.13, first professionals workshop 88.06, per archived answer key. 3/9 chose morning, 5/9 evening, 1/9 professionals. Not evidence that students in general outperform industry; different workshop rooms and self-selected participants. Anand also said he clicked one answer accidentally; retain or explicitly disclose exclusion, never silently curate.

Independently reproduced event-ledger numbers:

| Metric                |  Round 1 |  Round 2 |
| --------------------- | -------: | -------: |
| eligible participants |      606 |      649 |
| accepted guess events |    1,373 |    1,353 |
| mean final guess      | 479.5561 | 649.3559 |
| median final guess    |      401 |      650 |

For 537 matched returners, median individual absolute error 206→49; MAE 233.229→60.456. Do not equate near-perfect mean of a crowd with near-perfect individual forecasts. Among **all 649** round-two participants 242 beat the 606 forecast, 29 tied and 378 were worse. Keep denominators distinct.

The most revealing additional analysis: **447** returning students who had also answered before the official count reveal. Their mean absolute error over time:

- Game 1 final 232.0157
- Game 2 first 76.0716
- last pre-checkpoint 70.5101
- Game 2 final 60.2349

So **90.8%** of the observed reduction was already present in Game 2's first guesses, **3.2%** in subsequent pre-checkpoint revisions, **6.0%** after the checkpoint. This is a decomposition of **when**, not **why**. Students had the previous result, feedback, public analysis, peers and tools; target and design changed. Don't say 90.8% was caused by seeing last week's answer. A forecast of 606 in Round 2 has error 43 and gives ~110% of the observed mean-error reduction for the 537; this is a benchmark, not a causal attribution.

At the checkpoint the official count **534** was revealed, with 24h remaining; final count 649 means 115 more students joined. Out of the 280 early participants whose final guess differed from last pre-checkpoint guess, **152 improved, 128 worsened**. Preethi [27:01] specifically asks about unchanged guesses; Anand confirms those are excluded. Don't compare this denominator to 537 or 649 or call all 534 early players changers. One piece of information doesn't tell the future arrival rate. The conclusion is “measure whether updating helps, and keep a baseline,” not “new information is harmful.”

Anand expresses amazement at collective intelligence and recommends consulting the crowd. Present both the powerful example and the guardrail: ex-post aggregate is not an available real-time forecast; common inputs can correlate errors; this isn't evidence a crowd beats a separately evaluated model. Outside research on social influence and naive baselines in links.md makes this distinction useful.

### 3. A mark tells you what happened; a trace tells you how (27:48–48:27)

JK asks what students gain from repeated practice and why they may not perceive learning. He proposes recording what they tried versus what happened. Connect explicitly to 30 Nov's score-versus-learning discussion. Anand's live demo offers a compelling specific example: on a train he answers easy binary decisions about what he wants; an agent stores them and a daily prompt turns them into actions. He picks teaching students how to **influence an outcome**, not merely predict it, as one possible next game. No claims it already exists. Public prompt link https://www.s-anand.net/blog/prompts/pending-actions/ .

Carlton describes analyzing exported chats to see which capabilities he used and what subscription/workflow changes made sense. Hritik says students want to see actual faculty setups. JK responds: compare **your** setup with another, adapt rather than copy blindly; there is no single correct setup. Carlton suggests showing how a task was solved as an assessment requirement. Anand shows a context system with passive conversation/transcript capture, local searchable index, tool access and high-value human decisions. Do not reproduce private screen shares, message counts, contacts, personal transcripts or data. Explain a small safe fictional example: observe → record choices/outcomes → retrieve relevant evidence → decide → run again. The durable asset is relevant evidence and recorded decisions, not indiscriminate surveillance. This is a direct answer to "What did I learn?" while agents perform more work.

### 4. The classroom tests its next test (48:53–79:36)

The live form's later questions test hypothetical assessment mechanisms. Include real aggregate responses in an accessible, small visual or note; do not present them as official decisions or graded experiments.

**Insurance**: historical GA2 target reported as 809 distinct saved-result students (prior answer-key analysis; not independently re-counted in this pass). Nine guesses, median 700, mean 704.22, range 459–968, closest error 9. One no insurance, four choose ±25 with 0.75 payout, four ±100 with 0.5 payout, nobody ±5 with 0.9 payout. Matching the nine guesses and contracts privately: **only 2/9 earn hypothetical marks, both 0.75**, aggregate 1.5/9. Don't show individual histories or assume answer blindness or infer risk attitude from nine people. This is a historical, no-stakes exercise. The insurance cost reduces payout when within tolerance, zero otherwise; no real grades, financial product or negative marks.

**Mystery-task choice**: 6/9 pick fixing a broken web app, 1 predicting human preference, 2 keep credits, 0 hidden fact. Anand prefers web apps; JK prefers preference prediction. The point is different people/agent setups have different competence, so the best decision differs. With gross payouts and price paid, break-even probabilities 2/5=40%, 4/10=40%, 6/16=37.5%. Actual probabilities and outcomes unknown. Bid and courtroom choices have no correct answer; all raw aggregate counts in research-notes.md. **6 of 8 prefer both student and LLM judges; 5 of 8 want human review if a model flags suspected mark trading**, rather than automatic penalty. A model's flag is not proof of collusion. Some later responses postdate the live recording; label snapshot honestly.

The hinge is [52:51–54:20]. Anand explains why he often doesn't tell students the learning objective upfront. JK invokes **productive failure** (Manu Kapur): solve first, get explanation/feedback, then solve a related problem. They agree to explore asking students what they did and what they'd change, then testing that hypothesis on a later attempt. The disagreement matters: the goal is not failure, it is feedback-driven transfer. Cite Sinha & Kapur 2021 and Kapur 2014 accurately; those studies aren't causal evidence for TDS. Avoid depicting the idea as already implemented.

**Do not stop when Anand leaves.** Hritik proposes a shared library of approaches; Carlton asks for prototype. Karthik reports running a bot all night, with silence that could mean nothing happened or his agent failed. Adwitiya describes an event-triggered agent he commissioned and tested in less than 20 minutes, but admits he doesn't completely understand it. JK asks him to inspect its creation trace. At ~74:45 Karthik says browser debugging might let an agent see Gmail and other tabs when it only needs Telegram. This is a striking real test of the “capture everything” story: a useful trace must also be safe. Explain isolation, consent, scoped permissions, review, separate browser context and safe logs without instructions to evade platform rate limits, access accounts, extract cookies, or expose live challenge windows. No proof of platform surveillance from the ads anecdotes. Do not turn the student's concern into dismissive “everyone already has your data.” The recording ends mid-conversation; the editorial ending can be concise without claiming it was a spoken quote.

Possible closing line: **A mark tells you what happened. A trace tells you how. A new attempt tests whether you've learned.**

## Interactive design

Choose two or three of these, not five unrelated dashboards:

- **Take the teachers' quiz**: reader chooses a range before seeing the real form aggregate and 490/537. Use counts, n, "recorded responses" labels. User choice stays in browser only. Don't turn this into a public exam or send data.
- **The baseline reveal**: round-one vs round-two individual MAE, then 606 naive forecast; or distribution of 242/29/378. Second reveal matched 447 stage chart. Clearly label cohort, target, error, and the fact that aggregate 649.4 is retrospective. Keep units students, not marks.
- **534 and counting**: reader estimates the final count with only known Saturday total, then sees 649 and the 152/128 comparison. Distinguish what was knowable when. Avoid a simulation with fake observed participation counts.
- **Buy error tolerance**: use fictional marks from the exact historical form, reveal 809 (verify archive if central), calculate hypothetical payout and show 2/9. No real wagering or data collection.
- **The learning loop**: simple invented workflow with attempt, baseline, observed failure, reflection, second attempt, scoped logs. Draw the choice between copying setup and understanding why it works. Do not use actual private log snippets or show secrets.

A strong page can start with a quiz, reveal the baseline reversal, then turn into the feedback/agent story. Don't make the page another report of every analysis. Provide a compact optional "What the room chose" section for later poll findings; retain all thirteen distributions in the supporting notes. Reader should finish with one memorable idea: **practice alone is not the measure; compare, explain and test again.**

## Actual media and series behavior

Use the exact verified recording URL **https://media.s-anand.net/2026-12-14-tds-course-ideation.webm**, not the nonresolving hyphenated domain in the metaprompt. Local file ~/r2/media/2026-12-14-tds-course-ideation.webm, duration 4776s, 1280×720 AV1/Opus/embedded WebVTT. Remote HEAD 200 returns audio/webm MIME; actual playback/seek still needs browser testing. Audio download **https://github.com/sanand0/talks/releases/download/talks/2026-12-14-tds-course-ideation.opus**, checked 200. Local audio includes "-course-".
Original **comic-page.avif** is 1530×2720 portrait. Provenance https://gemini.google.com/u/1/app/eadcdf996de7d3d7 (private authoring link, not assumed public). Visually inspect before selecting placement/alt; readable native ratio and full-size view. Do not regenerate.
Future page: https://talks.s-anand.net/2026-12-14-tds-ideation/ .

As in previous Monday pages:

- A single persistent player, Story/Video views without remount or lost position, chapter navigation, in-text timestamp seek buttons and deep-link/history state. Extract actual captions.vtt from embedded stream if needed in the later build; no fake timecodes.
- Keyboard accessible player/transcript, mobile layout, contrast, readable charts, reduced motion, visible focus, no autoplay. Full transcript/search and sources; remove accidental private details only in derived public presentation, not originals.
- Use actual story text and visual hierarchy, not dashboard cards of equal importance. Cite public sources at claims. Privacy-safe aggregates inline, no raw data exports.
- The existing series has a published earlier 7 Dec story; link back to it and the first forecast analysis. This should be a new chapter with its own visual grammar.

## Verification checklist

1. Recheck video and transcript including embedded chat and post-60m section; match precise speakers and times. Do not repeat an unsupported infrastructure explanation or movie/ads anecdote as established fact.
2. Independently reproduce counts with exact domain and cutoff, event-ID ordering, checkpoint 534, 537/447/280 denominators and both error targets. Distinguish final aggregate and historical baseline. Recalculate shares and percentages. No inference of causal learning from round comparison.
3. Parse form YAML+TSV read-only: 115, 11, n by question, original choices and 2/9 accuracy-bracket answer. Check historical answers against archived studies; if featuring GA2, Food Court or transfer as central, independently validate their source datasets, otherwise label prior-analysis values. Do not imply all votes came from teachers or occurred on screen. No exact guess histories or respondent metadata. Preserve original form.
4. Court/auction preferences not official policy or evidence of implementation. Productive failure means feedback and subsequent test, not difficulty for difficulty's sake. No upcoming assessment secrets.
5. Inspect public page source for private student data, personal context details, live credentials, unauthorized media or instructions to bypass limits. Keep fictional demonstrations local and safe.
6. Test actual video/caption seeking, history, Story/Video, transcript, mobile and desktop screenshots, comic aspect, keyboard and chart alternatives. Confirm every link.
7. Distinguish observed result, previous research, speech report, proposal, external research and fictional illustration. Let the reader discover the reversal, not a preordained claim that AI makes humans worse.

No publishing or catalog edit in this prompt-only task.
```

---

The actual Co-Mitra chat is in `~/Documents/chatgpt/TDS Telegram Alternatives for Students.md` - feel free to add snippets of my prompts and its responses to the story.

Update README.md, config.json, index.html. Commit (including the prompts.md I edited) and push.

<!-- claude --resume 80e6ecab-ab23-4a96-8c20-2e7d1325d429 -->

## Metaprompt, 15 Dec 2026

<!-- https://chatgpt.com/c/6ad6b3d4-12a0-83ec-97b2-e792263fffb5 -->

Similarly, on @LocalMCP2 create JUST PROMPTS (and story context, links, sources, etc.) a new talk for the TDS course ideation session we had recently in ~/code/talks/2026-12-14-tds-course-ideation.webm
Keep this similar to the past talks we've had on TDS course ideation on Mondays.

The video https://media-s-anand.net/2026-12-14-tds-course-ideation.webm is also available locally at ~/r2/media/
The .opus file has been uploaded to GitHub releases.
comic-page.avif is available and was sourced from https://gemini.google.com/u/1/app/eadcdf996de7d3d7
Relevant analysis: `~/Documents/chatgpt/TDS*.md`
Analyze and incorporate form responses from `~/code/liveform-data/` for this session, if any.

~/code/{exam,tds-network-games,tools-in-data-science} have additional context.
Feel free to explore other repos, past ChatGPT chats at ~/Documents/{chatgpt,claude}/, student discussions at ~/Documents/data/whatsapp/ and ~/Documents/data/anand@study.iitm.ac.in, and any other sources.
Research online, fact-check, etc. like with previous stories.

Include the prompt, context, links, sources, etc. for Claude, nudging it to design similar to the previous talks.

prompts.md already exists. Insert the new prompt inside the same file, under the "Build Prompt" section.

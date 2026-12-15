# Research and verification ledger — 14 December 2026

Prepared 15 Dec on LocalMCP2. Distinguish independently rederived counts, recorded speech, archived prior research, prototype polls, future intentions and external literature. See links.md for paths.

## 1. Primary material and cutoffs

- ./transcript.md, 469 lines including the appended meeting Chat. 79m36s video, 75,940,420 bytes, 1280×720 AV1, Opus, embedded WebVTT. Speaker statements and auto-transcription require clip-level verification before verbatim quotation.
- Original local quiz: ~/code/liveform-data/tds-ideation-2026-12-14/form.yaml and responses.tsv. Snapshot after event, response timestamps 14 Dec 12:09:01.838648 to 13:44:48.529971 UTC (17:39–19:14 IST). The recording does not necessarily cover all response times. Do not call all final snapshot responses "live at the instant of reveal." Form can accept later votes and questions were unhidden sequentially. Preserve original files unchanged. 
- Relevant research: ~/Documents/chatgpt/TDS Course Ideation as a Lab.md (preparation ~1246–1292; final answer key ~1358–1385); TDS 2026 09 P2 Participation Guess Analysis.md (round 2, decomposition ~1305–1462, published results ~2045, proposed standalone story ~2093–2522); TDS Measure Learning Transfer.md (~107–139); TDS 2026 09 Food Court Price Wars.md; TDS Telegram always on agent.md and TDS Telegram Alternatives for Students.md for ongoing assessment context. These are chronological chats, not authority for superseded draft rules.

## 2. Liveform response analysis — independently parsed original TSV

Read form.yaml (13 questions) and parsed responses.tsv with csv.DictReader(tab delimiter). **115 rows, 11 distinct normalized email accounts, 115 verified email rows, no duplicate respondent/question pairs.** The authorized domain/config also permits course team and specific personal accounts: this is a small mixed self-selected attendee sample, not a representative student or faculty survey. Don't infer roles from names/IDs. Per-question denominators differ (8–10). One speaker said they accidentally clicked an answer on the Food Court question; this analysis includes all stored responses, not a silently curated subset. The results are ungraded. Some votes occurred after the live discussion. No raw identities, IPs, user agents, tokens, Google subs or individual answers in a public artifact. The file is a **private** form export.

File fingerprints when counted (SHA256):
- form.yaml: 35f3e9b35642ab06c6f4a4ede0252dadf9beac066fa0b7e096b73ba3469a4bae
- responses.tsv: 47d12a6f8e97cb15c92b689db8fec07f2ebc480de0556f20f7d074c618b6ea74

### All response distributions (counts, not percentages of 11)

| Question ID / prompt | n | Aggregate choices | Historical answer / meaning |
|---|---:|---|---|
| forecast_participation — which guessing game had more students? | 10 | First 1; second 9; same 0 | **Second** 649 vs 606; 9/10 correct |
| forecast_accuracy — % of repeat players closer in Game 2 | 9 | 0–24%: 0; 25–49%: 2; 50–74%: 5; 75–100%: 2 | **75–100%**, 490/537=91.25%; 2/9 correct |
| forecast_revision — % who revised after checkpoint and improved | 10 | 0–24%: 2; 25–49%: 2; 50–74%: 3; 75–100%: 3 | **50–74%**, 152/280=54.29%; 3/10 correct |
| skill_transfer — earlier failed/later passed | 9 | Local LLM server 3; recording terminal 4; same 2 | **Local LLM server**, 63.8 vs 22.1% (prior analysis); 3/9 |
| food_court — highest average room score | 9 | Professionals 1; TDS morning 3; TDS evening 5 | **Morning**, 95.57 vs 94.13 vs 88.06 (prior analysis); 3/9 |
| ga2_forecast — distinct saved-result students in historical GA2 | 9 | median 700, mean 704.22, min 459 max 968, closest error 9; no exact answers | **809** per archived answer key; not raw archive recount |
| ga2_insurance — which one-mark contract? | 9 | none 1; pay .1 ±5: 0; pay .25 ±25: 4; pay .5 ±100: 4 | no universally optimal option; hypothetical outcomes below |
| auction_choice — 10 credits, buy one mystery task | 9 | hidden fact 0; broken web app 6; human preference 1; keep credits 2 | preference, not graded |
| auction_bid — mystery task pays 10 | 9 | bid 0:1, 1:0, 2:1, 3:2, 5:2, 7:1, 9:2 | 8/9 positive bid, median bid 5; no actual auction |
| court_judge — who chooses winner | 8 | debaters agree 0; student panel 1; independent LLM 1; both panel and LLM 6 | preference |
| court_topic — preferred debate | 8 | data conclusion 0; technical tradeoff 1; business uncertainty 3; course policy 4; non-sensitive opinion 0 | preference |
| court_no_show — absent opponent | 8 | immediate AI opponent 1; rematch student 6; wait 1; credit and stop 0 | preference |
| court_verdict — LLM flags trade after student verdict | 8 | both zero 0; independent argument verdict 1; new independent student judge 2; flag human review 5 | preference; not adjudication of real misconduct |

Across the first five multiple-choice questions: **20 correct of 47 responses** (42.55%), but do not turn pooled question-responses into a participant score or compare to chance without handling choice count and nonresponse. Question 1 alone was easy (9/10); questions 2–5 were collectively 11/37. Small n, conditional responding and the accidental click matter. Strongest use is the contrast between 5/9 guessing 50–74% improvement vs the actual 91.25%, not a headline shaming the instructors.

GA2 insurance paired analysis: paired by exact respondent identity privately; nine people supplied both. Evaluate abs(guess−809) <= tolerance, reward = 1, .9, .75, .5 respectively; no negative marks. Actual guess range means 8/9 insured but only **2/9** earn hypothetical credit, both 0.75, total 1.5. No one would earn exact full mark. It is an **illustration** of cost, error and confidence, not settled grades or a causal result about risk attitudes. The 809 answer is archival prior analysis, not independently recounted; validate before definitive public graphic. The 0.1 price reduces winning payoff to .9, not a separate loss on failure beyond 0. User requested guess without looking up, but no proof compliance or identical knowledge. Form insurance was opened much later than GA2 guess; responses not simultaneous.

Auction: with purchase price paid and gross payout on success, break-even subjective success probabilities = 2/5=.4, 4/10=.4, 6/16=.375. Holding credits is the baseline. Conditional choice differs by expertise; true p and actual outcomes unknown. Bid distribution has no true optimal bid absent success probability, competition and utility. The mixed judge/LLM and human review choices are not votes to implement a final policy; guard against automatic punishment based on a model flag.

## 3. Independently rederived first and second forecast results

Source: ~/code/tds-network-games/.private/telegram/p2-final/{events.jsonl,students.jsonl}. Read-only Python standard library calculation, independent of earlier grading scripts and report. Use exact verified domain ds.study.iitm.ac.in, kind guess_recorded, instances participation and participation-2, and event timestamps strictly before respective closing cutoffs (2026-12-07T00:00:00+05:30 and 2026-12-14T00:00:00+05:30). Join by student_id, sort events by event id, use final valid guess for each unique student. Do not print IDs or raw exact timestamp/guess pairs. Checkpoint 2026-12-13T00:00:00+05:30, freeze last valid guess strictly before. This verified the actual numbers rather than relying on the transcript's initial approximate 660 and 600. The two worlds are **distinct populations** with 537 overlap.

| Metric | Game 1 | Game 2 |
|---|---:|---:|
| Distinct eligible students | 606 | 649 |
| Accepted guess events | 1,373 | 1,353 |
| Final mean | 479.5561056 | 649.3559322 |
| Final median | 401 | 650 |
| Official count at checkpoint | not revealed | 534 |
| Final guesses exactly 649 | not applicable | 0 |

All counts above independently reproduced. The transcript says mean 649.4; rounded 1 decimal correct. 649.3559−649 = 0.3559 students. Aggregate *mean final guess* is after the fact, not a deployable estimator unless collected by deadline; median 650 is an integer. Do not write "everyone could have seen the final mean and submitted it" or "everybody got full marks." Round 2 no exact **final** guesses; not verified here whether any intermediate guess equaled 649. The original Game 1 analysis independently established no exact guess at any point.

**Same 537 returning participants**, abs(error) measured against each round's own true count:
- 490/537 (91.25%) improved strictly, 47 did not improve (includes ties/declines; don't infer breakdown without recount).
- Mean absolute error 233.2290503 → 60.4562384 (74.08% reduction).
- Median absolute error 206 → 49 (76.21% reduction).
- Hypothetical naive forecast 606 in Game 2: error |649−606|=43, so lower MAE than observed 60.456. Improvement relative to 233.229 is 190.229 versus real 172.773, ratio ~110.1%. It is a benchmark comparison, not a decomposition of causal mechanisms.
- Across **all 649** Game 2 players (not merely the 537): 242 (37.29%) more accurate than 606, 29 (4.47%) equal, 378 (58.24%) worse.

**Same 447 returning participants who also had a pre-checkpoint guess**:

| stage | MAE | decline vs previous | fraction of total decline |
|---|---:|---:|---:|
| Game 1 final | 232.01565996 | — | — |
| Game 2 first | 76.07158837 | 155.94407 | 90.7809% |
| Game 2 last pre-checkpoint | 70.51006711 | 5.56152 | 3.2376% |
| Game 2 final | 60.23489933 | 10.27517 | 5.9816% |

Total reduction 171.78076. **When** improvement occurred, not **what caused it**. First prediction reflects different target, prior result, feedback/public analysis, conversations, tools, motivation and selection. Earlier research reports 533 of the 537 were sent round-one results before first Game 2 guess; delivered/sent ≠ read/understood. We did not independently inspect delivery logs this time. Do not call this an RCT. Compare identical cohorts, don't silently switch between 447, 537 and 649.

**After official count reveal:** 534 eligible early participants, 115 later arrivals. Among early participants, **280** final guesses differ from last pre-checkpoint guess; **152 improved**, **128 worsened**, zero equal error. 54.29%. This excludes unchanged final guesses even if a student revised and returned to their initial value, and excludes late entrants who lack early guess. Preethi's question in meeting confirms this denominator matters. New information can be useful while some updates are poor, but no counterfactual/control; the checkpoint's causal effect is not isolated. Also 534 is the authoritative lower bound at cutoff, not the final answer; first-day median 650 from earlier study is a more realistic potential aggregation reference than final mean; check exact day definition before a publication claim.

### Reproduction pseudocode for Claude

Read students JSONL and construct eligible IDs by exact domain. For each valid guess event before cutoff, append (id, at, integer guess) to per-student list for instance. Sort by event id. Actual = len(group), final = list[-1].guess, early = last before checkpoint. For overlap IDs use abs(first-final/target) carefully: compare Game1 final to 606 and Game2 final to 649, not both to one target. Count strict inequalities. For 447 intersection repeat-and-early, calculate mean(abs(value−target)) at each stage; relative decline contributions divided by first−last. For 280 filter early with final different; compare errors relative to 649. For baseline compare every second-round final error to 43. Do not execute any grading or sync command; existing final snapshots suffice. 
TELEGRAM.md and src/telegram/games/participation-2.ts document the mechanics (three changes/day; 0.25 early + 0.75 final; late entry only final). 14 Dec settlement report says results published privately; no need to run settlement. Marks are different from MAE, and grading weights/normalization changed. 
Existing public first-game story https://files.s-anand.net/pages/tds-2026-09-p2-participation-forecast/ and previous Monday talk; the separate prompt for a round-two standalone data story exists in the analysis (around 2093). Do not copy that entire data story into the talk or assume a round-two page has been built: only first-game directory was found in current ~/r2/files/pages.

## 4. Other quiz truths: source-level limitations and why they matter

**Skill transfer:** prior TDS Measure Learning Transfer.md reports 687 matched GA0→GA2 students, 146 improved, 37 worsened, 421 passed both and 83 failed both. 146/(146+83)=63.76% recovery from early fail. Earlier local server task and later exposed working LLM API via tunnel. The same analysis reports 22.1% of early terminal-recording failures passed later HTTPBin recording, while 94.5% of prior passers passed later. Importantly it tests unrelated earlier skills and finds local LLM prediction not particularly skill-specific. The terminal task appears to carry a more skill-specific persistence signal yet recovery is weaker. This is not "local LLM concepts were learned three times as well." Different cohorts, variants, difficulty, scaffolds and agents. Prior source report checked, not raw grade-data reproduction in this task. For public use confirm exact question IDs, cohort and denominators rather than reverse-engineering a count from 22.1%.

**Food Court:** archived quiz answer says 95.57 morning TDS (11 Nov 07:30, 106 players, 25 rooms), 94.13 evening (11 Nov 21:00, 305 players, 75 rooms), 88.06 first professional workshop. Source TDS 2026 09 Food Court Price Wars.md documents session participation; first professional workshop context in prior talk/analysis. Room means, not player means. Sessions are not randomized; no broad inference of professional vs student superiority. A third TDS session (10 Nov 18:00, 247 players, 61 rooms) exists but isn't one of these choices. Underlying local directories ~/code/tds-network-games/.private/realtime/food-court/ . Recompute from the correct room scores if using this figure prominently. 
**GA2:** archival answer-key report dated 14 Dec says 809 distinct institutional students with saved results. Earlier export report says 816 submitted result rows; row count is not distinct account count. Raw grade export was not independently re-counted in this pass. Treat 809 as source-attributed until revalidated.

## 5. Observed methods, learning, and safety

TDS Mitra follow-up and Co-Mitra are operator accounts/demos. Do not claim independent proof of the root cause, platform behavior or full unsupervised reliability. Use the specific repair as an anecdote of reciprocal learning. Actual current course P2 page ~/code/tools-in-data-science-public/2026-09/projects/02-project-2.md is draft; rely on versioned game source/docs for actual mechanics. No future night challenge timing or hidden config. 
The personal context system and commute decisions are reported at 29:59–48:27. User's public pending-actions prompt is in transcript chat; local ~/code/blog/pages/prompts/pending-actions.md and ~/code/scripts/context.py are context pointers, not permission to expose personal data. Hritik's proposed peer workflow library at 61:51 is an idea/prototype, not a deployed data-sharing agreement. Redact/minimize, get consent, use purpose-limited logs and share only examples safe to share. Don't assume agent traces necessarily reveal reliable internal reasoning or are needed wholesale; task evidence, tool actions, choices, results, failures and redacted explanations are enough. At 71:02 Adwitiya reports a successful agent build in <20m and incomplete understanding; JK suggests inspecting creation conversation. Security concern at 74:45 is justified by broad access of trusted browser-debugging clients. Isolation must include scoped credentials, network and file/browser boundaries; no blanket "cloud VM = safe." No reproduction of private exploit instructions, release schedules, credentials, sessions, student identifiers, or speculation about targeted ads. 
The episode has a real disagreement about feedback. Anand wants learners to discover what they are learning; JK notes failure can be productive when followed by explanation and a new related attempt. Both agree on a practical next-step reflection after scores. This is richer than "practice makes perfect."

## 6. External source checks (15 Dec)

- Sinha and Kapur (2021), When Problem Solving Followed by Instruction Works: Evidence for Productive Failure, Review of Educational Research. https://doi.org/10.3102/00346543211019105 ; ERIC https://eric.ed.gov/?id=EJ1308129 . Meta-analysis of 53 studies/166 comparisons; supports problem solving followed by instruction under appropriate conditions, not repeated failure or absence of feedback in all settings. Directly relevant to JK's 52:51 reference.
- Kapur (2014), Productive Failure in Learning Math, https://doi.org/10.1111/cogs.12107 . Initial problem solving prior to instruction in specific mathematical learning studies. Don't import numerical effect sizes as evidence for an AI-agent course.
- Lorenz et al. (2011), How social influence can undermine the wisdom of crowd effect, https://pmc.ncbi.nlm.nih.gov/articles/PMC3107299/ ; experiment on simple estimation, 144 participants. Social information can reduce diversity without improved accuracy, or increase confidence without accuracy. Useful counterpoint to one unusually good aggregate.
- King et al. (2012), Is the true ‘wisdom of the crowd’ to copy successful individuals? https://pmc.ncbi.nlm.nih.gov/articles/PMC3297389/ . 429 participants estimating sweets; some forms of public information hurt and access to current best guess helped. Avoid simplistic claim all social influence helps/hurts; mechanisms differ.
- Hyndman and Athanasopoulos, Forecasting: Principles and Practice, 3rd ed., forecaster's toolbox, https://otexts.robjhyndman.com/fpp3/toolbox.html . Naive baseline and genuine forecast assessment; previous observation can be a strong benchmark. The class's ex-post final mean is not an out-of-sample forecast.
- Chrome Developers, Changes to remote debugging switches to improve security, https://developer.chrome.com/blog/remote-debugging-port ; Chrome 136 introduced changes requiring a non-default data directory for relevant switches, motivated by cookie theft risk. Supports why separate browser profiles matter; do not teach credential extraction or claim same behavior for every browser/build. CDP overview https://chromedevtools.github.io/devtools-protocol/index.html describes trusted debugging clients.

All are conceptual checks, not direct evidence that the TDS pedagogy causes durable learning. Use precise source links in page if used. Do not overstate current vendor policies or generalize from anecdotes.


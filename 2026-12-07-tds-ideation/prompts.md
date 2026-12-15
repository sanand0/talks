# Prompts

## Build Prompt, 08 Dec 2026

<!--
cd ~/code/talks/
claude --model opus --effort medium
-->

<!-- Original metaprompt/source: https://chatgpt.com/c/6ad6b3d4-12a0-83ec-97b2-e792263fffb5 -->

<!-- Full-color comic-page.avif provenance: https://chatgpt.com/c/6b174ee7-2498-83ec-869b-8467c9ad0e1f -->

```markdown
# Build brief — TDS Course Ideation, Monday 7 December 2026

Create a memorable, source-grounded, visually original **single-page interactive talk story** for the ninth Monday open course-design meeting of IIT Madras Tools in Data Science, 7 December 2026, eventually at 2026-12-07-tds-ideation/index.html. This session is a delightful next chapter after the difficult 30 November ROE postmortem. Students have built their own TA, their own participation tracker, their own strategies for judging AI-generated media, and are beginning to negotiate marks with other people. The deeper story is what becomes scarce when building things becomes easy.

**This is a build brief for Claude to execute LATER.** The current request is JUST PROMPTS, story context, links and source research. When actually executing it later, create the page and minimal supporting assets only in this talk directory. Do not change course/exam/game code, grades, student records, original recordings, transcript, chat, comic, existing public stories or the talk catalog. Do not commit, push or publish without separate approval.

## Read and inspect before designing

- All of **transcript.md** (385 lines) and **chat.md** (separate chat export). The original video is **60m53.542s**. Verify exact spoken quotes, speaker attributions and timecodes using embedded WebVTT and recording, not chat timestamps or ASR/editorial annotations. Carlton participates despite being initially unavailable; JK is not in the recorded discussion.
- **story-context.md** for an editorial hypothesis, four-beat arc, timestamp map, alternative titles and visual ideas. Choose the strongest story after inspecting the existing comic, not mechanically following every suggestion.
- **research-notes.md** for independently reproduced forecast counts, tracker evidence, the actual grade formula, what the second round changes, first-party GA6 and group game rules, and uncertainty. **links.md** for exact media URLs, local evidence, prior talk pages and research.
- User-requested **~/Documents/chatgpt/TDS*.md**, focused on 3–7 Dec: TDS 2026 09 P2 Participation Guess Analysis.md (results, follow-up and settlement sections); TDS 2026 09 P2 Telegram Marks Negotiation.md; TDS 2026 09 P2 Group Registration.md; TDS 2026 09 GA6 ROE Evaluation.md; relevant earlier course chats. These are research sources, not material to dump onto a public page. Earlier drafts can be superseded.
- Read-only first-party context: ~/code/tds-network-games/TELEGRAM.md and src/telegram/games/{participation.ts,participation-2.ts,split-marks.ts}; GA6-REVIEW.md; FILM-FESTIVAL.md; ~/code/exam/ as needed; actual course checkout ~/code/tools-in-data-science-public/2026-09/projects/02-project-2.md (the shorthand ~/code/tools-in-data-science does not exist here). Scoped student WhatsApp/Google Chat archives and other repos if they illuminate the story. **Never expose private identities, credentials, individual marks, logs, review portals or student recordings.** Do not interact with live bot or grade settlement.
- The existing **public participation-forecast story** at https://files.s-anand.net/pages/tds-2026-09-p2-participation-forecast/ (local ~/r2/files/pages/tds-2026-09-p2-participation-forecast/{index.html,data.json,analyze.py,prompts.md}). Use its privacy-safe aggregates, not individual histories. Read the published page first so the new talk does not merely repackage it. Link out for the richer analysis.
- Actual completed earlier talks: ../2026-11-30-tds-ideation/{index.html,prompts.md,story-context.md,research-notes.md,links.md}, ../2026-11-23-tds-ideation/, ../2026-11-16-tds-ideation/, ../2026-11-09-tds-ideation/, ../2026-11-02-tds-ideation/ and ../2026-10-19-tds-ideation/. Carry forward their excellent Story ⇄ Video experience, in-context seeking and distinct editorial design. Read applicable data-story, design, interactions, interactive-storytelling, code, memorable-explanations and verification-gate skills before building.

## The editorial thesis and the hook

**Working title: “They Built a Counter. It Counted the Wrong People.”** Alternative: “606 Students, 1,373 Guesses, Not One Right Answer.” Both are suggestions, not mandates. Inspect comic-page.avif before finalizing. The stronger thesis is not that a student-built counter was broken, or that AI makes everyone less intelligent. The tracker measured a *voluntary sample*; the challenge asked about a *population*. The people outside its field of view were the most important part of the problem.

Start with a simple question from the first Project 2 Telegram game: **How many students will answer this very question by Sunday midnight?** Students can submit an integer, revise up to three times per IST calendar day, and coordinate. They immediately create a separate tracker and circulate it in their group. A student reports that it shows **214**. The official ledger at approximately that time already counts **451**. The final answer is **606**.

Give the tracker builder credit: this is exactly the sort of initiative the course wants. Its creator reportedly explicitly cautioned that the count was only an estimate and suggested adjusting upward. The fault is not necessarily the software; it's interpreting a self-selected count as an authoritative census. We did not inspect its backend or establish who relied on it. Put the reader in a student's position before revealing the true count, rather than inviting them to ridicule bad predictions.

The raw results are startling:
- **606 eligible students**, **1,373 valid guess events**, **zero guesses of 606 at any point**, first or revised.
- Final median **401**, mean **479.56**, 450/606 underestimated.
- **346 final predictions were already smaller than the number who had entered a valid guess when that prediction was made.** That's 57.1%; an unknowable lower bound for students who did not have the official count.
- Of **370** students who revised, **258 improved**, **104 worsened**, **8 tied**, comparing absolute first/final error to 606. Revision is usually associated with better estimates here, not invariably better, and the revisers self-selected.
- 374 was submitted by 23 distinct students at some point, but only 12 final guesses were 374. 251 had 15 ever/6 final; 637 had 6 ever/3 final. Don't confuse guess events with participants or ever with final. Peer sharing, the Acegrade discussion and model preference are hypotheses, not confirmed origins or misconduct.
- Fourteen closest final guesses were 600, six away. Nobody guessed exactly correctly but those fourteen received full marks.

Independently reproduced from the original Telegram event ledger (verified domain, valid guess, before deadline; each distinct student ID counted once). The public story has binned data for the hour-by-hour replay. Use **one or two** compact evidence-driven views, not a clone of the full existing visualization. The meeting's question about information lag is more interesting than simply revealing 606.

The overarching arc: **we can build tools and create outputs faster than ever. The harder questions are what we should observe, when to intervene, how to make quality inspectable, and how to coordinate with other humans.** Connect the four threads organically; don't force a tidy claim that AI can never do these things.

## Four possible story beats

### 1. The TA who lives in a phone (00:39–20:40)

Hritik explains TDS Mitra: Claude Code found an open-source Discourse MCP, hosted in Termux on his Android phone, connected to ChatGPT via a tunnel. A dot checks the forum every half hour. The phone hosts the connector; do not imply the model itself runs on the phone. No exact repo URL unless confirmed by the video.

The most interesting work was not installing a connector. For about two days Hritik manually examined questions and responses, discussed when to answer and when to stay silent, when to use humor, and how to acknowledge unresolved requests. He reports the agent learned not to spam student-led conversations. **A good assistant sometimes decides not to assist.** This is an example of accumulated interaction/context and corrections, not proof of retraining or quantified TA-hours saved. Carlton says students should know whether a reply is automated and ask an instructor about marks or consequential claims.

Mayank reports a harmless hidden Batman instruction and the bot recognizing a prompt-injection attempt. This gives the story a playful scene. One refused attempt is not proof of robust security. The meeting alludes to a recent Simon Willison interview: report the nuanced opinion that prompt injection may be becoming more tractable, not a theorem that it has been solved. OWASP's guidance still treats external untrusted content with privileged tools as high-risk. No credentials, cookie extraction, authentication bypass, attack recipes or private API scopes.

At ~16:26 Anand demonstrates saving ChatGPT and Claude conversations as local Markdown with his chrome tools, https://github.com/sanand0/anand-chrome-tools . This can make accumulated context more portable across systems, with privacy and governance caveats. This is an opportunity for a short diagram: repeated observation → decision → correction → context. Show judgment, not a giant system architecture.

### 2. The crowd that couldn't count itself (20:40–35:59)

Use the tracker hook and actual figures above. In the meeting the teacher himself says his initial estimate was 250, Hritik says 400. They are in the same epistemic predicament as the learners. At ~23:37 the instructor notices forecasts coming down even as participation rises. By Sunday there is a large late surge. Distinguish standing guesses at a given hour from final guesses and new entrants.

At ~24:59 the curious nonround value 374 becomes a live mystery. Sushmita mentions a poll, chat attributes it to Acegrade experts, and others speculate about copying or model preferences. Hritik later shares a public random-number benchmark where 637 appears frequently; the benchmark asks for random integers, not future participation. The 637 observation alone does not identify anyone's model or prompt. Lorenz et al. 2011 gives relevant controlled evidence on social influence and estimation, not evidence that this particular tracker caused the class's errors.

The one-mark forecast is scored on an exponential **100-student half-life**, normalized to award the closest full marks and furthest zero. Don't reproduce a simplistic fixed 2^-error formula without the closest/furthest normalization. An intuitive example is enough. The next iteration is a real experiment: first show feedback on the previous result, then reveal the official participant count at the end of Saturday 12 Dec IST, 24 hours before the Sunday 13 Dec deadline. Freeze early guesses for up to 0.25 marks; final prediction up to 0.75. Exact conversion not yet settled, and no outcomes exist as of 8 Dec. Changing both feedback and information means not a randomized causal test. This is how a course might build a **learning mirror**, not just deliver a score.

### 3. The new bottleneck is evaluation (36:13–52:22)

Anand describes ROE celebrity selfies of increasing sophistication. Sushmita recounts her son asking why she is singing during an exam [~40:10]. Keep the joy of that scene. Private recordings are not public assets. Do not include identifiable video stills, audio, private review links, faces or celebrity impersonations. Use invented, nonidentifying visuals if needed.

At ~40:23 Anand reports about **315 video comparisons** (nearly 300 his own), and an aspirational **~4,000** target. These are meeting-time numbers, not final campaign totals or a statistically proven target. He asks: **“how do we make it robustly evaluatable by a crowd?”** People choose A/B/equal, optional explanations; long listening and mandatory written reasons may cost attention. He reports that reasoning requirements reduced engagement; label as observation, not a controlled experiment. Quick comparisons help but need independent coverage, comparable criteria, position/familiarity checks and sufficient opponent connectivity.

The GA6 singing-review implementation (opens 8 Dec, after the meeting) illustrates the design tradeoff: keeping one clip for the next comparison can reduce repeat listening, but may impair distinct coverage or introduce familiarity bias. Use actual GA6-REVIEW.md evidence and label simulations as simulations. Do not conflate singing's 571 playable clips with earlier 435 valid selfie videos, or the separate staff and student review processes. No current/live results.

At ~43:59 the key insight is **a visual explainer that makes sense instantly at a glance**. When an agent builds or modifies complex code, can a person quickly *understand enough to verify*? Link the previous Picture Stories and Time Use Charts galleries. Make the page itself an example: every visual should answer a question, not merely decorate. The later discussion of AI music, animation, voice cloning, and Omarchy 4.6's local model/skills release is a short bridge: producing convincing output is becoming easier, but verification remains necessary. Do not play copyrighted music or private voice demonstrations. Local models still cost hardware, power and operations. Avoid unverified current product-plan or pricing claims.

### 4. The game no one can finish alone (52:55–60:36)

Project 2's next group exercise is **Split the Marks**: a trio has a total 1.5 marks; one person gets 1, one 0.5 and one 0. Each declares their own choice and a concise reason (up to 200 characters). At the deadline all three latest answers must identify the same trio and the exact pattern; otherwise zero. No early lock in production. A student asks whether outside-TDS teammates could take zero marks while they get one. Carlton asks what the educational objective was. Anand points out that allowing outsiders could teach recruitment; restricting to classmates could teach negotiation, persuasion, generosity and cooperation. Adwitiya argues that learning to cooperate with people you find yourself with is different from choosing ideal partners.

The outsider question remains **open in the meeting**, and the deployed registration rules require linked students. Do not write that recruiting outsiders is allowed. Do not publish current students' marks/reasons or a way to game the live exercise. There are other possible strategies: fair random draw, negotiation, compensating losses from another question, selfish behavior or pressure. The earlier research describes a student proposing insurance across tasks; this is an anonymous proposal, not a demonstrated solution. The distinction between a clever strategy and a learning outcome is the point.

At ~56:36 Anand describes giving students a **mirror**: show how they solved a question and ask them to learn from it. It connects Mitra's corrections, forecast feedback and the design of peer review. Close with the short ET discussion: Carlton describes moving away from rote recall toward problem-solving and anomaly spotting without agents, as in the preceding term; some foundational recall remains. Prasanna usually handles ET. Do not claim a binding upcoming exam policy from this discussion.

## Strong interactive visuals (choose 2–3, not all)

1. **214 visible, 237 unseen.** At the reported tracker snapshot, illustrate 451 authoritative participants with only 214 counted by the voluntary tracker. Label the reported vs ledger values and time (6 Dec ~3:30 PM IST). Let the reader estimate eventual participation before revealing 606. Do not imply exact identity intersection is audited; this is a conceptual count/coverage picture, not a recovered Venn of named users. The unknown coverage is the challenge.
2. **When forecasts crossed reality.** Use hourly aggregate n and standing forecast median/bins from public data.json; reader advances time and sees the lower bound. Label what students knew versus what we know afterward. A small 258/104/8 revision comparison makes the value and danger of changing a mind tangible. No identifiable histories or exact per-student time/value pairs.
3. **The agent's most important reply is sometimes silence.** Fictional forum cards: straightforward FAQ, student-to-student discussion, consequential grade query. Choose answer, stay silent or hand off to human. No claimed Mitra evaluation metrics. An untrusted message requesting authority should be rejected/escalated; no live attack.
4. **A glance versus a minute.** A/B/equal on fictional visual explanations or two toy text jokes, then compare fresh versus rolling pairs using schematic clip cards; show speed/coverage tradeoff. No student recordings.
5. **The trio.** Three fictional people with 1, 0.5, 0 marks; change the declarations to see when a valid agreement forms and when not. Ask which policy measures recruitment vs negotiation. No individual real group history, hidden score advice or coercive strategy. Label as illustrative.

Avoid a dashboard or timeline that simply paraphrases all the transcript. The lesson must be accessible without playing the recording or interacting. Use thoughtful visual grammar specific to this episode, readable typography, short paragraphs, clear source notes, original drawings/diagrams. Avoid implying the student-created tracker was a failed engineering project. The supplied **comic-page.avif** is a portrait 1055×1491; inspect the image before choosing placement or writing its alt text. Keep the original binary and provenance comment, include full-size zoom/accessibility; don't regenerate it. The original metaprompt calls it comic-page.avif but that filename is not present.

## Media and experience requirements

Correct actual WebM URL: **https://media.s-anand.net/2026-12-07-tds-course-ideation.webm**. The hyphenated domain in the metaprompt failed to resolve. Local ~/r2/media/2026-12-07-tds-course-ideation.webm has AV1 1280×720 video, Opus and embedded WebVTT, 3653.542 seconds. Remote HEAD 200 returned **audio/webm** MIME; test real browser playback, seeking and captions. The actual audio release filename includes "-course-": **https://github.com/sanand0/talks/releases/download/talks/2026-12-07-tds-course-ideation.opus**, checked HTTP 200. The alternative without "-course-" returns 404. Local audio ./2026-12-07-tds-course-ideation.opus. Do not change these assets.

Match the best previous Monday pages:
- One persistent video element across Story and Video views, preserving playback position, chapter state and controls. Time-coded story passages and chapter navigation seek exactly. Deep-link and restore timestamps, browser history and view state.
- Extract verified captions.vtt from the real file if needed in the **future build**. Include accessible, searchable transcript and useful chapter summaries. Separate transcript/chat and fix obvious ASR artifacts only in derived presentation; do not alter source.
- Good mobile and desktop layout; readable captions, large tap targets, accessible native controls, keyboard navigation, visible focus, reduced motion, no autoplay. All visuals understandable without color alone. Comic full-size view.
- Link to earlier stories and sources precisely where claims appear. Data visuals use privacy-safe aggregates; distinguish observed data, speech reports, source code facts, illustrative simulations and future plans.

External conceptual references verified 8 Dec are in links.md: Lorenz et al. on social influence, the random-number benchmark, Termux, Simon Willison's interview, OWASP guidance, paired comparison graph connectivity, Omarchy 4.6 release. Do not use them to manufacture causal evidence.

## Verification gate

1. Check original video for exact quotes and timecodes, including the final 57:37–60:36 exchange. Read chat as separate source; remove private identifiers from public artifacts.
2. Recompute central counts and compare with source: 606 eligible, 1,373 guesses, 346 impossible final guesses, 370 revisers with 258/104/8, median 401, 23 ever /12 final for 374. Never claim tracker backend audited or causal source of predictions. Exclude non-DS-domain unofficial participants and late submissions.
3. Distinguish the 7 Dec meeting, 8 Dec follow-on, and future/ongoing 12–13 Dec round-two and group deadlines. No results for open games. Check exact rule version; do not present earlier drafts or hypothetical outsider policy as authoritative.
4. Verify evaluation data provenance and independent-review coverage. Do not confuse participation, subjective preference, objective quality, evidence of comprehension, or fair opportunity.
5. Confirm source links, video playback/captions/timecodes, all story/video UI states and accessibility, comic native aspect ratio. Check final page source and output for private student data, review links, tokens or copyright/consent issues.
6. The story must preserve the strongest counterargument: **the tracker worked as a tracker, not a census; students without authoritative counts may be making reasonable inferences.** The reader should come away appreciating the students' resourcefulness, but also knowing why the next iteration changes the information available.

**Only after separate permission to build/publish**, a catalog row could describe 7 Dec 2026, TDS Course Ideation — Open Design Meeting, Sep 2026 cohort, Remote, proposed title “They Built a Counter. It Counted the Wrong People.” Future URL https://talks.s-anand.net/2026-12-07-tds-ideation/ . No README edit, commit, push or publication in this preparation task.
```

---

The "You are a student on Sunday afternoon. The tracker shows 214." guessing game is slightly confusing.
UI of the .ladder lists elements has a problem - maybe due to the inherited .grid? Inline elements look like blocks.
Mayank is a TA, not a student.
I shared https://sanand0.github.io/llmrandom/ - my benchmark of LLM favorite numbers. Feel free to include compressed screenshots.
Feel free to include any other compressed screenshots from the video if it will enhance the experience.

<!-- claude --resume 415bb5a9-2e31-4910-b82a-bc3ff7b9d5b5 -->

## Metaprompt, 08 Dec 2026

<!-- https://chatgpt.com/c/6ad6b3d4-12a0-83ec-97b2-e792263fffb5 -->

Similarly, on @LocalMCP2 create JUST PROMPTS (and story context, links, sources, etc.) a new talk for the TDS course ideation session we had recently in ~/code/talks/2026-12-07-tds-ideation.
Keep this similar to the past talks we've had on TDS course ideation on Mondays.

The video https://media-s-anand.net/2026-12-07-tds-course-ideation.webm is also available locally at ~/r2/media/
The .opus file has been uploaded to GitHub releases.
comic-page.avif is available and was sourced from https://chatgpt.com/c/6b174ee7-2498-83ec-869b-8467c9ad0e1f
Relevant analysis: `~/Documents/chatgpt/TDS*.md`

~/code/{exam,tds-network-games,tools-in-data-science} have additional context.
Feel free to explore other repos, past ChatGPT chats at ~/Documents/{chatgpt,claude}/, student discussions at ~/Documents/data/whatsapp/ and ~/Documents/data/anand@study.iitm.ac.in, and any other sources.
Research online, fact-check, etc. like with previous stories.

Include the prompt, context, links, sources, etc. for Claude, nudging it to design similar to the previous talks.

prompts.md already exists. Insert the new prompt inside the same file, under the "Build Prompt" section.

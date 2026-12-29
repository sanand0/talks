# Prompts

## Build Prompt, 29 Dec 2026

<!--
cd ~/code/talks/
claude --model opus --effort high
-->

See `~/Documents/chatgpt/Talk Prompt 2026 10 19 TDS Ideation.md`. This metaprompt was used to create recent TDS course ideation stories.

Create the story for this week's course ideation at 2026-12-28-tds-ideation/ based on the above chat and recent similar prompts.md.

Preparation:

- Compress video using `videocompress` in `~/code/scripts/setup.fish` (to avoid overheading);
  - move into ~/r2/media/yyyy-mm-dd-tds-course-ideation.webm;
  - deploy at https://media-s-anand.net/yyyy-mm-dd-tds-course-ideation.webm via `mediasync` in `~/code/scripts/setup.fish`
- Convert to audio into `~/Documents/yyyy-mm-dd TDS Course Ideation.opus`;
  - upload to GitHub releases renamed as `yyyy-mm-dd-tds-ideation.opus` via `gh release upload talks $FILE.opus`
- Transcribe using `~/code/scripts/call` (or similar) into `~/Dropbox/notes/transcripts/yyyy-mm-dd TDS Course Ideation.md`
  - copy just the portion beginning with `## Transcript`, followed by the chat messages (download them), into the target directory, `yyyy-mm-dd-tds-ideation/transcript.md`
- FYI: Run `meetcall 'TDS Course Ideation' --account anand@study.iitm.ac.in --keep` can do a fair bit of this.
  If any parts are already done, skip those.
- Create comic-page.avif by passing ChatGPT (GPT 6.2 Sol - Medium or equivalent) or Gemini (Neon or equivalent) the `## Comic page` prompt in `~/code/blog/pages/prompts/fragments.md` along with the transcript
- Read and analyze any relevent content from
  - `~/Documents/{chatgpt,claude}/`
  - `~/code/{exam,tds-network-games,tools-in-data-science-public,liveform-data}`
  - Any other repos, student discussions at ~/Documents/data/whatsapp/ and ~/Documents/data/anand@study.iitm.ac.in, and any other sources.

Research online, fact-check, etc. like with previous stories.

Build and test the story.
Feel free to use my logged in Edge browser via CDP on localhost:9222. Use devtools skill, prefer background browsing.

Update README.md, index.html, etc.

---

Clean up unnecessary files, config, code, etc. Commit (including prompts.md) and push.

<!-- claude --resume 1f8219ee-8efe-4ea2-be18-253736ead4a9 -->

<!--
Comic: ChatGPT (6.2 Sol, Medium) https://chatgpt.com/c/6b33daa2-79e8-83ec-9ec2-9c98f14220ce
-->

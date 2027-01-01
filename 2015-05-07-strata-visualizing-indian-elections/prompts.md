# Prompts: Visualizing the world's largest democratic exercise, Strata London 2015

Build the story page for one old talk by Anand S, working unattended. Nobody can answer questions, so decide, and record what you decided.

## This talk

{
 "id": "05-strata-2015-india-elections",
 "video": "oSJrX8zdjNQ",
 "alternates": [],
 "title": "Visualizing the world's largest democratic exercise",
 "event": "Strata + Hadoop World London 2015",
 "date_hint": "5-7 May 2015; upload was 15 Jul 2015",
 "why": "Flagship international stage, and the CNN-IBN/Bing 2014 election results are a big real-world system. Related: iKFehuSYfPg (Fifth Elephant 2014), igqUVzSN1UQ (DataMeet 2014), ~/code/fifthel-2014. The 2015-02-28-tedx-nmims-bangalore story covers related politics; do not repeat it."
}

## What is ready

`C:/talks-backfill/work/05-strata-2015-india-elections` holds (some may be missing if a step failed; `prep.log` says why):

- `video.mp4`: the recording, for extracting stills with ffmpeg. Never publish it.
- `audio.opus`: speech-quality audio
- `transcript-raw.md`: automated transcript with cumulative timestamps. It will contain errors.
- `info.json`: YouTube metadata

If one is missing, try to make it yourself.

## Finished means

A folder `2015-05-07-strata-visualizing-indian-elections/` in the current repo, dated by the day of the EVENT, not the upload, with the same structure as the talks backfilled in October 2026. Study `2021-01-22-minecraft-websockets-javascript/`, `2017-11-09-datahack-visualizing-machine-learning/`, `2012-10-20-jsfoo-d3-visualizations/` and `2026-11-04-iitm-bs-podcast/`: read their `prompts.md` and their `index.html`.

1. `transcript.md`: the transcript section, with a provenance comment, speakers labelled, and obvious errors fixed. `2015-05-07-strata-visualizing-indian-elections.opus` (git-ignored) is a copy of the audio.
2. `slides/*.webp`: real stills from the video, looked at before use. `frame-map.md` lists them.
3. `research-notes.md`, `links.md`, `story-context.md`: the event and its real date, the best angle, scenes with timestamps, sources, caveats, and what is outdated today.
4. `comic-page.avif`: write a storyline from the transcript, then run `uv run C:/talks-backfill/comic.py STORYLINE.md 2015-05-07-strata-visualizing-indian-elections/comic-page.avif`. Look at the result. Regenerate at most twice if words are garbled or facts are wrong. If it still fails, leave it out and say so.
5. `index.html`: video-first, made with `.agents/skills/talk-story/SKILL.md`. One persistent YouTube player, Story/Video modes, timestamps that seek, transcript popup, section jump, and 1-3 interactions that teach the talk's own idea. Give it its own visual identity.
6. `prompts.md`: this brief as it applied to the talk, plus `<!-- claude --resume e7438260-d442-491a-8d5d-18f801407d74 -->` at the end.
7. `config.json`: update the EXISTING row for this video as the talk-story skill describes. Do not add a second row. If the queue lists alternate uploads with their own rows, leave those rows alone. The audio link follows the usual release URL and is uploaded at publishing time, so note it as pending. Then run `just build`, which regenerates README.md.

## Quality

- Look for the surprising or counter-intuitive thread and tell it as a story, not a summary.
- Quotes are verbatim. Check the ones you feature against the audio or video, not only the transcript.
- Check facts online. Separate what was said then from what is true now. Never invent data: label illustrative numbers.
- Client names or figures that appear in the public recording are fine. Use Anand's local notes, mail or chats only to identify the event, and never copy private material into the repo.
- Test in a real browser at desktop and phone widths (Playwright's Chromium is installed under `~/.cache/ms-playwright`: pass `executable_path` for the installed version, as the latest Playwright expects a newer one; `agent-browser` is also available). Look at the screenshots. Check seeking, mode switch, popups, keyboard use, contrast, no horizontal scroll, no console errors. YouTube may refuse playback in headless mode; say so rather than claiming it works.
- Fix what you find, then do one more full pass.

## Limits

- Work only in this clone, `C:/talks-backfill/talks`, and `C:/talks-backfill/work/05-strata-2015-india-elections`. Read anything else you need, but change nothing else, including `C:/code/talks`.
- Do NOT commit, push, deploy, upload, send messages or touch other talks' folders. Anand reviews and publishes.
- This is Windows with Git Bash. Use `ffmpeg`, `uv`, `node`, `jaq`, `fd`, `ug`. For yt-dlp use `uvx --from 'yt-dlp[default]' yt-dlp --js-runtimes node`.
- Stop any server or browser you start, and only those.
- Run commands in the foreground where possible. Do not end your turn while work is pending.

## Last step

Only when everything above is done and checked, write `C:/talks-backfill/work/05-strata-2015-india-elections/result.json`:

{"dir": "2015-05-07-strata-visualizing-indian-elections", "title": "...", "event_date": "YYYY-MM-DD", "summary": "one line", "unverified": ["..."], "skipped": ["..."]}

The queue moves to the next talk when this file exists. If the talk truly cannot be done, write {"failed": "reason"} instead.

## What was decided

See "Decisions made without asking" in [story-context.md](story-context.md).

<!-- claude --resume e7438260-d442-491a-8d5d-18f801407d74 -->

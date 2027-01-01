# Story context: The Landslide That Saved the Server

*Visualizing the world's largest democratic exercise*, Anand S, Strata + Hadoop World London, 7 May 2015. 44 minutes.

## The story

On 16 May 2014, India's results page ran on one server "slightly less powerful than my laptop", because the team forgot to turn on the other three. A landslide ended the suspense, the crowd left, and the server lived. His slide thanks the BJP.

That is the joke. The better story is the night before. At 4:30 a.m. he was throwing away digits nobody could see. **Three more servers would have made the job 4 times easier. The trimming made it about 42 times easier**, on our assumptions.

## Scenes

| Section | Time | What happens |
|---|---|---|
| "We started praying" | 36:43 | 8:55 a.m., one server, and the traffic is rising |
| Turn the anchor into an analyst | 11:43 | A touchscreen, a red T-shirt, and olive that looks white on TV |
| "We'll cross 5 million visitors tomorrow" | 35:14 | The warning, with one night to go |
| Nobody needs 13 digits | 25:25 | 3 MB of map becomes 613 KB |
| Send only what changed | 26:55 | 1.5 MB every second becomes 4 KB |
| Let the phone do the work | 29:22 | Filters run in the reader's browser |
| Two things they forgot | 35:39 | The servers, and a password |
| Thank you, BJP | 36:12 | 600,000, then 1.3 million, then relief |
| Was it luck? | | We do the sum he didn't |
| What else is in the talk | 05:16 | Spelling gaps, autocomplete, 1,033 candidates |
| What changed since | | Dead links, heavier pages, no landslide in 2024 |

## Interactions

1. **Round off India.** Cut digits off a real map until it breaks. Then switch from digits to decimals to see his slip.
2. **A million people arrive in an hour.** Choose trimming or servers, and count the network cables.

## Look

A results night on TV. Olive `#9e9a6d` is the colour of the studio page that viewers saw as white. Violet is voting ink, and amber always means load. Each section has a clock. Archivo and Source Serif 4.

## Decisions made without asking

- **Date:** 7 May 2015, the event. The old row used the upload date.
- **Angle:** the server, not a tour of election charts. TEDx NMIMS already covers the politics, so it gets one link.
- **"2 decimal places" were 2 digits** is new. Anand never said it. The page says "we" and shows the evidence. **Please check this section first.**
- **The "42 times" sum is ours**, and is labelled as an assumption on the page.
- **Two talks, one story:** details from 2014 are linked to that video each time.
- **Slips are noted, not hidden:** voters, visitors against requests, and the time the election was called. They are in the "How we know" table.
- **A security slip is on the page:** the missing password. He told it publicly in 2014.
- **Quotes** trim small stumbles. Two end in "…" because his sentence goes on.
- **Order:** the story doesn't follow the talk's order. Every scene carries its own time.
- **Comic:** redrawn once, because the first version put 3 p.m. at night. Two small flaws remain: a second clock that says about 4, and a "Phew!" nobody said.
- **No start time** in `config.json`, because we didn't find one.

## Before publishing

- Upload `2015-05-07-strata-visualizing-indian-elections.opus` to the `talks` release. The audio link returns 404 until then.
- Play the video from a timestamp in a normal browser. In headless tests the player moved to the right time and showed its caption, but no video loaded.
- Publish the Flipkart slash n page too, or the link to it will break.

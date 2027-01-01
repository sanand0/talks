# Research notes: Visualizing the world's largest democratic exercise, Strata London 2015

## The event

- **Thursday 7 May 2015, Strata + Hadoop World, London.** At about 40:05 Anand opens his own talk page on screen. It says "at Strata + Hadoop World London on Thu, 7 May 2015". The conference frame says 5-7 May.
- 15 July 2015, the date in the old `config.json` row, is the upload date.
- Britain was voting that day.

## Two tellings

Anand told the server story at The Fifth Elephant in 2014, soon after it happened, and in London in 2015. The page uses 2015 as the spine and links each 2014 detail to its time in that video.

| Detail | 2014 | 2015 |
|---|---|---|
| "5 million tomorrow" | About 3 p.m. the day before (6:25) | The previous day (35:14) |
| Choosing the map | "approximately 4:30 a.m." (17:00) | No time given |
| Servers | Two in the US, two in Singapore (35:05) | Four planned. "we just forgot to turn on the CDN" (35:39) |
| Admin password | None set. A stranger locked everyone out at about 8:40. Down for about 1.5 minutes, under 100 people affected (30:17 to 31:29) | Not mentioned |
| Load | About 65% at 8:55, "we started praying" (32:05) | 85% by the end of 9:00 a.m. (36:43) |
| Traffic falls | After 9:30 | "called by 10:00 a.m." |

## "2 decimal places" were 2 digits (our analysis)

His slide labels three maps "2, 3 and 4 decimal places". On a drawing 500 units wide, two decimals would look perfect. His looks like square blocks.

- We averaged 12 frames at 26:16 and looked for a repeating pattern. South of the Himalayas the blocks repeat every 12.4 pixels across and 11.2 down, on a map 517 by 511 pixels.
- That is about 42 by 46 blocks. At 10 units each, 417 by 455 units, which fits the 500 by 500 canvas shown at 25:55.
- The blocks get finer along the west and north edges. Rounding to two significant digits does that: 406 becomes 410, but 46 stays 46.
- In 2014 he says he used Inkscape's "Optimized SVG". Its help says coordinates are output with "that number of significant digits", and "471.55 is output as 472".

**A strong inference, not proof. We haven't seen his file.** If it is right, "4 decimal places" kept only one decimal for most points.

## The labs

- **Round off India** redraws DataMeet's 543 seats, simplified, on a 500-unit canvas, and counts the bytes of the coordinates it writes. The shapes are real, but it isn't his file, so the sizes differ from his.
- **A million people arrive in an hour** uses his four sizes: 9,218 KB or 379 KB first, then 1,500 KB or 4 KB per refresh. **We assume** each person stays five minutes and refreshes once a minute.
  - Untrimmed: 9,218 + 5 x 1,500 = 16,718 KB a person. Trimmed: 379 + 5 x 4 = 399 KB. That is 42 times less.
  - With no refreshes it is 24 times less. With ten, 58 times. The answer beats four servers either way.
  - It covers the network only. His 85% may have been the processor.

## Claims checked

| Said in the talk | What we found |
|---|---|
| "a quarter of a billion registered voters" (00:09) | 834 million registered, 554 million voted. The recording starts mid-sentence |
| 10 million visitors (37:32) | Gramener's slides and the YouTube description say requests. One person makes many requests |
| "called by 10:00 a.m." | A report that afternoon puts the BJP past 272 by 1:30 p.m.. The trend was clear earlier |
| Only 85%, or 65%? | Different times that morning. Both could be true |

## What is different now

- His links and Bing's election page return errors. The raw data is still on GitHub.
- The median mobile home page grew from 505 KB (October 2014) to 2,559 KB (July 2025). His was 379 KB.
- In 2024 the BJP won 240 seats, 32 short of a majority. A quick landslide can't be planned for.

## Not verified

- The traffic, load, server and password details are Anand's accounts. No logs are public.
- No person has listened to the quotes. The featured ones matched YouTube's captions and a third machine transcript (Whisper), apart from trimmed stumbles.
- The numbers called out in the audience quiz are the least certain part of the transcript. The page doesn't use them.

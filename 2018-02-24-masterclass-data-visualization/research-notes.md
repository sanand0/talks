# Research and fact-check notes: Masterclass on Data Visualization

Prepared 31 December 2026. Evidence, in order: the [recording](https://youtu.be/5N10tVaNuD4), the slides on the screen behind him, the datasets he used or their public sources, then outside sources in [links.md](links.md).

## The event and its date

**Saturday 24 February 2018, the day the video was released.**

- This is a studio recording with no audience, published by the tournament's own channel at about 13:17 IST that day. There was no separate event to date it by.
- The dates he and Viswas give fit: registration opens after the session, entries close on 5 March, the top 10 are named by 12 March, and the final is on 17 March.
- The day it was filmed was not found. It may be earlier.
- 2 November 2018 is only the date of the second upload.

## The four labels

| Example | Said | Data | Status |
|---|---|---|---|
| 1996, Tamil Nadu | Madurantakam (17:09, 18:38) | Modakkurichi, seat 118, on his slide and in the records. Madurantakam, seat 23, had 90 candidates in 1984 and 20 in 1996 | Wrong name |
| The spot that blinks | Bilaspur, Chhattisgarh (13:49) | In his 2012 file that row matches Solan in Himachal Pradesh (0.998) and not Raipur (0.38) | Our finding. Assumes this film used the same file |
| Books | "reading more books" (28:45) | The slide says "Having more books at home". "Read a book" is a different row: 7.1 marks in reading, against 8.2 | Our reading |
| Kolkata's toss | "they chose to field" (39:11) | In all 32 of those matches the other side chose to field | Our finding |

Why he said Madurantakam is a guess: he had clicked on it at 16:41, for 1984, and the side panel still showed it at 17:36.

## Modakkurichi, from the candidate records

- 1,033 candidates: 88 with no votes, 158 with one, 1,029 independents.
- 65 Palanisamys: 64 spelled that way and one "PALANISMAY". Ten are exactly "PALANISAMY, K."
- Candidates in the whole state: 1,499 (1984), 3,046 (1989), 2,834 (1991), 5,017 (1996), 1,860 (2001). His slide also shows 5,017 for 1996.
- The spelling varies: Modakkurichi and Modakurichi, Madurantakam and Maduranthakam. The page uses the slide's for the first, today's usual one for the second, and the records' in the interactive.
- DT Next (20 Apr 2016) gives the same 1,033, 88 and 158, and says 1,016 farmers filed nominations in protest.
- The most candidates in any one seat was 16 in 2001 (Modakkurichi, Sattur and Tambaram), 26 in 2006 and 31 in 2011, where the file ends.
- His account of someone paying people 500 rupees to stand was not found elsewhere.

## Kolkata's toss

Filter his dataset to `team1 = Kolkata Knight Riders` and his table comes out exactly: bat 15 won and 15 lost, field 12 won and 20 lost. The filtering itself is not shown in the video.

- `team1` is the side that batted first in 577 of 577 matches. The toss columns imply it, and Cricsheet's ball-by-ball records confirm it separately.
- When Kolkata won the toss: bat 15 of 30, field 23 of 39.
- Fisher's exact test: p = 0.48 for the toss question, 0.44 for his table. Neither shows a real difference.
- Kings XI Punjab have the one unusual gap (5 of 25 batting, 21 of 39 fielding, about 1 in 107). There are 13 teams to compare, so the page says that one such gap isn't strange.
- 2017 to 31 May 2026: Kolkata won 66 tosses, batted in 12 (6 wins) and fielded in 54 (29 wins).

## What held up, and what didn't

- Doordarshi Party: 97 seats in 1984, 298 in 1989, 321 in 1991. No wins, never second. Wikipedia gives 288 for 1989.
- "Usually in constituencies where there were only three candidates" (23:09) does not hold: of its 40 third places, one was a three-way contest.
- He calls West Bengal "matriarchical" (31:33), which isn't how it is usually described, and says Madhya Pradesh once while West Bengal is on screen. Left out of the story, noted in the ledger.
- The slide's "11-125 books" is a typo he points out himself.
- The west coast "retirement spot" (13:27) may partly rest on blank cells saved as zero in the weather file. Left out: we didn't measure how much.
- The Meteorological Department and national television stories are his account and were not checked.

## Quotes

Compared across the supplied transcript, YouTube's captions and a local Whisper run on the quoted clips. No person has listened to them.

- 23:44: one Whisper model heard "the reader" for "a reader".
- "How do you even figure that out", "Rather than stopping kids" and "It's certainly better to bat" start part-way through longer sentences.

## Outdated today

- The election and survey demos are down. The dataset pages still work.
- Assembly deposits rose from Rs 250 to Rs 10,000 after 1996.
- Delhi Daredevils are now Delhi Capitals, and Kings XI Punjab are Punjab Kings. The interactive keeps the old names.

## The interactives

1. **Follow the crowd:** every seat in nine elections, real data. Circle area is the number of candidates. Seats are in number order, not placed on a map.
2. **Same place, or not?** Six pairs picked to make the point, not a sample. Aland, Coondapur, Bandar and Wandiwash are from his slides. Likeness is 100% minus the share of letters you'd have to change.
3. **Same dots, three labels:** all 577 matches in his file, real data. "Didn't win" includes matches with no result.

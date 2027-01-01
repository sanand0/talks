# Research and fact-check notes: Automating Analysis

Prepared 31 December 2026. Evidence, in order: the [recording](https://youtu.be/vl3bE2pCrdE), the slides that can be read in it, the public cricket file and library, then outside sources in [links.md](links.md).

## The event and its date

**Saturday 23 September 2017, Cypher 2017, Hotel Park Plaza, Bengaluru.**

- The film's title card at 00:13 says 23-09-2017.
- The organiser's press release puts the summit on 21 to 23 September.
- 2 October 2017 is only the upload date.

## The ranking he read out

He says: opponent, 16% (03:14); ground; team; weekday, with Tuesday on top (04:14); and "The player does not have a significant impact" (05:02).

We ran the library's own `groupmeans` function on the public file, with a small stand-in for `blaze`, a dependency that no longer installs easily. A pandas version and a DuckDB query gave the same numbers. The rules: ignore groups with under 1% of the rows, need two groups, and need p ≤ 0.01 between the fastest and the slowest.

| Column | Fastest group | Average | Above the mean (65.306) |
|---|---|---|---|
| Opponent | Canada, 569 innings | 75.9 | 16.2% |
| Ground | National Stadium | 73.2 | 12.1% |
| Team | South Africa | 70.8 | 8.47% |
| Weekday | Tuesday | 67.1 | 2.7% |
| Batter | none: no group reaches 1% | | |
| Date | none: no group reaches 1% | | |

The order and the 16% match what he said. All 21 innings readable on his slide are in the file.

- **1% is 559.26 innings.** The most for a batter is Tendulkar's 442. The most for a date is 108.
- With fewer than two groups left, the library runs `continue`. It reports nothing for that column.
- The rule has been in the library since a commit of 2 March 2016.

**What is inferred:** the film doesn't show him running the library, or the ranking slide. That the batter was skipped, not tested and found flat, is our reading. The matching order and the matching 16% support it.

## Does the batter matter?

- 152 batters have at least 100 innings. Afridi is fastest at 103.1 (+58%, 303 innings).
- The gap between the fastest and the slowest of them is 57.06. The widest in 1,000 random shuffles was 29.1.
- Omega squared: batter 6.84%, date 6.36%, ground 0.94%, team 0.91%, opponent 0.69%, weekday 0.05%.
- A batter's figure also carries his era, his team and his place in the order. It isn't pure skill.

## Does Tuesday matter?

- Tuesday 67.1, Sunday 66.5, Wednesday 64.0.
- Tuesday against Wednesday, every innings separate: p = 0.000014. He says below 10⁻⁸ (04:46).
- Tuesday against Sunday: p = 0.38.
- Weekdays shuffled across whole match days, 20,000 times: 7.8% of shuffles make a gap of 3.1 or more. This is the fairer test, because players in a match share its conditions.

## Slips and doubts

- "Play against Namibia" (03:29): there are 44 such innings, below the 1% bar. The 16% is Canada's.
- He says Australia and South Africa play more on Tuesdays than on Sundays (04:23). In the file, Australia batted on 206 Sundays and 94 Tuesdays, South Africa on 139 and 62.
- The slide's table of average runs differs a little from the file (South Africa 24.8, against 25.7). Not-out scores such as "99*" may have been read as text. Unproven, so it isn't on the page.
- Brooks's essay recommends PCs with writing, drawing, file and spreadsheet programs, not spreadsheets alone.
- The client results (₹13 crore, jeans, library books, 39% and 66%) are his own account.

## Quotes

Compared across the supplied transcript, YouTube's captions and a local Whisper run on the featured clips. **No person has listened to them.** The leg-side quote starts part-way through a sentence ("and all that the bowler has to do").

## Outdated today

- `autolysis` was last pushed in June 2018.
- A 2019 review of 61 trials found no difference in broiler deaths between types of litter. It doesn't disprove his client's result.
- By July 2026 he was asking an AI agent the same kind of question in one line. It worked for 23 minutes.

## The interactives

1. **Let the batters in:** real data. The slider changes the smallest group allowed, from 1 to 2,000 innings. The ranking changes with it.
2. **Shuffle the week:** real data, all 2,757 match days. The shuffles are random, so results differ a little each time.

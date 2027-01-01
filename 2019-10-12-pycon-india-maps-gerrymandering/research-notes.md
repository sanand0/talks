# Research and fact-check notes: Maps, Delimitation, and Gerrymandering with Python

Prepared 31 December 2026. Evidence, in order: the [recording](https://youtu.be/ql3Kz8ZjhRg), [Anand's slides, notebook and maps](https://github.com/sanand0/pycon2019), our re-run of them, then outside sources in [links.md](links.md).

## The event and its date

**Saturday 12 October 2019, 11:00 slot.** PyCon India, Chennai Trade Centre.

- His laptop clock reads 11:12 AM, 12-Oct-19 at video time 06:25. It reads 11:14 at 08:21 and 11:16 at 09:40. So the recording starts at about 11:06.
- The conference schedule lists the talk on 12 October, 11:00-11:30. Hall A is our reading of the column order, so the page does not mention it.
- His repository was still being edited that morning, up to 11:02.
- 16 November 2019 is only the upload date.

## Measured from his files

| Finding | How | Status |
|---|---|---|
| 147 pieces from 30 districts and 28 seats | Same `sjoin` on the same files, and again with `overlay` | Matches |
| 68 pieces are under 261 m²; 83 are under 1 km² and total 3.17 km² | Area of each overlap | Our measurement |
| 64 pieces are at least 1 km²; 52 cover more than 1% of both their district and their seat | Same | Our measurement. "Nearer 50" depends on the cut-off |
| The other 95 pieces total about 100 km² of 191,707 | Same | Our measurement |
| 224 dots, 27 different Muslim shares | Chart data inside the PPTX. The count is 27 at anything from 5 to 12 decimals. At 3 decimals some merge, giving 24; beyond 15 the file has floating-point noise, giving 61 | Our measurement |
| Which district each stripe is | Matched by seat count and census share | Our match, not labelled in the file |
| Bengaluru: 28 seats, all at 12.97%, BJP share 0% to 67% | Same data | From his file. A 0 can mean no candidate or no data |
| Tizit, Nagaland: Mon 81,735 + Sivasagar 5,691 + Tirap 62 | Excel at 09:40 and his CSV | Matches. The Assam part is about 6.5% |
| The 25-home toy: 4,006 maps; Kites win 0, 1, 2 or 3 seats in 12, 1,352, 2,416 and 226 | Every division into five connected fives | Exact, but invented. Two separate programs agree on 4,006 |

## Claims in the talk

| Claim | Evidence | Status |
|---|---|---|
| About an eighth (slide: 13%) of Karnataka's voters are Muslim | Census 2011: 12.92% of the population | Close; population, not voters |
| The Hindu used the numbers | The article credits Gramener | Confirmed |
| "The first Muslim voter map of Karnataka" | His slide | Not checked |
| AIMIM backed the JD(S) in April 2018 | News report, 16 April | Confirmed |
| AIMIM had planned to fight 60 seats | Not found | Unconfirmed |
| "Congress is allying with AIMIM" in Maharashtra | AIMIM fought 44 seats on its own | Not so |
| About 110,000 in the postal directory | A 2013 directory lists 154,823 post offices and 19,078 PIN codes | Doesn't match; left off the page |
| Survey of India, Bhuvan and Prime Minister's Office stories | His telling | Not checked |

## Why there are 27 stripes

The seats date from the last delimitation, which used administrative units as they stood on 15 February 2004, when Karnataka had 27 districts. Its guideline was to keep assembly seats inside a district "so far as practicable". An assembly seat that sits in one district has nothing to cut, so it takes the district's average.

A trend across 27 districts says nothing about how individuals voted.

## Quotes

Three machine transcripts were compared: Gemini, YouTube's captions on the alternate upload, and Whisper. The screen settled what it could. **Nobody has listened to the quotes.** Small stumbles are trimmed, and longer cuts are marked. Neither title word turns up in any of the three.

The two questioners are not named in the recording.

## Then and now

- **Delimitation is live again.** A commission was notified on 30 December 2026, chaired by Justice Satish Chandra Sharma, with two years to finish. Boundaries will use the 2011 Census. State shares stay on the 1971 Census until 2051, and the Lok Sabha can have up to 850 seats. This was one day old when the page was written, and will date quickly.
- Reports differ on the likely number of seats (816 or 824), so the page gives only the 850 limit.
- **The code is shorter.** `geopandas.overlay` cuts the pieces, and Tobler shares out the people.
- **PIN code boundaries** were published in May 2025. One Datameet user said in May 2026 that the download was gone.
- **Repositories** moved from `gramener` to `sanand0`.

## Tests

Chromium at 1440 and 390 pixels wide, light and dark. Labs, popups, keyboard, mode switch, deep links and section jumps passed. There were no console errors, sideways scroll or axe-core violations. **YouTube playback was not proven:** its player loaded but gave no video in the automated browser, so seeking is checked only up to the page's own state.

`just build` regenerated `README.md` and the root `index.html`, then stopped because `wget` isn't installed on this machine. The remaining steps had nothing to do: the stylesheet it fetches was already there, and no slide deck was out of date.

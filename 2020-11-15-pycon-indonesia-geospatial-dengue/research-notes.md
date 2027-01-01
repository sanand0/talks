# Research and fact-check notes: Building deep learning models on geospatial data to fight dengue

Prepared 31 December 2026. Evidence, in order: the [recording](https://youtu.be/R1SskwIhBWU) and what its frames show, then the published slides, then outside sources in [links.md](links.md).

## The event and its date

**Sunday 15 November 2020, 13:50 Jakarta time (12:20 in India).** Day 2 of PyCon Indonesia 2020, held online on 14-15 November.

- The conference site puts the talk on day 2, 13:50-14:35.
- His Windows taskbar shows 15-11-2020 throughout. It reads 12:38 at video time 17:30, so the recording starts at about 12:20 in India.
- YouTube's description says "Day 2".
- The title slide says 14 November. The three sources above say otherwise. 9 January 2021 is only the upload date.
- The moderator is Lutfi Zuchri, named on screen. The first transcript had guessed "Fathur".

## The 12.8 billion

| On screen | Value | What it is |
|---|---|---|
| 21:30 | mean 9,193.34 over 561 tiles, about 5.16 million | People in all tiles, before trimming. It overcounts odd-shaped tiles, because their size is taken from a box around them |
| 29:15 "Original population" | 12,827,482,392 | Sum of `tile_population` over every 100 m square |
| 29:15 "Adjusted population" | 7,539,802,685 | The same sum after trimming to the border |
| 31:00 "Final grid population" | 3,871,610 | People shared out over the squares |

- He reads the middle two as "12.8 million" and "about 7.5 million". Three transcripts agree on "million". The commas on screen are clear.
- **Why it is so big:** each square carries its whole tile's population. The table on screen shows this: five rows, all of tile 0, each with 864.375488. Tile 0 is 2 × 1 km, so 200 squares, and adding them gives 172,875. He says at 28:06 that the tile numbers are "duplicated right across".
- **Why the result survives:** the next cell multiplies each tile's number by a square's *share* of the roofs. The shares in a tile add up to 1. The two totals are only printed.
- **This is our reading of code on the screen.** We did not have the notebook or its data, so we have not re-run it.
- World population in 2020: about 7.8 billion (UN).
- **Is 3.87 million sensible?** The tiles cover 1,065 km² on screen, against 189 km² for the city. So "Kampala" here means the wider urban area. A 2016 paper puts that at "over 4 million". The city alone had 1,507,080 people in 2014 and 1,797,722 in 2024.

## Other places where the talk and the evidence differ

- **Three months or three weeks?** At 06:36 he says planning took "something like three months". At 32:49, and on the slide, it is three weeks. Gramener's case study also says three weeks. The page uses three weeks.
- **"About 397" footprints** (27:30) is 397,567 on screen.
- **"In the hundreds every week"** (04:28). The slide's tallest bar is below 100, on an axis marked in months.
- **"All" offspring carry *Wolbachia*** (03:19). True if the mother has it. If only the father does, the eggs don't hatch.
- **750,000 deaths** are from all mosquitoes, and most are from malaria, which *Anopheles* carries. This project is about *Aedes aegypti*.
- **70% better.** He says this is accuracy, measured afterwards (33:12), and checked with small counts of people in buildings and local census data (about 41:36). No source gives the formula, so the page calls it the team's claim.
- **98%, 99%.** The slide says 98% of effort saved, the case study says over 99%. The page uses neither.
- **Where the footprints came from.** He says OpenStreetMap at 17:55 and Microsoft at 24:30. The notebook text says Microsoft's Kampala data was used, and the page follows it.
- **Ten countries, eleven names.** The map also marks New Caledonia, a French territory. None is in Africa. Kampala was a worked example; we found no sign of a release there.

## Then and now

- **Footprints:** Google's Open Buildings launched for Africa in 2021 and has 1.8 billion buildings. Microsoft now publishes a worldwide set.
- **Population:** WorldPop has building-based maps of Uganda for 2022.
- **Evidence:** the Yogyakarta trial (published June 2021) found 77% less dengue (95% interval 65-85%) and 86% fewer hospital stays.
- **Code:** `op='intersects'` in GeoPandas is now `predicate='intersects'`.
- **GPW:** the NASA contract behind it (SEDAC) ended in April 2025. The files moved to NASA Earthdata, and need a login.
- **The missing model:** he promised an anonymised version by the end of November 2020. Web and GitHub searches did not find one. It may still exist.
- NPR reported in December 2026 that the program plans its first African release, in Dakar, in 2027. We could not open the article, so the page leaves it out.

## Quotes

Every spoken quote on the page was matched by script against [transcript.md](transcript.md) and an independent Whisper large-v3-turbo transcript. Two small differences: Whisper drops "I mean" at 44:29, and hears "mess" where the other two hear "miss" at 10:58. No person listened to each quote again.

## The made-up square kilometre

The 8,000 people, the roofs, the swamp and the factory in the two map experiments are invented, and the page says so. The sharing rule is the notebook's: half by number of roofs and half by roof area. The factory overtaking every other square between 50% and 60% is a result of how we drew it.

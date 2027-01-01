# Research notes: Visualising Big Data, Flipkart slash n 2014

## The event

- **Friday 7 March 2014, Indian Institute of Science (IISc), Bengaluru.** slash n was Flipkart's technology conference.
- The event invitation gives the day and venue. A search summary of Gramener's site gives the same day; the page itself would not open.
- 1 April 2014, the date in the old `config.json` row, is the upload date.
- The host introduces Anand as Chief Data Scientist at Gramener (00:16).

## The wrong Bilaspur (our analysis)

At 12:59 Anand says nobody knows why Bilaspur, Chhattisgarh, runs hot when its surroundings are cool. He published the weather file in 2012, so we checked it: 576 districts, 1,224 months (1901 to 2002).

We removed each district's average for each month and correlated what was left. Odd months are shared by neighbours, so they work like a fingerprint.

| Row "Chattisgarh, Bilaspur" against | Correlation |
|---|---|
| Solan, Himachal Pradesh | 0.998 (highest of 575) |
| Rupnagar, Punjab | 0.990 |
| Una, Himachal Pradesh | 0.989 |
| Bilaspur, Himachal Pradesh | 0.989 |
| Korba, Chhattisgarh | 0.468 |
| Durg, Chhattisgarh | 0.398 |
| Raipur, Chhattisgarh | 0.377 |

The result holds for each half of the century, for winter and monsoon months alone, for yearly averages, and for ranks instead of values: Solan is first every time and Raipur is never in the top 300. The monthly averages are also closest to Solan's, about 0.2 degrees apart. **The row labelled Chhattisgarh holds weather from around the other Bilaspur, in Himachal Pradesh.**

What this does not settle:

- **We assume the 2014 film used this file.** It shows the same oddity in the same place, as does the 2012 talk.
- We don't know who swapped the rows, or when.
- The file has no units or source. Anand credits the weather office. India Water Portal has a set covering the same years, but we found no proof that it is the source.
- Shimoga, his second odd spot, is not out of step. It is about 16% below its neighbours all year.
- Mumbai, Mumbai Suburban, South Goa, Kasargod and Alappuzha are exactly 0.0 for the whole century. Udupi is about 24% of Hassan every month, Dakshina Kannada 33% and Uttara Kannada 55%. Blanks averaged in as zeros would do this, but that is our inference.

To repeat it, download `weather.csv` (see [links.md](links.md)) and run this with `uv run`:

```python
# /// script
# requires-python = ">=3.12"
# dependencies = ["numpy"]
# ///
import csv, numpy as np
D = {}
for r in list(csv.reader(open("weather.csv", encoding="latin-1")))[1:]:
    try: D[r[0], r[1]] = np.array([float(x) for x in r[2:]])
    except ValueError: pass
def odd(v):
    m = v.reshape(-1, 12)
    return (m - m.mean(0)).ravel()
A = {k: odd(v) for k, v in D.items() if odd(v).std() > 0}
q = "Chattisgarh", "Bilaspur"
print(len(D), "districts")
for c, k in sorted(((np.corrcoef(A[q], A[k])[0, 1], k) for k in A if k != q), reverse=True)[:6]:
    print(round(float(c), 3), k)
```

## Numbers read from the slides

- **Quiz (01:05):** 6 numbers are above 100 and 7 are below 10. Quadrant totals: top left 1,892, top right 2,487, bottom left 1,418, bottom right 3,072.
- **Birthday heatmap (28:02):** redrawn from the slide's colours, so shades are relative and there are no exact marks. The 5th, 10th, 15th, 20th and 25th are clearly lower than other days, and 1 June is the lowest. The recording never shows the chart of Indian births he describes, only US births and Tamil Nadu marks.
- **Meter lab:** the odds assume real readings end in each digit equally often. The "machine" picks random numbers. Both are illustrations, not utility data.

## Claims checked

| Said in the talk | What we found |
|---|---|
| Modakkurichi had 1,033 candidates and 88 got no votes (08:31) | Matches DT Next, 2016, which also reports 158 with one vote and 1,016 farmers protesting at the state's neglect. Sources disagree on the new deposit, so the page gives no amount |
| The Doordarshi Party stood in 298 seats in 1989 (10:04) | Wikipedia's table says 288. Zero wins is right |
| ICSE awarded only 33 distinct marks (22:05) | Reports say 33 marks between 35 and 100 were missing. The board's reply was that marks are standardised |
| Excel can hold 16 million rows | It holds 1,048,576. The questioner was right |

The Regents study (NBER w22165) estimates that about 40% of scores near the pass mark were inflated.

## What is different now

- **Meters:** India had 8.28 crore smart meters, 6.70 crore of them under the national RDSS scheme by 30 November 2026.
- **Moderation:** CBSE scrapped it in April 2017. The Delhi High Court called that "unfair and irresponsible" and ordered it kept for that year. We did not trace every later year.
- **Excel:** the row limit has not changed.
- **Invented numbers:** AI models avoid round numbers, by Anand's own 2025 tests.

## Not verified

- The utility, shop and restaurant stories are Anand's accounts. The data behind them is not public.
- "Airtel runs on DB2", the Tata split prediction and the GitHub network findings. The page doesn't use them.
- No person has listened to the quotes. Every block quote matched the words of a second machine transcript (YouTube) and a third (Whisper, on short clips), apart from trimmed stumbles.

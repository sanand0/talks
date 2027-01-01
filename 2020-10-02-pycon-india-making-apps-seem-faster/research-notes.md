# Research and fact-check notes: Making apps seem faster without optimizing

Prepared 31 December 2026. Evidence, in order: the [recording](https://youtu.be/T-t1k4uT5G0), [Anand's repository](https://github.com/sanand0/pyconindia2020), a re-run of that code, then outside sources in [links.md](links.md).

## The event and its date

**Friday 2 October 2020, 12:15 IST.** First keynote of PyCon India 2020, held online on 2-5 October.

- The programme guide and schedule give the day and the 12:15 slot.
- The repository README says 2 Oct 2020.
- His terminal shows "Fri Oct 02 12:27 PM", and a log line reads 12:27:43 at video time 12:42. So the recording starts at about 12:15.
- 2 December 2020 is only the YouTube upload date.

## What holds up

| Claim | Evidence | Status |
|---|---|---|
| The rebuilt program takes about 52 s | Log: 48.7 s for the first 15 currencies, plus an estimated 3.25 s for the last | Read from screen; last 3 s estimated |
| 16 running totals in experiment 3 | Read frame by frame from the live app, 35:03-35:21 | Matches our re-run except the Brazilian real (+0.05 on screen, +0.10 re-run), whose file he edited live |
| 13 models give 11,077 (+31); 5 models give 11,057 (+11) | Terminal at 14:32, app at 35:12, and our re-run (11,077.47 and +11.38) | Confirmed |
| Models fitted per run: 208, 13, 16, 0 | Counted from the scripts | Derived from code |
| The poll: about 180, 91, 53, 49 | Bar lengths measured against the axis at 43:24 | Our measurement, good to a vote or two |
| The 2008 demo, and Gopi's two suggestions | Anand's telling | Speaker's account |

Purchases in the data, $K: CNY 3490, MXN 2388, CAD 1403, INR 940, JPY 550, AUD 459, MYR 458, GBP 380, EUR 331, CHF 274, KRW 240, IDR 93, HKD 20, BRL 13, CZK 6, DKK 1. Total 11,046. The top three are 66% of it, the top five 79%.

**The re-run:** Python 3.8, statsmodels 0.12.0, pandas 1.1.2, all current in October 2020. Newer statsmodels scores the models differently and does not reproduce his numbers.

## Where the talk and the evidence differ

- **The finale does less work.** `forecastapp.py` tries 5 models, not 13. It takes about six seconds and gives +11, not +31. In an earlier web demo (16:04) he notices it is "processing it for fewer lags than I was expecting", but he does not say so about the finale. The page does.
- **"About $7,000" at 75%** is from the slide. The live app read +11 there.
- **"About 20%"** is how far he says the two-minute bar got. The frame shows about 12%.
- **Biggest first is not a guarantee.** At 6 of 16 currencies the total reads +23, double the final figure.
- **"4% increase"** (03:51) describes the 2008 forecast. The rebuilt data gives +0.3%. Not checkable.
- **The poll moved.** When he remarks on it (41:59) pre-computing is last. By 43:24 Prioritize is.
- **Slide dates.** One slide says "machine learning" wasn't coined in 2008, which is wrong. The page leaves this out. The 1999 date on the textbook slide goes with a picture of the third edition; the page gives no year.

## The forecast is not usable

The spreadsheets list the newest day first and the code never re-sorts them, so the "next 30 days" continues backwards past the oldest row. With rows sorted oldest first, the 5-model version gives +45. The page warns readers. The lesson about waiting is unaffected.

## Then and now

- Still true: every principle in the talk. `tqdm`, `sqlitedict` and `logging` are still available.
- Changed: the budget app and the poll form are offline. `AutoReg` behaves differently in newer versions.
- 2026 readings, labelled as ours: streaming chatbots, coding agents that list their steps, Largest Contentful Paint, and the rule "pad the promise, never the wait".

## Quotes

Every spoken quote on the page matches [transcript.md](transcript.md) and a second, independent machine transcript (Whisper small.en) made from the same audio. No person listened to each quote again. Text quoted from slides, the budget app and the terminal was read from frames or from the deck.

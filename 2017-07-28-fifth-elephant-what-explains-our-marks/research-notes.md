# Research and fact-check notes: What explains our marks?

Prepared 1 January 2027. Evidence, in order: the [recording](https://youtu.be/potAiRxUqVc) and what is readable on its screen, a public copy of the survey file, then outside sources in [links.md](links.md).

## The event and its date

**Friday 28 July 2017, The Fifth Elephant 2017, MLR Convention Centre, Whitefield, Bengaluru.** Scheduled for 10:15 to 10:35 in the Auditorium.

- The laptop's clock at 11:40 reads 28-Jul-17, 10:30 AM.
- The conference schedule gives the same day.
- 1 August 2017 is only the upload date.
- The recording is 17:35 long. It starts and stops in the middle of a sentence.

## The data

National Achievement Survey, Class VIII. Held in 2012 and published in 2014: 188,647 students in 6,722 government and aided schools.

We used a [public copy](https://github.com/erayon/National-Achievement-Survey-using-machine-learning/tree/master/dataset) with 185,348 rows and 33 states and territories. His dashboard shows the same 185,348. Each child sat about two of the four subjects, so an "average mark" is the average of the subjects that child sat.

## The spreadsheet part holds up

Maharashtra, maths:

| | Calculator | Computer |
|---|---|---|
| Yes | 33.276 | 32.20 |
| No | 30.814 | 31.99 |
| Left blank | 30.251 | the same children |

- **Calculators:** t = 3.817 and p = 0.000136, the same as on his screen. He compared users with *everyone*, users included. Against non-users, p = 0.0000018.
- 2,155 children left the calculator, computer, internet and dictionary questions all blank.
- Allowing for parents' education and jobs, books, poverty, age and gender, the 2.46-point gap falls to 1.62 (standard error 0.52).
- **Computers:** p = 0.74. Across India, users score 0.32 *lower*, p = 0.055.
- **Dictionaries**, in maths: +1.91 in Maharashtra and +1.25 across India, where calculators give +0.92.

By state, at 1 in 20:

| | Users ahead | Passes, users ahead | Passes, users behind |
|---|---|---|---|
| Calculator | 30 of 33 | 17 | 0 |
| Dictionary | 32 of 33 | 26 | 0 |
| Computer | 15 of 33 | 10 | 3 |

Coin tosses, 120 rounds: 1.64 states light up on average, and 82% of rounds light up at least one.

## Punjab: 16.8 points on eight children

Punjab has 7,320 children, 7,246 with a mark. Their mean is 40.17 and the standard deviation is 14.33.

The dashboard's 16.8 is the best group of mothers' jobs minus the worst:

- **Managers, senior officers and professionals:** 8 children, 52.77. Their marks are 76, 71, 58, 56, 53, 43, 33 and 32. Without the best one, 49.42.
- **Skilled workers:** 70 children, 35.96.

How surprising is it?

- Eight children drawn at random reach 52.77 in 0.87% of draws, about 1 in 115.
- Shuffling the jobs gives a best-minus-worst gap this wide 4 times in 1,000.
- The eight against the rest: p = 0.013 with equal variances, 0.064 with Welch's test.
- The dashboard can make 693 such tables: 21 factors in 33 states.

**So it isn't proved false.** It is one of many, picked for its size, and it rests on eight children.

With groups under 1% left out, the mother's job falls to 12th in Punjab, at 2.7. The father's job is 4.5. Without the rule it comes first in seven states: Andhra Pradesh, Gujarat, Jammu and Kashmir, Madhya Pradesh, Mizoram, Punjab and Rajasthan. With it, only in Gujarat.

**What is inferred:** that the dashboard had no minimum group size. We get its 16.8 only without one. The `autolysis` library has a 1% minimum, in its code by 2016.

## All of India

- Best minus worst: father's education 11.0, father's occupation 10.6, mother's education 10.5, mother's occupation 9.1. "Parents help more than anything else" holds.
- 735 children in the file have a mother in the top job group, 0.5%.

| Mark by TV | Never | Monthly | Weekly | Daily |
|---|---|---|---|---|
| Maths | 32.4 | 32.9 | **33.4** | 31.9 |
| Reading | 41.7 | 44.6 | 46.4 | **47.0** |
| Science | 35.0 | 36.4 | **37.0** | 36.5 |
| Social science | 37.7 | 38.2 | **38.7** | 38.4 |

| Mark by games | Never | Monthly | Weekly | Daily |
|---|---|---|---|---|
| Maths | 29.8 | 31.2 | 32.1 | **32.8** |
| Reading | 43.1 | **47.8** | 47.4 | 46.3 |
| Science | 33.0 | 35.6 | 36.8 | **37.0** |
| Social science | 35.9 | 38.3 | 38.5 | **38.8** |

## Slips and doubts

- The slide says "But in Punjab, mother's **education** matters". The screen shows her **occupation**.
- He explains the Punjab result by mothers staying at home. The group behind it are working mothers.
- He says TV once a week is good "but not for mathematics" (15:54). His slide says especially for maths, and the file agrees with the slide.
- He calls West Bengal "a matriarchal state" (16:22). It isn't usually described that way. The father's lead there, 20.6 points, compares 150 children with 430.
- He reads the p-value as the chance that the two groups are the same. That's a common misreading.
- 14:51: after "Let's assume that this is statistically significant", our transcripts disagree between "it turns out that it is" and "we don't know that it is". The page says it's unclear.
- Names starting with A in Karnataka: that exam data isn't public, so we didn't check it.
- The poultry, pharma, bank and TV examples are his own account.

## Limits of our checks

- The tests treat children as independent. Classmates aren't, so true p-values would be less extreme.
- Survey weights aren't in the public copy, so these are plain averages, like his.
- We couldn't reach NCERT's own report. The survey's size comes from the Accountability Initiative.

## Quotes

Compared across the supplied transcript, YouTube's captions and Whisper. **No person has listened to them.** One that they disagreed on (05:09, "they have" or "you have bigger problems") is paraphrased on the page.

## Outdated today

- PARAKH Rashtriya Sarvekshan replaced the survey in December 2024. It tests Classes 3, 6 and 9 and includes private schools.
- `gramener.com/nas` returned a 502 error on 31 December 2026 and 1 January 2027.
- `autolysis` was last pushed in June 2018.

## The interactives

1. **Find your own Karnataka:** real marks. Four questions, three cut-offs, 33 states. The coin tosses were made in advance, one per child, 120 times.
2. **Draw eight children:** real Punjab marks, drawn at random in the browser, so results differ each time.

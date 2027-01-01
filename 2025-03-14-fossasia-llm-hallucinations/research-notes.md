# Research and fact-check notes: Visualizing LLM Hallucinations

Prepared 31 December 2026. Evidence, in order: the [recording](https://youtu.be/yvvhfHMmRUI), [Anand's slides](https://github.com/sanand0/llmhallucinations) and [published data](https://github.com/sanand0/llmrandom), then outside sources in [links.md](links.md).

## The event and its date

**Friday 14 March 2025, about 11:15 in Bangkok.** AI track, FOSSASIA Summit, 13-15 March 2025.

- The AI track live stream began at 09:05:45 local time on 14 March. Its captions put this talk 7,794 seconds in.
- The slides repository was started at 07:19 that morning and marked complete at 11:00.
- 30 March and 18 April are only upload dates.
- We did not find the printed schedule slot.

## What holds up

| Claim | Evidence | Status |
|---|---|---|
| Claude 3 Haiku says 42 "about 98% of the time" at temperature 0 | 197 of 200 | Matches |
| At temperature 1, 42 about 21% and 47 about 15% | 43 and 31 of 200 | Matches |
| It avoids multiples of ten and repeated digits | 0 multiples of ten and 4 repeated digits in 2,200 answers. A fair draw would give about 240 and 200 | Our count |
| Pen 57%, Mic 27% and the other odds on the page | Read from the screen as he hovers | Read from screen |
| 33 of 124 words are bright red at temperature 1.5; none of 108 at temperature 0 | Background colour sampled from 1080p frames. "Bright red" means a green channel under 70, roughly under a one-in-five chance | Our measurement |
| "What's bad about Amazon?" sits closer to "What's good about Amazon?" than a paraphrase does | 0.91 against 0.78 with all-MiniLM-L6-v2; same order with bge-small-en-v1.5 | Our measurement |
| Models had reached "postgraduate-level intelligence" | He calls it his "mental notion" | Speaker's view |
| The Matrix and other ideas came from hallucinations | From a list he says an LLM helped write | Not checked |

## Was Harry Coover a chemical engineer?

No. He took a chemistry degree at Hobart and a master's and PhD in organic chemistry at Cornell, and worked as a research chemist at Eastman Kodak. The gun-sight story is real: 1942. The adhesive was recognised in 1951, so "instead produced an effective adhesive" squeezes nine years into a phrase.

At the word "Chemical", the model's own first choice was "Harry" at 95%. "Chemical" was not in its top five. Once it was written, "engineer" followed with little hesitation.

"One clear error in 33" is our judgement from standard accounts. "Celluloid" in the safety-glass entry is also bright red and loose: accounts say cellulose nitrate.

## Limits of the measurements

- Shades were sampled from compressed video. Odds are exact only for the six words he hovered over. Others are estimated from shade, using those six.
- This is one answer to one prompt. The 1-in-33 figure is not a general rate.
- The GPT-4.1 Nano and GPT-5.6 Luna numbers are from Anand's September 2026 runs, not from the talk.

## Quotes

Four machine transcribers were compared: Gemini, YouTube captions and two sizes of Whisper. The screen settled what it could. **Nobody has listened to the quotes.** The least certain:

- "chemical engineer" (15:35): Gemini heard "chemical name". YouTube and the screen say engineer.
- "I have no idea" (24:19): two transcripts agree. The rest of the sentence is unclear, so the page stops there.
- "only a correlation, not overlap" (about 25:30): YouTube and one Whisper model agree.
- "12 or 13 Harry Potter books" (07:24): only Gemini has it. The page presents it as a machine's version, not as Anand's words. The transcript marks it as doubtful.

The questioner is not named in the recording, so the page says "the questioner".

## Then and now

- Still true: hesitation is not error, similarity is not relevance, and models still have favourite numbers.
- Harder now: logprobs. OpenAI still documents them, but developers report losing them with GPT-5 models and patchy support since. These are user reports.
- Firmer now: the definition. OpenAI calls hallucinations "plausible but false statements" (September 2025), close to the questioner's first category.
- Better now: semantic entropy compares meanings across several answers. It was published nine months before the talk, which did not mention it.
- LLM judges agreed with people over 80% of the time in the 2023 study, which also found biases towards position, longer answers and their own.
- The `straive.app` demo links on the slides did not load. The GitHub Pages versions did.

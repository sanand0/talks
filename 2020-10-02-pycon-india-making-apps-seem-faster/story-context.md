# Story context: The Two-Minute Bar for a Twenty-Second Job

[Keynote, 44 min](https://youtu.be/T-t1k4uT5G0), S Anand, PyCon India (online), 2 October 2020. Evidence in [research-notes.md](research-notes.md), sources in [links.md](links.md).

## The angle

A progress bar that was wrong on purpose. Anand's budget app needed 10 to 20 seconds, but told people it could take two minutes, with a bar paced to match. It finished early and people were pleasantly surprised. That one trick holds the whole talk: **the time a program takes and the time it feels like are two different things, and you can work on either one.**

The second turn is the ending. He calls it "without optimizing", but two of his four tricks do cut work, and the finale quietly runs fewer models and gets a different answer. Changing the order did not change the answer. Cutting work did.

## Scenes

| Time | Scene | Role |
|---|---|---|
| 00:29-05:48 | 2008. Gopi asks what next month will cost. The program works, and the screen is blank | Cold open |
| 05:48-09:32 | The textbook, PURPLE, and an apology for teaching it in the wrong order | The idea |
| 09:32-19:50 | `print`, then `logging`, then `tqdm`, then WebSockets | Update: is it alive, how long is left |
| 19:50-21:57 | The two-minute bar: "This is a hack" | The title scene |
| 21:57-30:38 | Save as you go; the live edit to the Brazilian real; Gopi on files that change midday | Recover |
| 30:38-33:03 | Gopi: why find the best model again every day? | Pre-compute |
| 33:03-37:53 | Alphabetical order gives way to biggest first; the panda app | Prioritize, the payoff |
| 37:53-39:17 | The four, together | Close |
| 39:17-43:27 | The live poll. Prioritize ends last | Coda |

## Interactions

1. **How long was that?** The same 12-second job behind four screens. The reader says how long each one felt, and only then sees the real time.
2. **What should the bar promise?** Set the promise for a 20-second job and watch the bar.
3. **When would you walk away?** His 16 real results in two orders. Stop when you have seen enough.

The page also plays the trick on its reader. It promises "up to 20 minutes", then shows how long they really took.

## Look

A job that is running: every section opens with a tqdm-style bar. Purple is his mnemonic, orange is progress. Terminals stay dark in both themes.

## Decisions made without asking

- **Main video:** Python India's upload, as the queue asked. It is the official one.
- **Catalogue:** this video had no row in `config.json`; only Anand's 2025 copy did. That row was left alone and a new one added here, so the talk now appears twice until someone merges them.
- **Comic:** third version used, after the two regenerations allowed.
- **Left out:** the machine-learning date slide, the crash visible at about 31:40, and all frames from the poll spreadsheet.

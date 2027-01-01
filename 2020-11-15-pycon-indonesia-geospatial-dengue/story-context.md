# Story context: Count the Roofs

[Talk, 46 min](https://youtu.be/R1SskwIhBWU), Anand S, PyCon Indonesia (online), 15 November 2020. Evidence in [research-notes.md](research-notes.md), sources in [links.md](links.md).

## The angle

To stop dengue you release more mosquitoes, and the hard part isn't the biology. It's the address. Nobody could say where people live to within 100 metres, so Anand's team found a stand-in that a satellite can see: roofs.

The twist is on his own screen. The notebook prints a population of 12.8 billion for Kampala and he reads it as million. The final answer is right. The check that would have caught it is the one he recommends in question time.

The second turn is the missing part. The title promises deep learning and he can't show it, because the pictures were licensed. For Kampala he didn't need it: somebody had already run a model and given away the results.

## Scenes

| Time | Scene | Role |
|---|---|---|
| 01:09-01:50 | Sharks against mosquitoes | Cold open |
| 02:31-04:32 | *Wolbachia*, and Queensland | It works |
| 04:45-06:36 | Where to release; "you can't iterate on it" | The problem |
| 16:47-17:40 | The square whose centre is outside the city | Why precision matters |
| 07:30-08:10, 19:35-22:00 | One number per square kilometre; density against total | What the best map hides |
| 24:25-28:30 | Roofs, and the spatial join | The idea |
| 28:06-31:00 | "Duplicated right across", then 12.8 "million" | The twist |
| 29:49-31:20 | People per house, or per square foot? | The honest guess |
| 31:33-34:30 | Three weeks to two hours; ten countries | The result |
| 10:30-11:10, 42:10 | The part he couldn't show; "outdated pretty soon" | The second turn |
| 38:42-39:36 | Triangulation | Closes the twist |
| 43:56-45:50 | Join, don't start; DataMeet | Close |

## Interactions

1. **Place five releases.** One number for a square kilometre, then the roofs appear and the reader sees how many people they really reached.
2. **Which one is Kampala?** The notebook's three totals, then why a repeated column can't be added up. Real numbers from the screen.
3. **Move the split.** Count the roofs or measure them. A little past his setting, an empty factory becomes the first place to release.

## Look

A mosquito net over a city at dusk. The net is the grid, rust red is roofs, lamp yellow is people. A bracket beside each heading shrinks as the story zooms in, from the planet to one roof. It is a cue, not a scale.

## Decisions made without asking

- **Date:** 15 November, although the title slide says 14.
- **Main video:** Bandung Python's upload, as the queue asked.
- **Catalogue:** that video had no row in `config.json`; only Anand's 2025 copy did. That row was left alone and a new one added, as was done for the PyCon India 2020 keynote. The talk appears twice until someone merges them.
- **The 12.8 billion** is told plainly, because it teaches something and does no harm to the result. If Anand would rather not lead with it, the last sentence of the introduction, the comic's panels 6 and 7 and the social description also mention it.
- **Comic:** first version used.
- **Left out:** the 98% and 50% figures, the Mapbox question, how often to update population data, and a frame showing e-mail addresses.

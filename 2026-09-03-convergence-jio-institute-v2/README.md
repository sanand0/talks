# Talk at Convergence, Jio Institute

How this page was made, 25 Dec 2026.

- Source talk: https://talks.s-anand.net/2026-09-03-convergence-jio-institute/ (transcript.md, opus audio, YouTube captions for timings)
- Images: Codex CLI's built-in `image_gen`, one call per image. `elephants` was made first, then attached to every other call as the style and character reference.
- Convert: `avifenc -q 29 -s 0 x.png images/x.avif` (`-q 32` for `hero`, `kitebg` and `luggage`)
- Audio: streamed from the original talk's GitHub release.

## Picking the story

The brief was to take a talk, keep the spoken words, and add images that make the narrative vivid. I looked for a talk that was:

- **Short.** About 2,500 words and 15 minutes. Most recent talks run to 8,000-20,000 words and would need heavy cutting, which means losing the spoken words.
- **Abstract.** Verification, trust, delegation and depreciating skills have no natural picture, so an image adds the most.
- **One voice, one arc.** You can't check everything → ways to check → how much to delegate → it keeps moving → delegate maximally.

I read three short ones in full:

- **Jio Institute** (3 Sep 2026): picked. It meets all three tests.
- **The Dinner Table Theory of AI Skills** (22 Apr 2026): already an article about a conversation, not a talk transcript.
- **Design in the Age of Infinite Generativity** (21 Mar 2026): already full of images, and they are the evidence. Metaphors would compete with them.

## From talk to scenes

1. **Split the talk by idea**, not by paragraph or time. This gave 19 scenes of 35-195 words each, most under 120.
2. **Edit lightly.** Cut false starts, repetition and "as you can see here". Keep the order and the phrasing. The large type in each scene is a sentence from the talk, not a headline written for the page.
3. **Find one physical situation per idea** that behaves like the idea. "Run it, don't read it" became elephants crossing a bridge while the blueprints lie discarded. Showing the _failure_ is often funnier and clearer: "define the test first" became a robot painting bullseyes around arrows that have already landed.
4. **Use code when the idea is a change or a quantity.** Work piling up, errors falling as models are added, letting out string, 1 graduate vs 100, a shrinking sandwich filling. These are canvas, SVG or CSS. The kite is an SVG over a generated background.
5. **Check facts against the recording and the source data.** The captions and the evaluation repo caught two wrong model names in the transcript, and the survey data caught "majority" (it was 35 of 88).

## Design

- **Look:** South Indian matchbox labels. They suit an Indian speaker and institute, and they are built to be read at a glance. Five flat inks keep 17 separate images looking like one set.
- **Cast:** the same human (red kurta) and machine (tin wind-up robot) in every scene, so the pictures tell one story: how the two get along.
- **Thread:** the kite. It opens the page, explains delegation in the middle, and crashes usefully at the end.
- **Page:** each scene's background is close to its picture's ground colour, so the art runs into the page. Type is Rozha One and Eczar, both designed for Devanagari as well as Latin. Fonts are bundled, not linked.

## Generating the images

- **Tool:** Codex CLI 0.179.0 on a ChatGPT Plus plan, using its built-in `image_gen` tool. No API key and no direct API call.
- **Model:** `gpt-6-luna` at low reasoning effort ran the tool. Codex doesn't report which image model or quality `image_gen` used.
- **Output:** 17 PNGs at 1536×1024, 3-4 MB each. Each took about 75 seconds or more. The 16 after the pilot took about 5 minutes, 8 at a time.
- **Cost:** nothing beyond the plan, and about 1% of the weekly allowance. The API equivalent is roughly $0.70-$2.80.
- **Yield:** one attempt per scene, and all 17 were used.

**Reference image.** I made `elephants` first, from text alone, to test the style. It was then attached to all 16 other prompts with "style and character reference, do not copy its scene". That one image did more for consistency than the wording did. To extend this set, convert `images/elephants.avif` to PNG and attach it.

**Code.** `style.txt` holds the instructions and the style prompt below. `scenes.tsv` has one `name<TAB>scene` line per image.

```bash
gen() {
  { cat style.txt; echo "SCENE: $2"; echo "OUTPUT: ./$1.png"; } |
    timeout 560 codex exec --skip-git-repo-check -s workspace-write \
      -c model_reasoning_effort=low -i elephants.png - > "$1.log" 2>&1
  [ -s "$1.png" ] && echo "ok $1" || echo "FAIL $1"
}
export -f gen

# Eight at a time
while IFS=$'\t' read -r name scene; do printf '%s\0%s\0' "$name" "$scene"; done < scenes.tsv |
  xargs -0 -n2 -P8 bash -c 'gen "$1" "$2"' _

# Compress: about 1 minute per image at speed 0, so run in parallel
ls *.png | xargs -P9 -I{} sh -c 'avifenc -q 29 -s 0 -j 2 {} images/$(basename {} .png).avif'
```

If a run reports `FAIL`, look in `~/.codex/generated_images/<session-id>/` before re-running. `trapeze` had been generated but not copied.

`style.txt` starts with these instructions, followed by the style prompt:

> Use the built-in image_gen tool to generate exactly ONE image. The attached image is the STYLE AND CHARACTER REFERENCE (do not copy its scene). Then copy the result to the output path given at the end. No other work, no commentary.

## Making more of these

**Keep in mind**

- **Pick the talk first.** If the talk's own slides, charts or demos are the evidence, show those instead.
- **Test the metaphor without the caption.** If a reader can't connect picture and sentence in two seconds, change the metaphor, not the rendering.
- **The metaphor must fail the way the idea fails.** Ice melts whether or not you polish it, and so does the value of a skill. A picture that only shares a mood is decoration.
- **One idea per image.** Name who is where, what is big, what is small, and what is empty. Ask for empty space where text or an SVG will go.
- **Ban text in images.** Put words in HTML, where they can be edited, searched and translated.
- **Pilot one image**, settle the style, then run the batch. View all the images together on one contact sheet to spot the odd one out.
- **Show images whole.** The two characters are often at opposite corners, so cropping to fill a column loses the point.
- **Look at each result before writing its alt text.** The model adds things. A person greeting the robot appeared in `frieze` unasked.
- **Limit the toys.** Use one only where the reader's action _is_ the idea, and keep the page readable without touching any.
- **Keep the voice.** "Hear this" lets readers check the edit against the recording. Captions give the start times.

**Variations to consider**

- **Style from the subject.** Railway posters for logistics, botanical plates for taxonomy, blueprints for engineering, Amar Chitra Katha for a story with characters, miniature paintings for strategy. Don't reuse matchbox labels by default.
- **One metaphor, many views.** Set the whole talk in one place, such as a ship, a kitchen or a city, and move through it. More memorable, but harder to sustain.
- **One evolving picture.** A single large illustration that changes as you scroll, for a talk that builds one argument.
- **Real photographs.** Archival or stock images when the point is "this really happened". `frieze` could have used real seals and tally sticks.
- **Motion.** Short loops for ideas about process, such as the hose or the melting ice.
- **Longer talks.** Illustrate only the 8-12 turning points, or make one page per chapter.
- **Slides.** The same pictures, full-screen with one line each, would work as the deck for giving the talk again.
- **Before the talk.** Draft the metaphors while preparing. A good one may change what you say.

## Style prompt

STYLE: vintage South Indian matchbox-label / 1950s offset-litho poster illustration exactly like the reference. Flat ink areas, bold shapes, thick-thin black keyline, visible halftone grain, slight misregistration. Strictly limited inks: turmeric yellow, vermilion red, deep peacock teal, ink black, unprinted warm off-white. No photorealism, no 3D. Absolutely NO text, letters, numbers, borders, frames or logos anywhere. Bleeds off all edges.
CHARACTERS as in the reference: THE HUMAN - small person in plain vermilion kurta, off-white trousers, short black hair. THE MACHINE - peacock-teal boxy wind-up tin robot, brass-yellow key in its back, round yellow lamp eyes; friendly, tireless.
The idea must read instantly at a glance: one dominant visual idea, dramatic scale, uncluttered.

## Scenes

- **elephants**: Testing a bridge by using it rather than reading its blueprints. A spindly new arched bridge spans a deep gorge. A procession of six huge decorated Indian elephants marches across it. On the near cliff, THE HUMAN sits relaxed in a folding chair with a cup of tea, back turned on a big discarded heap of rolled blueprints, watching the bridge. THE MACHINE stands beside, proudly waving the next elephant on. Flat turmeric-yellow sky filling the top third. Dramatic scale: elephants enormous, bridge thin. Read instantly at a glance.
- **hero**: Landscape 3:2. THE HUMAN, tiny, stands on a flat terracotta rooftop at the bottom right, leaning back, flying an ENORMOUS diamond kite high in the upper right whose shape and face are THE MACHINE's (teal robot kite, long red-and-white tail), on one long thin curved string from a wooden spool. Low crowded Indian old-city rooftops along the bottom. The whole left half is empty flat vermilion red sky, with nothing in it (headline space).
- **pile**: Landscape 3:2, turmeric-yellow background. THE MACHINE at top left cheerfully cranks a printing press that pours out a colossal avalanche of paper sheets, a mountain filling most of the picture. At the foot of the avalanche, at the lower right, tiny THE HUMAN at a tiny wooden desk, exhausted and wide-eyed, holding up one small rubber stamp as the wave of paper is about to break over them.
- **portrait**: Landscape 3:2, deep teal background. THE HUMAN sits stiffly on a stool posing for a portrait. THE MACHINE, wearing a beret, stands at an easel painting. Heaps of opened letters and envelopes around the robot's feet; it consults one letter while painting. The canvas faces us and shows, surprisingly, THE HUMAN caught in the act of peering through a huge magnifying glass, not the pose they are holding. Subject looks round, startled at being seen so well.
- **trapeze**: Landscape 3:2, black night circus tent with vermilion and off-white striped canopy and a yellow spotlight. Two trapeze artists at the instant of the catch, high above the ground: THE HUMAN flying through the air with outstretched arms, and THE MACHINE hanging upside-down by its knees from the other trapeze, gripping both of the human's wrists. Huge empty drop below, no net, tiny crowd. Tension and trust.
- **haystack**: Landscape 3:2, vermilion red sky. A gigantic golden haystack shaped like a hill. Many small teal triangular flags on pins are planted all over it, each with a taut thin black string running down to one single straw held by THE MACHINE's neat little row of pegs at the front. THE HUMAN, relaxed, simply walks along the row checking each straw with a lantern instead of digging in the haystack.
- **lighthouses**: Landscape 3:2, black night sea with stylised off-white and teal waves. Three lighthouses on three separate rocky headlands (left, right, and far back centre), each throwing one strong flat turmeric-yellow beam. The three beams cross at exactly one point, where a tiny boat with THE HUMAN standing in it is brightly lit. Everything else dark.
- **archer**: Landscape 3:2, off-white plaster barn wall. Many arrows are stuck at random all over the wall. THE MACHINE on a ladder with a paint pot is proudly painting a perfect red-and-yellow bullseye AROUND an arrow already stuck in the wall; several other arrows already have fresh dripping bullseyes painted around them perfectly centred. THE HUMAN stands at the foot holding a bow, arms folded, one eyebrow raised, unconvinced.
- **frieze**: Very wide panoramic frieze, landscape 3:2 with a single continuous horizontal procession, teal background. Left to right, a queue of the ways people have kept watch on unreliable people through history: an ancient Mesopotamian scribe pressing a cylinder seal onto clay; two medieval merchants holding the two matching halves of a split wooden tally stick; two guards each turning their own key in one great iron chest with two locks; an auditor with a ledger and an oil lamp; and at the far right end THE MACHINE, politely joining the end of the same queue, holding its cap. Figures large, full height.
- **hose**: Landscape 3:2, turmeric-yellow background. A single very long teal garden hose loops across the whole picture. THE HUMAN on the left has just proudly straightened a kink in the hose with both hands, but in the same hose further along to the right a new big kink has popped up with the hose bulging hugely before it, and beyond that another faint kink waiting. THE MACHINE at the tap keeps turning the water on. A single drop falls from the far end onto a thirsty plant.
- **luggage**: Landscape 3:2, vermilion red background. THE MACHINE as an Indian railway porter carries an absurdly tall teetering tower of trunks, typewriters, ledgers, telephones and abacuses on its head, towering off the top of the picture. Beside it THE HUMAN walks along unburdened, carefully cradling in both hands just one small thing: a glowing yellow oil lamp.
- **kitebg**: Landscape 3:2. Large, completely empty flat turmeric-yellow sky filling the top 75 percent, with NO kite, NO string, NO birds, NO clouds, NO sun. Along the bottom, a low band of Indian old-city rooftops in teal, off-white and red with laundry and water tanks. At bottom left, on a rooftop, THE HUMAN seen from behind three-quarters, standing, holding a wooden kite spool up in raised hands at about 20 percent from the left and 72 percent down, looking up toward the upper right empty sky. No string attached to the spool. No robot in this picture.
- **postbox**: Landscape 3:2, deep teal background. A big round red Indian pillar postbox. THE MACHINE stands frozen, holding a sealed white envelope exactly halfway into the slot, head turned back looking over its shoulder with wide lamp eyes, waiting for permission. In the foreground right, large, THE HUMAN sits in an armchair with one finger raised: wait.
- **bazaar**: Landscape 3:2, vermilion red and yellow Indian bazaar. THE MACHINE strides happily out into the crowded market alone, with THE HUMAN's giant ring of house keys on one arm and an open wallet with blank cards in its hand, arms full of purchases. In the foreground left, THE HUMAN peeps nervously between their fingers from behind a doorway, pockets turned inside out.
- **ice**: Landscape 3:2, turmeric-yellow background with an enormous vermilion sun. A row of trophies and busts on a long shelf, all sculpted in ice (off-white and pale teal), each at a further stage of melting from left to right, the last ones only puddles. THE HUMAN lovingly polishes the newest, finest ice trophy with a cloth, not noticing it has begun to drip. Water pools on the floor.
- **gumball**: Landscape 3:2, deep teal background. A giant red vintage gumball machine whose glass globe is packed full of tiny graduates wearing black mortarboard caps and gowns, each in a round clear capsule. THE HUMAN puts a single small coin in the slot, and a great flood of capsules with little graduates spills out of the chute and rolls over the floor all around their feet. THE HUMAN is astonished.
- **finale**: Landscape 3:2, warm turmeric-yellow dawn sky. Dozens of robot-faced teal and red diamond kites fly high over an Indian old city, strings loose. A few have crashed: one is tangled in a bare black tree, one lies torn on a rooftop in the foreground. THE HUMAN, in the foreground, kneels happily beside the fallen kite with a small notebook and pencil, studying where it tore, back to all the successful kites.

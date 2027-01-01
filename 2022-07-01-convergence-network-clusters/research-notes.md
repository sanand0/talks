# Research notes: Exploring Network Clusters

## Event and date

The closing keynote at Convergence 2022, "The Flipkart Data Science Conference". Shaurya, from the host team, introduces Anand S, co-founder of Gramener. The audience is in a hall. Anand is on a video call.

| Date | What | Source |
|---|---|---|
| **1 Jul 2022** | **Event date, used for this folder** | The video's description: "1 Jul 2022" |
| 1 Jul 2022 | Notebooks saved at 08:32 and the code committed until 13:23 IST | His `actornetwork` repository |
| 7 Jul 2022 | Upload | YouTube |

- The backdrop at 00:30 shows the conference name and the year.
- **Not known:** the start time, the city and the venue. We found no public event page.
- 5 views when fetched. The other two versions of this talk are earlier and have their own rows.

## Claims checked

| Claim | What we found | Status |
|---|---|---|
| Chinese actors act with each other 98.2% of the time (39:39) | Same in the notebook and the map's data | Holds |
| Filipinos act outside "two out of every thousand times" (45:05) | 0.193% is with Hollywood alone. All work outside the group: 0.74%, of which 0.68% is with the other 29 groups on the map. Turkish is next, at 0.86% | Right group, low figure |
| Harder to reach Hollywood from its porn industry than from Brazil or Russia (43:20) | Porn 0.894%, Brazil 1.202%, Russia 0.695%. Russia joined the map through Poland, at 0.897% | Half right |
| Sobhan Babu is "a Malayalam actor or a Kannada actor" (20:15) | A star of Telugu films | Wrong language |
| Nothing beats Louvain for this (26:25) | Leiden (2019) fixes a known fault in it. His library, scikit-network, added Leiden on 29 Mar 2024 | Dated |
| Adoor Bhasi and Bahadur: the most films together | 192 in the notebook. Next: Matsunosuke Onoe and Kijaku Otani, 146 | Holds in his data |
| 642,519 actors | In the notebook, with a modularity of 90.7% | Holds |
| Nello Nayo is Filipino | IMDb lists *Iginuhit sa buhangin* (1965) | Holds |
| Govinda turned down *Avatar* | Rests only on his own account, on television in July 2019 | His account |

## Two versions of the data

The notebook on screen has 84,220 actors in the Hollywood group. The file behind the map has 87,869, which matches his posts from December 2021 and January 2022. So the map is probably from an older run. Spain is with Mexico on the map and with Italy in the notebook. The page uses the map's file for the map, and the notebook for everything else.

**What a percentage means:** the share of one group's co-star pairings that are with another group. IMDb's file lists only the main cast, so small parts are missing.

The map uses the larger of the two directions. Iranian actors work with Turkish actors 0.50% of the time, but Turkish with Iranian only 0.18%.

## Then and now

| | July 2022 | Since |
|---|---|---|
| Best grouping method | Louvain | Leiden is the usual first choice, and is in the same library |
| *Calvin and Hobbes* network | "I haven't done a network analysis … which I mean to" | March 2026: a map of the strips by meaning, made with AI embeddings. Not a network |
| Path through close colleagues | He didn't know a method offhand | NetworkX's `weight` option does it. This is our suggestion |
| The groups | As in 2021-22 | Not rerun on today's IMDb data |

**Small worlds:** Watts and Strogatz used film actors in 1998. 225,226 actors, 3.65 links apart on average, clustering 0.79 against 0.00027 at random. The page's "about 2,900 times" is 0.79 ÷ 0.00027.

## Quotes

The page's quotes were compared with three machine readings: the Gemini transcript, YouTube's captions and Whisper large-v3-turbo. Six doubtful clips were re-read by two Whisper models. **Nobody listened by ear.**

| Time | What we found |
|---|---|
| 14:18 | "This is **the** trouble with live demos": Gemini and the captions. Whisper hears "a trouble" |
| 20:15 | "a **Malayalam** actor": only Gemini hears the word clearly. The others garble it |
| 25:37 | "Gandhimathi": garbled by Whisper and the captions. The name is on screen earlier. All three have four "someone"s |
| 45:05 | "outside of Filipino **films**": garbled in the captions and the first Whisper run, clear in the re-read |
| 55:43 | "our team just completely **get** stopped": transcript corrected to match the other two |

Names fixed from the screen: Nello Nayo, Sobhan Babu, Pei-Pei Cheng, Matsunosuke Onoe.

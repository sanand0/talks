# Transcript: Visualizing LLM Hallucinations, FOSSASIA Summit 2025

<!--
Source: https://youtu.be/yvvhfHMmRUI (25:53), recorded 14 March 2025, uploaded by FOSSASIA on 30 March 2025.
Made: automated transcript (Gemini) of the video's audio, then corrected in December 2026 against YouTube's
automatic captions, three Whisper models, the slides and what is visible on screen. No human listened to the recording.
Timestamps are the video's own. Its first 31 seconds are silent and the sound breaks up until 00:40.
[Square brackets] mark unclear words and editorial notes. Fillers and false starts are lightly trimmed.
The questioner and the host are not named or shown in the recording.
-->

_The recording is silent for its first half-minute, over the title slide and a slide that asks “What's an LLM psychologist?” and answers “I research how LLMs think.” The sound settles at 00:40, mid-sentence._

**Anand:** [00:40] These are more human characteristics, but they aren't exactly human-like. And Simon Willison put it quite well. He said, "One way to think about this is imagine that aliens came to us and gave us a copy of their intelligence a few years ago. And since then, we've been poking around, trying to find out how these things work."

[01:02] They make mistakes, and they make mistakes that are very different from computers. They make mistakes that are very different from humans. And we are learning a bit about them.

[01:14] One of the things that we see is that they have biases. And these biases are not very different from the kinds of biases humans express, obviously because they've been trained on human data.

[01:27] So, for instance, if you ask them to guess a random number, "Pick a random number from 0 to 100 and write only the number, nothing else." Then the kind of output that you get looks like this. Every time you try it, it guesses a number, and keep counting the numbers, and a few numbers bubble up a lot more than others. And you know which numbers are going to bubble up. And you know why it's going to bubble up, of course. Clearly, the people that trained this—this is Claude 3, Claude 3 Haiku—and, yeah, [they] love Douglas Adams. For those who may not be aware, just check out Douglas Adams and the number 42. [partly unclear]

[02:12] But there are several other biases that we'll find. There are no single-digit numbers. There are no numbers in the 90s. You won't find any guess of a number that ends with zero, so no 10, 20, 30, 40. You'll almost never find a number with repeated digits: 11, 22, 33. These are the kinds of numbers humans avoid as well when guessing.

[02:37] And this is not the only model that does it. If we look at how GPT-3.5 Turbo guesses: 37, 47, 57, 72, 73, 74, 87. Preference for sevens.

[02:51] Now, this is a preference that varies based on temperature as well. Let me re-run this, except the graph on top shows the guesses that it's making at different temperature parameters. You can tell a model, "I want you to guess a little more randomly or less randomly." More randomly is higher temperature; less randomly is lower temperature. And when it guesses with very low randomness, or put another way, if you say, "Think of the first number that comes to your mind and tell me what that random number is," then in the case of Claude 3 Haiku, that number is almost always 42, with barely any exceptions. Let me just jump straight to the end of this one. Stopping the animation. And pause it. Yeah, I should pause it. And, right.

[03:45] So, with, close to 90, yeah, about 98% of the time, it guesses 42. And small chance, about 1.5% of the time, that it comes up with 47. But if you increase the temperature to as high as 1, which means guess a lot more randomly, it still guesses 42 a lot, about 21% of the time. But it guesses 47 about 15% of the time, and so on. So there's a wider distribution if you nudge it towards more randomness, but only slightly wider. It's still very human in its biases.

[04:24] Classic biases that you can see: multiples of two slightly less common, multiples of five a lot less common, multiples of 10 almost never there, and multiples of 11 very unlikely.

[04:42] So if they're going to exhibit these kinds of biases even when we tell them to guess random numbers, how much can we trust them to be objective? Not very, perhaps.

[04:55] Having said that, the quality of these models is improving. They are getting much better at following instructions. And one of the ways in which we measure model quality is through an Elo score. The LMSYS leaderboard is generally considered the most—well, [one of the] most popular ways of checking the quality of a model. What that allows us to do, once it loads, is it gives us two models, Model A and Model B, without telling us which model it is. And we could ask it, let's say, a quick question. When was the Battle of Hastings?

[05:40] A simple objective question that no model is likely to get wrong these days. But on the left, we have an answer that's somewhat detailed, telling me about the Battle of Hastings; another that just gives me the answer. Quick show of hands: how many people prefer Model A on the left? [Counts hands.] How many people prefer Model B on the right side? Clear majority. So this group likes B. And then it tells us that B is Gemini 2.0 Flash 001, a very new model, whereas this is cohort-chowder. Who knows? It might be an even more secret model.

[06:22] And this vote goes into the mix along with about 3 million other votes. And based on that, they've computed a ranking almost exactly like how chess players compute their Elo score. So somebody at, say, 2,400, 2,500, it's Grandmaster-level. Somebody at around 900 is a beginner player. And we have models today that are at the 1,400, 1,300 level in terms of the Elo score, which means they're pretty good.

[06:53] My mental notion of these is that today we have roughly a postgraduate-level intelligence in these models, whereas about a year ago, it was more like high school-level intelligence. And this has steadily been improving over time.

[07:12] So if we start plotting from, let's say, March 2023, the quality—that is the Elo score on the y-axis—and the cost per million tokens on the x-axis. So a million tokens is approximately all the [Harry Potter books] put together, or the [King James Bible]. [unclear] You take all of that and send it. How much time—how much money does it cost to process it? $1, $10, 1 cent?

[07:41] So in March 2023—there weren't that many models: Claude 1, Claude 1 Instant, GPT-3.5 Turbo. There were a few more, but these were the ones that provided the APIs with a known cost and benchmark quality. But that improved over time. And what you see is that about a year ago, in March 2024, we had a frontier of sorts. Some models like Claude 3 Haiku had emerged, which were clearly ahead of the rest in terms of the trade-off. It kind of stands out a bit on the top-left, meaning they're cheaper for the kind of quality that they have compared to most similar ones.

[08:25] The ones in green are what I call the frontier models in the sense that there's no model that's both better and cheaper than them. Some models like, let's say, Gemini Pro's API, at that time, there was no reason why you would use that model at launch because Claude 3 Haiku was cheaper and better. So why bother?

[08:49] And this frontier has been steadily improving. So another big burst was when Gemini—[GPT-]4o mini came and pushed the needle. DeepSeek-V3 pushed the needle further, and DeepSeek-R1 pushed it even more. Of course, on the right side, we have quality steadily improving, currently GPT—at least as of last week, and who knows, it's changed—but GPT-4.5 Preview is pretty close to the top. Grok 3 is probably on or perhaps even higher than that.

[09:20] So the quality has been improving to the point where these hallucinations are becoming less and less of an issue. A fair bit of what you see today may become irrelevant soon, or not, because there are various reasons for hallucinations.

[09:35] But even if hallucinations were present and weren't reducing, hallucinations are not always bad. There are several things that—good things that have come out of hallucinations, several innovations. I'm sure you've heard the story of how penicillin was actually a mistake; Post-it notes, pacemakers, microwave ovens, psychedelic rock, the script of The Matrix. And these came out of—in some cases, literally—hallucinations.

[10:04] So from a creativity perspective, from a serendipity perspective, from a discovery, randomness perspective, hallucinations can be good things, as long as we know what we want and we're choosing it consciously. So do keep in mind that we don't always want to eliminate hallucinations. We just want to make sure we know we are hallucinating consciously.

[10:26] So if we do want to minimize hallucinations, what do we do? I use three approaches for this. The first is using logprobs, the second is using embeddings, and the third is using another LLM as a judge. Let's walk through each of these.

[10:46] When an LLM generates the next word, it guesses what that word might be. The technical term is token, but I'm going to say words. And the way it does it is kind of like a dog laying the track for the train that it's riding on. So it guesses the next word, guesses the next, guesses the next word, and it keeps guessing as it goes along.

[11:08] Not very different from how we think and speak. We just start speaking and think about what the next word should be. I keep saying "we," but I really should say "I." And we're just making it up as we go along, based on our experience. LLMs are not very different.

[11:27] The good thing is we can inspect LLMs a little more closely. For example, OpenAI provides us an API, and as part of that API, we have the option of enabling a parameter called logprobs. When we enable that—so if you say "logprobs: true" and "Give me the top five logprobs"—it will, at every word, tell us what are the next—what are the top five choices that it's thinking about and give us the probabilities of each one of those.

[12:04] Often, it takes the highest probability result, but not always. Sometimes, you can ask it to take something with a slightly lower probability. Why might we want it to do that? For variety, for creativity. The top choice may not always be the right thing.

[12:20] Let's see this in action. What I'm going to do is take you to a simple interface that I have where I'm going to ask it to concisely list five inventions created by human error or hallucinations. This is, in fact, the prompt that I used to create the earlier list that had penicillin, Post-it notes, and stuff like that.

[12:44] I'm going to ask this of GPT-4o-mini, but we are not limited to the OpenAI models. Several models provide the logprobs. Ollama, which some of you have tried earlier, provides an interface where you can get the logprobs as well, in many cases.

[12:58] And there's a temperature setting. A temperature setting of zero says, "Always pick—pretty much always pick the first choice, or the highest probability." If I submit that, then it's guessing, and we also highlight it in red the probability.

[13:19] So for instance, let's take, let's take penicillin. When it started guessing, it thought, "Maybe I'll say Pen-" something. That was a 57% chance. But it said, "Maybe I should start with Mic-, going towards microwave ovens perhaps," 27% chance. "Post"—so that was probably going towards Post-it notes, 9% chance. "Vel"—that's probably going to [Velcro]. I don't know what the last one, "V", was going towards. [unclear] But it was thinking about what should I say, and in its mind, these were the first five things that popped up, and it picked the first, and it's always picking the first.

[13:58] But after it said "Pen," it had no doubt that it should continue with "icillin"—or "ic", there's a tiny chance that it could have said "icide", "penicide", whatever that means. It's probably seen that in a few typos. [partly unclear]

[14:15] So it didn't have any doubt here. It didn't have much doubt when it wanted to begin with "discovered." But it wasn't entirely sure if it should use the word "realized," or "noticed," or "found." That's kind of helpful because I know where it's unsure, and can double down on that.

[14:34] In fact, if I increase the temperature—so let's set it to something like 1.5 and submit—two things happen. At this point, it's no longer picking its top choice. It's picking stuff from way below. And you'll see that many of these are a lot less likely.

[14:52] So for instance, penicillin, "Discovering antibiotics started..." So it thought it should begin with this, and it did go with that. Okay, no, sorry. It instead said "Discover[ing]", which is not such a big deal. That "accidentally"—it wasn't really sure if it was accidental or not. So that's something that I may want to double-click on, and see if it is in fact reliable information or not. "Realizing," okay. "Leading, realizing"—was that actually a realization? Let's try one more attempt at this to see if I can get crazy hallucinations at a temperature of 1.5.

[15:32] [1.5. Maybe not.] Maybe that's okay. Okay, Super Glue. Now, it isn't really sure if it should have begun with Harry Coover or chemical engineer. So, was Harry Coover actually a chemical engineer or not? Something worth checking.

[15:47] This is one quick-and-dirty way of exploring whether LLMs are confident of their result or not. There is a metric called Seq, S-E-Q, sequence logprobs, which is roughly taking the average of these logprobs. And that tells you to what extent the LLM is sure of what it said, crudely speaking. It does not translate to meaningful information always. The fact that it said something with less confidence does not mean that it's wrong, but it's a place to start looking.

[16:22] There's another way in which we can use LLMs for hallucination detection. LLMs are also great at creating embeddings. Embeddings are a way of quantifying a piece of text. Given text, you can convert them into a vector of numbers, with the interesting characteristic that if two vectors are very close to each other, they mean something very similar. If they're far away, they mean something less similar.

[16:51] Now, one of the places where we want to detect hallucinations is: I ask a question. Is it giving me a relevant response? And if the response has very little similarity to the question, that's probably an indication that it's off. Or I could generate some sample answers, and if the response is again very far away from my sample answers, something's probably off.

[17:15] How do embeddings work? Well, you can—embeddings are not new to LLMs, by the way. Several models have them. TensorFlow, for instance, provides a TensorFlow projector where I can search for something like "Thailand" and explore this multi-dimensional space to see what are vectors that are close to Thailand, and find that, let's say, Laos is close by, and close to Laos is Cambodia. And these have a similarity metric here that tells you, numerically, how close two pieces of text are. And that's helpful.

[17:54] Let's see how we can put that to use. What I'm going to do is take a bunch of documents that have been scraped from Insider Intelligence's knowledge base. They're a marketing research company, and they have about 7,000 articles which are mostly useful for marketing managers. And I'm going to ask a question. Let's say, "What LLMs do marketers use?" Actually, let me ask one of the standard questions it has: "What is Amazon's business model?" And it searches through its database, right, and it finds a bunch of responses.

[18:35] What we can do is calculate the embedding similarity between our question and the answer. And that's what we see here as a percentage. So this article is 93% similar to our question. This article is 87% similar to our question.

[18:52] Similarity does not directly translate to relevance. If I ask a question of, "What's good about Amazon?" versus "What's bad about Amazon?" the questions are very similar to each other, but they mean almost the exact opposite of each other. So again, treat this with a pinch of salt. It's not perfect.

[19:12] But given these numbers, what we can do is take each of those documents and color code them. Bright green meaning high similarity, light green meaning less similarity, and go all the way down to red. But also, something interesting happens because you can start interconnecting those documents as well to each other.

[19:32] So, are there clusters of documents that are talking about Amazon's business model? Are there outliers in this? Let's say I'm talking about Netflix's financial performance. Again, are there topics that are somewhat distinct?

[19:46] So it looks like there are a few clear clusters. Here's one cluster that's talking about a set of relevant topics on Netflix's business model. Here's a completely different cluster. What's this about? We could dive into those, read those, or have an LLM summarize. And this cluster seems to be specifically about Netflix's ad-supported tier, which is different from this main cluster, which is talking about something else. This cluster is talking about [unclear]—what's the common theme across these?

[20:15] But this allows us to also identify outliers, not just the—so here are a few unusual topics related to Netflix's financial performance. But how does this help detect relevance or hallucinations?

[20:31] Now, supposing I wanted to know—let's do that question: "What LLMs do marketers use?" I find that it's not as green as before, meaning the relevance is not so high. So, without even reading the answers, I start trusting the responses a little less. Like, "Okay, yeah, maybe this one comes close, but we don't really have enough information in this to tell us." And that's another quick signal that helps us figure out if these hallucinations—if these responses are trustworthy or not, and even double-check.

[21:08] The third thing that we can do is use LLMs as a judge. Now, LLMs are not always wrong. In fact, more often than not, they are correct. That goes for humans as well. So the way we check a human's response or output through potentially other humans or any other mechanisms, we can use LLMs to check other LLMs' responses. And that's the theme behind LLM as a judge. And this works a little better because the mechanism is a little smarter.

[21:39] Let's take an example. One of the things we can do is, supposing we have a bunch of contracts. Let's say, take some contract like this. This is, for example, a contract between an author and a publisher that has a whole bunch of clauses. Now, this contract was generated by an LLM. What we want to do is check if this contract is following all of the principles that we gave the contract—that we gave the LLM first, which is: there must be a breach of contract clause, there must be deadlines and delay consequences, there must be copyright ownership conditions covered, and so on.

[22:21] Analyze it, and what it does is goes through each one of those and says, "Yeah, breach of contract, I found that in Section 14.2. Section 2.5 has deadlines, delay consequences," and so on. "But it did not have anything about disparaging statements, reputational risk," and stuff like that.

[22:37] So this is helpful. And you can do that in bulk and say, "Take every single contract, take every single term. What did we get right? What did we not get right?" And, yeah, put that into a nice little picture that says, "Okay, this particular contract—sorry, this particular clause is present in all the contracts marked green; it's not present in all the contracts marked red. Or this particular contract has all the stuff that's marked in green, not all the stuff that's marked in red." Useful to get a quick picture of where we are overall.

[23:09] In summary, there are three ways that I, in sequence, check for hallucinations: Quick check: logprobs. That's free and low-confidence. Embedding similarity: very low cost, but slightly better quality, not perfect. And LLMs as a judge are the most expensive, but perhaps the most reliable.

[23:33] Do keep in mind that LLMs are evolving so fast that a year from now, many of these techniques are likely to be outdated. We would have discovered many new things. But it's worth playing around to get a sense of how LLMs go wrong and what we can do with it as well.

[23:47] Slides are on that link. Please feel free to play around. The demos are open source. You'll be able to see the source code on these. Have fun. Thank you.

[24:06] **Audience member:** Thank you. [unclear: cool tools] ... LLM as a judge. I'm curious, do you have a formal definition of hallucination that you use? Because I think yours is a little bit wider than the one that I've used.

[24:19] **Anand:** I have no idea what the formal definition [unclear].

[24:25] **Audience member:** Okay. All right. Well, so basically, for AIs, there are three categories of errors. Category 1 errors are errors where an LLM will state something as factual that's clearly wrong. That is my definition of a hallucination. Category 2 error is—and your LLM as judge maybe addresses that—is when you have content that it should have found, but it did not. So you're missing content that you wish it would have found, especially relevant to RAG systems. And then Category 3 errors is the example that you gave where you're getting overgeneration, right? It's not wrong, but it's also not necessarily relevant to the thing. I was kind of inferring from what you're describing is basically—go back to Douglas Adams, right? The Infinite Improbability, right? Is that you—I inferred, and I may be wrong, that hallucinations are just improbable results.

[25:21] **Anand:** And that's a good point. That was my starting point on hallucinations. And if we define hallucinations as, how you said, it's factually wrong, it's only a correlation, not overlap, [between] just improbable results versus factually [wrong]. [partly unclear]

[25:41] **Host:** Thank you. [The recording ends.]

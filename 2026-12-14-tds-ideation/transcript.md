# Transcript

**Jayakrishnan**: [00:45] Hi, Anand.

**Carlton**: [00:47] Good evening, Anand.

**Anand**: [00:50] Good evening. Just a quick check to see who we have. Okay, we have Carlton, Hritik, and Jaideep among the course team. Just want to make sure we have enough, wait, Agrim's also off, but I think we have a quorum. There were a few things I wanted to try out in this session, partly driven by the observation that in the last set of sessions, I was talking more than 50%. So, maybe I should cut down on that and instead, I have a few questions. But Hritik, you have a bunch of items on the chat. Maybe you should lead?

**Hritik**: [01:45] So, I was just looking today that what are the Mitra is doing right now. So, these are the chats which I am not guided at all. So, these are the reply of it, and it is pretty interesting. So, it is helping out to the student in figuring out the WS part and other things. And yeah, that was unexpected. And maybe even if student wait, we would not go and check the plan and FAQ that it is, yeah. So, here you can say it is checking it is giving the link of free tier FAQ.

**Anand**: [02:19] Hmm. Interesting. Let's take a look at the second one. Okay, a time to go as an alarm, interesting. What else is it doing? Oh, okay. On the Telegram bot. Okay. [coughs] Session on different browsers, that's. Does it have access to the code base of the example code?

**Hritik**: [02:53] No.

**Anand**: [02:54] Okay, so even without it, it's giving reasonably sensible answers. And the course schedule, of course, makes sense that it will answer from that.

**Hritik**: [03:09] Yeah, but it answered exactly, and it has checked that link is absent, and I have informed the team instead of saying that, "I have to check with the team." So,

**Anand**: [03:18] Interesting. So, I took a leaf out of your approach and had an agent try something out today. Let me see if I can, yeah. So, sharing my screen. So, we've had one student, you had mentioned this, who's this, Yaseen, mentioned that the Telegram link isn't working. So, firstly, happily stealing your call sign and calling it Co-Mitra. But all of this was entirely ChatGPT-driven. In fact, let me see if I can locate the chat that was used for this. Okay, let me share this instead. What was it called? It's Telegram. It is so this, okay. Let's see. I should probably just, so ChatGPT search interface. Yeah, I'm not able to locate this chat. So, I'll just give up rather than waste time. But yeah, effectively doing more or less the same thing that you're doing, except that in this case it was, here's a discourse issue. It's not just answer the question, but figure out what the problem is, fix it, and revert. And it turns out that the problem in Yaseen's specific case was the Google Cloud project that I had set up for this does not have branding enabled. And without branding, it cannot accept a few additional parameters, such as the session expiry. And without the session expiry, the relinking, in his particular case, did not work. So, said, "Okay, look, you have access to my Google Cloud. Go ahead, sort of, introduce whatever branding." It said, "Now I need to create a privacy page." So, fine, it created a privacy page, deployed that, got Google to verify it, waited it till it verified, et cetera, et cetera. But first time that I'm doing full-fledged, end-to-end infrastructure automation without verification. In this particular case, the GCP infra configuration, as well as the fix and deploy, and the commenting on Discourse was automated. Which leads me to think, and I would like to do that in this session as well, I would love to add a new question without any supervision. And let us see who what happens then. Fairly sure it'll do a good job, and we will validate post facto. But it's an interesting experiment. Anything else before we dive in? As things come along, please do share in the chat, but I actually have questions for, certainly, the course team, but also for everyone else. I am just pasting a link here. It's forms.s-anand.net. Anyone watching on the streaming is also welcome. I'll share my screen, and at least this particular tab, and the QR code is something that anyone can fill in. But this is really for us to see. And I don't know the answers, by the way. For us to guess how well we know this cohort. So, a few questions. Which Telegram guessing game had more students? First game or the second game, or it's the same? I will share the results on my screen to show the count of students, while I answer it myself. I'm going to open up to a few more questions, which will appear on the same page. But so far, we have five people who have answered. That is good to know. I will also open up the second question.

**Jayakrishnan**: [09:05] So, Anand, you'll be manually opening the questions or like?

**Anand**: [09:08] Yeah.

**Jayakrishnan**: [09:09] Okay, okay.

**Anand**: [09:12] So, if you just go back, it'll automatically refresh.

**Jayakrishnan**: [09:15] Yeah, yes, I got it.

**Anand**: [09:18] And I want to see if I should open the third question. Yeah, maybe not. The first three questions, which I think will prove a useful discussion point. And so far, I have. Okay. So, we have five answers for the first one. Oh, I guess you can't see the QR code. I will share this tab instead. The link, you can just type forms.s-anand.net and let's go to the server. Okay, we have eight people who have answered the first one, seven who answered the second, four on the third, their fairly simple questions. Nine who have answered. Just give it half a minute more. Okay, let's take a look at the answers that we have so far. Which Telegram guessing game had more? Yeah, this I happen to know and remember. It's the second game that had 660 participants, 649, sorry, give or take, as the first one had around 600, just below 600, I think. So, yeah, here the second one, no gaps there. What percentage got closer to the actual game count in the second game? Most people think about 50 to 75% got closer to the correct count, meaning improved. And not many people think it's less or more. You're probably correct. I don't know the answers to this one. We'll find out. But our majority opinion seems to be more than half, but less than 3/4, actually improved in the second game, or effectively, learned something. So, we shared the actual count 24 hours before the deadline. Some people changed their guess. What percentage of them got closer because they changed the guess? This is interesting. This, we are almost completely undivided on. That is, if you get new information and change based on that, are we improving, or are we getting worse? Okay, that is interesting to know. Let me open up a few more questions related to this. And, okay. Yeah. The new questions, let me share them. Again, the link is forms.s-anand.net. I will pin the QR code in the top right. Students who failed a task early in the graded assignment tried a related task in a later graded assignment. Which skill had a higher recovery rate? Basically, we had a GA early, and we had a GA later, both of which had running a local server. Both of them required recording a terminal session. In which case, which of these two did the students improve more? Basically, recovery means you failed the earlier task, but you passed the later task. And the process learned, recovered, managed to figure out something. Where was it higher? Was it in running a local LLM server that the majority of the people who goofed up the first time, did better the second time? Or was it in recording a terminal session that they goofed up the first time and managed to get it right the second time, or both were practically the same? Next question. Who scored higher in the food court game: experienced data science professionals, that was that was not TDS, that was a separate workshop that I ran, or was it TDS students in the morning session, first session basically, or was it TDS students in the evening session, the second session? Ignore my answer. It was not, I just accidentally clicked. And if you don't remember the food, probably don't know the food court game. And, yeah, this is just a guess for everyone. How many will submit GA2? And this is all IIT email IDs. We're definitely not, this is primarily for the course team to put in their guess based on their knowledge. I'm curious to see how well the course team knows the answers to this. I would put in my answer as well, except that you will see it and might get biased, so let me not do that. Okay, so we have 9, 8, and 7. What I'm going to do in the parallel, is ask ChatGPT what the answers are in the first place. Okay, let's take a look at the answers that we have shared, and we'll then compare. People think those who recorded the terminal session would have improved marginally more than rather than the local LLM LLM server, but we think they have the same recovery rate.

**Carlton**: [17:06] It's more or less the same, I mean 2, 3, 4, right?

**Anand**: [17:10] Yeah, it's more or less the same, actually, correct. Who scored higher? Evening sessions.

**Carlton**: [17:15] Yeah, this is Yeah, this is a clear distinction.

**Anand**: [17:19] Okay, we'll find out if that's correct. Okay, let's see, I guess we should add a different view, but 800, 700, 750, 459, somewhere in the 500 to 1,000 range. Okay, I guess we will see which of these is the closest. Okay, let's go back and see the answers one by one. Which Telegram game? Yes, the majority are clearly right on this one. Second game had 649 versus 606 for the first one messages, right? This, where 50 to 74% is what we think, that is by what percentage of repeat players guessed more accurately the second time? The answer to this is 91%, 490 out of 537. So, the extent of, I mean the amount of improvement here, once you get one round of practice, is being seen repeatedly. This, we were completely uncertain about, that is, if you got a guess towards the end of the game and you changed your answer, how much does it improve? This is interesting, only 54%, 152 out of 280. That is, when you are told the answer, not told the answer, told right now it's 530-something people, guess how many there will be by the end of the day or within 24 hours, the number of people that improved was only marginally higher. Many people worsened their guess as well to possibly revising downwards, upwards, however. Now, this is particularly interesting, the analysis on the guessing game, because it taught me something quite shocking. The correct answer was 649 for the second time. Any guesses on what the median answer was or the mean answer was? Wild guess, if we take it across students. Okay, Abhishek says 600, mean about 400, 650, 590, 700. Okay, let me share my screen and see if I can find this plot that shows the actual median answer. It's quite stunning. Where is it? Yeah, I will share my screen. Okay, sorry, just share this tab. And the guess from Karthik Kumar is spot on. Let me make this a bit bigger. **The median, see the correct answer is 649. If you take the median of all the guesses, it is 650. If you take the mean, it is 649.4.** The wisdom of the crowds, in this case, was so ridiculously accurate that we could have just taken the average of all of the submissions, put that in as the final answer, and it would have gotten to 0.4 difference. I've read the book, James Surowiecki's *Wisdom of the Crowds* and all that, but never have I, I kind of assumed that the wisdom of the crowds is generally good, but this just completely changes my point of view. Now, this is just one experiment. There are bound to be issues, but **this increases my faith in the wisdom of the crowds a notch more than what I had**. And I think this should be the takeaway for everyone. What we as a class did is basically saying that, look, on the one hand, if we guessed based on if we applied our knowledge and guessed based on what people say, we get a distribution. And some of us guess pretty badly. See, the right extreme is the one that scored practically full marks. And then there is this distribution. Several people scored around 0.7, which means they are quite far away. Several people scored around 0.5, which means they are quite far away, et cetera. But **if everyone had simply taken the average of our guesses finally and said, "I will go with this," everyone would have scored literally full marks on this question.** Part of it, therefore, is private information. Part of it is us trying to apply our intelligence. But the biggest learning for me was when students are, especially when students look at the average that is known, and even from the, what's it called, not formers, surveys that people had built and gotten the results from those, it was quite impressive to see how close those got to the answer. So, that was on

**Carlton**: [23:55] Anand, I have a, I mean just a tangent at this point. So, which essentially means that the more they have information around the cohort that they are in or I'm just taking, extrapolating it into a real, real-life situation where you want to know something about a sentiment or a, a general quant-related aspect, then it is always good to do a public or your cohort-level crowd data pulled in from an estimate perspective. And build on top of that. That means, your basic foundation that you're building, if you build around a crowd heuristic and build on top of that, you are bound to be closer to the reality compared to what it would have been where you spend more time thinking through the problem. Should Is such an extrapolation a justifiable next step on this?

**Anand**: [24:54] I completely agree with that, yes. So, where you can get the wisdom of the crowds. But I'm taking away two additional lessons. One, that agents will not likely do as well as the wisdom of the crowds, because the crowd is using agents.

**Carlton**: [25:09] Yeah, yeah.

**Anand**: [25:10] And that **collective intelligence is an additional rung.** Second, that applying our intelligence on top of the wisdom of the crowds does not actually improve.

**Carlton**: [25:24] Okay.

**Anand**: [25:25] **Using our intelligence to feed into the wisdom of the crowds seems to be the bigger edge.**

**Carlton**: [25:31] Okay, okay. So, how do you make sure that the crowd responses are much more important aspect than, okay, what they gave and build on top of it, right?

**Anand**: [25:40] Exactly. So, if I were to share takeaways: One, **consult the crowd before trusting your own intelligence.** Second, **practice works remarkably well.** 91% of the returning students are forecasting more accurately the second time, and therefore, **every opportunity to practice or leverage someone else's practice is critical, even in the agentic era.** More information does not necessarily improve decisions. Only half the students who change their guesses after the Saturday feedback on the current number actually improved. And, oddly enough, if somebody had simply guessed, "Last time there were 606, this time also there will be 606," that result would still have beaten, I mean would still have beaten 58% of the students.

**Carlton**: [26:43] Hmm.

**Anand**: [26:44] **At the very least, put in the baseline if you have nothing else.** And, your, yeah, obviously, marks are not a measure of performance or learning, but I think it's a pretty strong indication. Yeah, Preethi?

**Preethi**: [27:01] So, your the understanding of like, you know, after the initial check point of like, 5:34 you said that somewhere around 50% only had made a better guess. But then, what if a person had had made an initial guess itself and didn't change the guess, and you know, that itself was a good guess? So, in that case, he or she didn't have changed his or her guess, right?

**Anand**: [27:27] Very true, and I excluded those. So, it is only after the check point came in, how many people changed it? Out of those who changed it, only about half improved.

**Preethi**: [27:36] Okay.

**Anand**: [27:39] And half worsened.

**Preethi**: [27:40] Okay, okay.

**Anand**: [27:43] So, that was an interesting one.

**Jayakrishnan**: [27:48] I would want to circle back on the point related to practice. I think we have seen it in multiple places throughout this course where, I mean that maze, for example. People did a lot of practice and they were continuously improving. But, and I would want to connect it back to what it means in a post-AI world, if you want to quote unquote it. But, generally, so it means that we are doing a lot of activities with or without agents, which is repeatedly and doing a lot of things. One of the major thing is **what are they gaining out of this practice is not being captured.** So, one remark that I, I think we discussed in last week's, last to last week's idea, I mean, discussion, internal discussion. **We don't have data which tells us, okay, what did they perceive to learn from this entire exercise?** I mean, it has been a constant crib amongst students, also. "I feel like I'm not learning anything, but I do a lot of practice. I do solvers. I do this. I do that." I think it is important to touch base, as in a lot of it is tacit, but there are ways to make it explicit, also. And it is exactly by looking at what happened versus what you tried would, would be that delta would give you a lot more of insights on what went right, what went wrong. But I think, currently, none of them have a logger or a journal entry for themselves. I think you yourself have talked about how do you make sure that you do a lot of note-taking for yourself. I think it is critical for students also to understand the significance of such a note-taking or such kind of internalisation activity, which is which will become more critical, given the way the, the tech arena is changing in itself.

**Anand**: [29:45] Completely. In fact, one of the things that I'm doing and I'm finding ridiculously powerful, let me share my screen and, yeah, let's keep that.

---

**Anand**: [29:59] Screen share of a web application so Every day, I uh have while on that train ride, a series of uh decisions, binary decisions, that I ask AI to get from me. In this case, for instance, it happens this happens to be TDS-related, incidentally. What should the next participation game make students discover, the hard way? Uh Should a random sample of 10 or can a random sample of 10 beat a biased sample of 100, or forecasts can be accurate uh because you change the outcome, uh not because you predicted well? Yeah, actually, uh I would go with the latter. **Influencing an outcome is a really powerful mechanism that I would like students to learn, and I think there are enough opportunities where it can beat learning just how to predict better.** Now, what I've done is captured this decision. While on a train ride, and right now, it's spending 21. We finished 9 on the way here. Next decision, something about some interface, et cetera. Now, what happens is this gets captured into, let me see if I can locate the decision uh JSON-L. Yeah, this is my December uh log. And for each of the decisions, it will just captures one line of what the question was, what the answer was, what my comment was, et cetera. And then I have a pending actions prompt, which I can share. Copied. The link should be available in uh You know where it will go. prompts Uh is it pending? Yeah, actions, got it. And what this prompt, which I will share, does and I run it every day is it, among other things, goes through all my to-dos, all my transcripts, et cetera, figures out what I need to do, but also goes through these decisions. And then tells me, based on these decisions, what I should do differently. So for instance, I just answered this question on TDS. Tomorrow, it will add one thing, saying, look, yesterday, you said, "Here is how you want to structure it. Here is a potential prompt for you to copy-paste and run in your next system." In other words, what I'm doing is converting my train ride into a logging mechanism that is easy for me to decide which is which. Um The big learning here is that the Uh One of the biggest value adds that I can provide in an agentic era to an agent is telling it what it doesn't know about what I want it to do. Second thing that I'm learning is that it has to be easy for me. I don't want to do the work. I want it to do the work for me. And this pairwise uh decision, do you want X or do you want Y, is proving so easy. Another example Uh the ROI questions. Uh it was in In GA4, there was one question on uh which question from students would I incorporate uh for the ROI? That has proven so difficult to grade because I have to sit and uh read massive amounts of 300 uh words or something, but still large, of text right across. I said, "Convert it into the most important questions that I need to answer. Based on which, you will be able to grade as many students as possible, in line with my preference." I finished it on the train ride. Put another way, the what you mentioned as uh logging, I'm treating as a decision mechanism.

**Jayakrishnan**: [34:13] Mhm.

**Anand**: [34:15] And can I give it as many decisions as it needs would make it more effective, to improve the entire agentic system. Stepping back, what I think you suggested is that if students are able to log better, they would know what they have learned. Completely. Not just what you have learned, but what your agents should do on your behalf and how. What you may want to do tomorrow, which is the clean-up pending actions list, a whole, wide variety of benefits. I'll see if we can introduce some kind of exercise, which can inculcate this as we go along in the projects.

**Carlton**: [35:01] Yeah, because one of the thing Yeah, so one of the point, I mean, uh just to add uh I mean before before 2025 December, that means when everything turned topsy-turvy, one of the major thing that I I used to do is I mean, I had only a simple Pro plan, which is $20 and other things, and I always had this question of should I go move to a $100 plan or a $20 plan, and what is the benefit, what are what are its So, what I did was I just exported all my chats on a daily basis, I mean, the chats, the JSON-Ls on a daily basis, and I I tried to create a dashboard which will help me in deciding whether that is the right when is the right move. And it predicted, I mean, 3 months you experiment for 3 months, you have not done web search, you have not done enough tool calling, uh explore all these before taking a decision on whether you want to go for a max plan or not. And yeah, I mean, I tried all those, and that's and yeah, 2025 completely turned it around and there was no question around that, but I think uh the sheer act of exporting the JSON-Ls and trying to do a metacognitive exercise of "What am I learning?" was uh Or, for me, it was a decision, like what you did. I mean, should I move or not? That was the question that I asked. And it gave me some X number of features. So, it was a micro. So, this is how you do each chat, this is the number of turns. Then it took a uh These are the kind of groups of chats where uh which are similar-looking and might benefit from a common structure. Then there is a larger thing like, okay, on an average in a day, you do 20 chats a day or something like that. So, when I get a micro, meso, and a macro view of the same activity, then it makes that decision process easier. And what we currently do not have in any of these assessments is this I mean, can we do this micro/macro view alternatively, right? When that comes in, then it it's it's a I mean, yeah, just seeing that itself, you, "Oh, wow. Yeah, this is what I should be doing." That would have been a natural next step, and I hope a lot of students also realize. Mean, then rather than just blindly doing a lot of this stuff, they can invest also time in I mean, it it I mean, no time is uh late. Even if they start today, they will they would have learned that over a period of 6 months, you would have done it, because I did this exercise one year later after I started using it. I mean, I did have some intuitive ideas, but it took me one year to get the courage, okay, this is what I should be doing, this is how I should be doing it. And I think if we have some such an exercise in the TDS assessment questions itself, I think it will reinforce the idea of this logging behavior, right? And I mean, how much to log, what to log, those are the secondary parts then we can then focus on.

**Anand**: [37:55] Completely agree. Uh significant Yeah, Hritik?

**Hritik**: [37:59] Uh On the logging part as well, so uh means I want a suggestion on from you that even the students uh many times uh I ask a question to student, "Hey, what you want to learn on the next live session?" Uh Most of the time, I got a reply that, "Forget about GA, forget about ROI. Just show me your setup, how you are doing that task." So, I guess the problem is that right now, students see the lots of alternative and competitive uh Pro plans and competitive system that this person is doing on deployment here, I am doing deployment here. Which is the correct way? Can somebody show me, "Okay, this is I am right now. You are doing and it is working. Let me copy your path, and let me experiment and move on that." So, maybe students will like that what uh you are using, what are the tools, where you are deploying. Are you using VMs? What you are spending?

**Anand**: [39:06] Absolutely. I am learning a lot from students, as well. I'll come to that, but JK, you're going to say something.

**Jayakrishnan**: [39:11] Yeah. Yeah. I mean, see, a lot of it is also, I mean, uh ideally, what I would I would want the student to say is, "I am using this. Can you show me yours?" If If the question can be pivoted in this way I mean, or I mean, just take the GA. For this GA question, I am planning to use this kind of setup for my exercise. How would you approach it? I mean, because it See, there is no one-size-fits-all kind of uh setup and others. I mean, for example, I and Anand used to share a lot of things before uh this, and I got his master prompt GitHub repo, I never used it. I just saw it. And I knew that I can't use it for my work. But the point is, okay, I mean, certain ideas of his makes a lot of sense. So, I would now adapt it to my context, and would do it. So, the the better question will be, for this GA question, I am planning to use this kind of setup. How would you approach it? I mean, there could be pluses and minuses, and that is going to be uh super, because imagine, uh over a 12-week uh 8-week period, we have at least 80 different questions. In each setup, people are contributing, "This is my agentic setup." And people are able to compare, okay, which agentic setup was this, which uh what was yours. And if they are able to come up with a much more uh abstract-level, "Okay, for these type of questions, this kind of setup would be ideal," right? I mean, that's what we saw in ROI. A lot of people were saying, "Yeah, I did not use agent for XYZ. I used my own cursor and others," right? So, I think it is important to pivot the question a little bit, because **asking the right question also is is a skill that you should learn. And especially with agentic era, asking the right question will save you a bunch of tokens.** And it will help you overall, yeah.

**Carlton**: [41:10] Maybe something we could do then, in that case, is uh for future GAs, we can actually make that as a requirement of the GA, solve the question, but you get the answer only if you solve how you solved it.

**Anand**: [41:25] You've mentioned this a few times before, and yes, I completely agree, among other things, sharing agent uh logs as part of the mechanism. And, yes, completely agree. I think there is a merit, however, in uh two things uh and I'm starting from what Hritik said. A, sometimes just uh looking at the setup in itself is helpful. And B, even if it is not directly related to a question, sometimes it sparks certain ideas. Uh For instance, the always-on agent, uh there were a whole bunch of discussions where some students suggested, "Why don't you use a phone as a server?" Uh Jaideep had been uh suggesting that for some time to me. In any case, that part he was doing it. So, yesterday, I made the plunge, and installed Termux on my laptop, a The number of things that I'm now able to do is uh crazy. For instance, I went to ChatGPT and said, "Review my settings. If I'm going to get onto a flight, what should I change so that my battery usage is low enough that it will last me through the entire flight?" Goes through one by one. Your number one priority, your brightness is set to X. Reduce that to so much that is enough for you to see. Number two, these three things are set to use permanent uh background, I measured the usage, and therefore, reduce uh Turn off one of those, the other turn on only when you want to. But these four things you might think are bad things, but they actually consume zero battery. Leave them on. It worked out powerfully. Uh The other thing, let me share my screen, just as a brief uh answer to the question, how do I use stuff? So, I asked uh By the way, all of this is public on my GitHub in how I structure my context, et cetera, and you can just search online, and you'll find it. But I just said, "Give me an interactive explainer for what my context looks like." And I have my context organized with uh a whole bunch of things. People and conversations, that's meetings, mails, messages. So, I have about 88,000 WhatsApp messages indexed in a SQLite database, 15,000 mails indexed, uh 12,000 Google Chats, 7,000 calendars, and 1,800 transcripts. And these transcripts are getting indexed within a few hours, mostly uh manually, uh sometimes automatically. So for instance, if I press uh Ctrl+Alt+J, the pop-up is not going to be visible because I had to share my entire screen. Hold on, that's something else, entire screen. So, I've set up a shortcut so that uh if I say, okay, here are the most common commands I run, that meeting recording is the most common command, it lists the meeting transcripts that I have not yet transcribed. This was probably the TDS workshop yesterday, and so which I'm not transcribing. That's my AI tools search which I need to transcribe, and so on. So, I just press Enter, it transcribes the whole thing, which gets in into this transcript, which then gets into my context, which means ChatGPT, Claude, et cetera can index it. AI conversations, all of my uh AI conversations are in an interface. Basically, the way it works is there is this extension that I have that, as and when the ChatGPT API sends requests back and forth, it captures them, complete passive logging. That way, there's no extra effort anywhere, and it is close to live. So for instance, uh there are two ChatGPT backups pending. It'll sync in a few seconds, but I can click on it. Now, it gets backed up. This is my interface to that: my most recent chat, second most recent chat, and so on. And the reason I find this uh useful is because it's a whole lot faster than ChatGPT's interface. If I want to search for something, I find it much easier to uh search for. I can star the conversations that I've forgotten and want to go back to. I can uh listen to it much better than ChatGPT's audio because Edge has pretty solid uh interface. I can save Edge browser memory, which and CPU. It is a largest, second largest CPU-consuming thing. So, if I'm on a flight, this would work. This also works offline, especially the starred items. So on my phone, it is a PWA that works, et cetera. So, all of that uh context is obviously helpful. Information about uh people, every conversation that I have gets abstracted into a people list, a list of uh and an index of my repos, talks, stories, demos, all kinds of codebases. My phone behavior, this is a reset, effectively all of the paths in my phone, but more importantly, every SMS, app usage, who I calls I made, what music I played, et cetera. And so on, this keeps extending, which then gets synthesized into a SQLite file through a script that runs automatically, and the agents are then using it. The reason I'm showing this, partly is because Hritik said, "What is your setup?" And in my opinion, this part of my setup is what enables the most, but also ties back to what JK said. All of this is enabled by logging. And I don't need to sit and log stuff. My devices anyway log for me. Just have to take it and give it to the agent, and doing that is what I've been spending most of this year on.

**Jayakrishnan**: [47:19] So, Anand, have you thought of doing, I mean SQLite I understand. So, two suggestions that I have is, if you are anyway using SQLite, have you thought of Datasette instance for some of these activities?

**Anand**: [47:30] I have not.

**Jayakrishnan**: [47:32] Yeah, and the other one is uh with uh the kind of chats and other things, have you ever tried Turbopuffer? Uh Because the search power of Turbopuffer is much more compared to a simple SQLite, especially with uh NoSQL kind of I mean, the kind of data that the agents log. Uh I've seen it much more I've seen it to be much more powerful than uh SQLite in general.

**Anand**: [47:58] I will explore Turbopuffer. I have not uh benchmarked it, and uh Datasette, I'm not using because that will help me answer questions from the data, but that's exactly what ChatGPT is powerful for.

**Jayakrishnan**: [48:12] Yeah, yeah. I mean, so it was more of an analog thing, wherein are you able to I mean, at as a data practitioner, because that is the kind of visualizations, etcetera, that you are generally more comfortable with, right?

**Anand**: [48:27] I know we have 10 minutes left. Uh I do have a few more questions for us to fill. Uh These are related to future questions. Um Let me just turn them on, and let's see for sharing the screen. How's the view now?

**Carlton**: [48:52] It's not shared yet.

**Anand**: [48:53] Not yet. Let me just see. Ah, Vivaldi seems to be the toughest thing these days. Okay, found it. Let me know if that is true. Or at least get back. Hang on. Okay, bunch of new questions on the same link, which I will pin. And yeah, so the questions there. These are related to uh Okay. The earlier question said, "How many students will submit GA2?" I know we haven't discussed the answer to that, but that is good, because now, one of the features I want to introduce in future uh exams uh is an insurance. Can we identify the confidence of our results by asking students, "Look, if you are not sure, then you can pay a certain number of marks to insure against a result." For example, your GA2 guess. Supposing you had guessed 600, 700, 500, whatever. No insurance, if you get the right number, you get 1 mark, otherwise you get 0. Or pay 0.1 marks, this will be deducted from your marks, and if you are within plus or minus 5, then you will get 0.9. Otherwise, you get 0. Or pay half a mark, if you're within 100 students, plus or minus, then you will get half a mark. This is indicative. But I am curious, what would you pick for your answer? Would you pick 0.1 and say, "Look, I'll insure it with 10% within 5 students." Would you insure it for 25% within 25 students? Would you insure it with 50% marks for within 100 students? Take a shot. Any answers help. A second feature that Actually, yeah. What does this teach? I'm quite often, consciously avoiding explaining what questions teach for two reasons. One, you have to learn what you're learning, also. That also is a skill. And by explaining it, that muscle depreciates. You say, "Oh, but hold on, what if I never learned this?" But the value of being able to figure out what you are learning by yourself is so high, and is such a powerful lesson, and gets uh internalized so much better if you have the opportunity to practice it. That even if you don't learn why you are learning the 20 things that we covered in this course, if somewhere at one point, you figure out, "Oh, this is what it's for." That moves up your ability to learn what you're learning by yourself. And you're far more likely to repeat that. The best way I can allow you that opportunity is by tossing a whole bunch of things, making sure that your performance before versus uh after improves, but without telling you why. And you have to figure that out by yourself. Having said that, maybe that is something we could make explicit by asking you to verbalize the answer. Not maybe, I think we should. So, I definitely take this as an action. Certainly, in the end term, an end term is a great place to put this kind of a question. Here are specific exercises. What was your learning? Can you verbalize that? And as long as it's a valid learning, people should score on that question. But arguably, we will also learn what people have learned, because my theory is that we will have underestimated the breadth of what people can learn from a question.

**Jayakrishnan**: [52:51] I will have a slight uh counterargument over here, and especially because I'm coming more from the education side rather than a uh the innova- uh the industry side. I think uh uh so generally, I I've been looking at productive failure a lot more over the last couple of years, where uh one of the clearest uh way in which a failure becomes productive is if there is a if there is a summary on what went wrong, and what was the intention, and then you ask them to do that activity, I mean, a similar activity again. Then there is a uh a greater So, the same amount of practice, if you give a feedback So, give a summative feedback to the first activity or a formative feedback to the first activity, and see what happens, a similar skill is being uh a similar question is being assessed again, then you will see that people who received this feedback getting a lot more uh things right in the second one. And that's that's what Manu has exactly captured in the *Productive Failure* book, also.

**Anand**: [53:55] Very good point, and what I'm taking away therefore is as part of each question, perhaps after people have gotten their score, sharing a thought on here's what I did, maybe here's what I will do differently.

**Jayakrishnan**: [54:10] Exactly.

**Anand**: [54:12] In a follow-up, they can test that hypothesis, also.

**Jayakrishnan**: [54:16] Absolutely, absolutely.

**Anand**: [54:18] Nice idea. Let's do that.

**Jayakrishnan**: [54:20] So, this is Yeah, so this is what we discussed today afternoon. As in, if they get a feedback on, "Okay, yeah, this is the place These are the places where you should pay more attention. This is where you did really poorly." Then what happens next is the strategy will automatically come to them, because they would they would get some hint as to what happened, right?

**Anand**: [54:40] Makes sense. Let's do it. Another kind of question I want to introduce is can you bet on insufficient information? So, you say, "Look, you have 10 credits, 10 marks, whatever." Now, the only thing that you know is there are four kinds of, or different kinds of questions. Now, you can buy a question. So, there is a question in which you have to find a hidden fact. This question costs 2 credits. And can, if you solve it correctly, give you 5 marks. Or you can fix a broken web app. You have to pay 4 credits. But you can get 10 marks if you solve it correctly. If you don't solve it, then fine. Or you can keep all 10 credits. A different kind of question, higher cost, higher payoff. Is this the kind of question that you and your agent know how to solve? Do you know yourself, are you able to assess risk? And this has very broad application in the agentic era. Okay, I'm not going to go into the details, but again, do fill this out. In each of your cases, the answer will be different. In my case, I will absolutely fix a broken web app because I've been building web apps for decades. Uh Even though predicting human preference I would love to pick Hey, you're on mute, JK.

**Jayakrishnan**: [56:04] No, no. That, I mean, I would pick the second one, predict a human preference, because for I mean, in my context, that actually pays me a lot more compared to fixing a broken web app.

**Anand**: [56:15] Right. No, exactly right. And if we actually get it right, then the payoff is higher, and if we don't, then we'll know a bit more about ourselves. Another uh kind of uh question is uh very similar. It's less about picking, but quantifying the bid. There's a data analysis question. 10 credits if it's solved, but you have to be the highest bidder. How much will you bid on this question, given that it's a data analysis question? Now, if you say, "I bid 3 credits." You get it? Fine. You pay 3 credits, and 10 credits if it's solved. If you don't get it, nothing. You still have your credits. What would you bet against it? On this one, because it's data analysis and again, I've been doing this for donkey's years, I probably would have bet 9 credits, but that's just me. Uh And I'm not sure this is just doing it for 1 plus 1 credit is a good idea. But if I get 7, will I get it? I don't know. That's just my thinking process, and I'm sure each person's uh process is different. And again, we'll be able to see if it actually pays off, because uh it's a test against reality. Uh Okay. Here it says, "In the upcoming debate question" I haven't mentioned which debate uh question. Maybe the order of these is swapped. But I yeah, in the interest of time, I'm going to skip some of these. We do have uh a few questions here that I'm hoping to take basically uh for the course team to answer, and based on this, I'm thinking we will draft some of the questions. The last one is particularly important. A student picks uh a student judge chooses a winning argument, let's say there's a debate. And in this uh debate between two students, uh the there is a student judge, and the student judge has picked one of these as the winning argument. An LLM finds something to the contrary, that the debaters, for example, uh agreed to trade marks, rather than actually do it based on the arguments. They'll say that, "I'll do you some favor outside on some I'll do some other assignment for you, you just let me win." In that case, what should we do? And here are a bunch of uh options. Course team, please keep in mind that your effort is also something you should factor in the process. I'm going to stop sharing. A part of what I wanted to do as part of this is, is there a way by which we can, in an asynchronous fashion, also get feedback on the kinds of mechanisms that we introduce? One mechanism that we discovered this term is repeated practice and zero-mark questions, I mean, two mechanisms. Uh And Carlton, you had suggested that we prototype rather than test live, and I see this as another possible mechanism that doesn't compromise speed, while still improves robustness. Any any last comments from anyone? I do need to drop in a minute.

**Carlton**: [59:46] 1 minute, uh

**Jayakrishnan**: [59:47] Yeah, go ahead. Go ahead, Carlton. Go ahead. Go ahead. I have spoken enough in this meeting.

**Carlton**: [59:52] No, no. Uh uh the I think **the great value of these sessions is the the fact that we get exposure to**

---

**Carlton**: [59:59] exposure to **different ways of thinking about a problem**, and then, I hope that students are able to appreciate that from these ideation sessions, because this is very high level in one sense that, you know, **if they can even use 10% of the things that have been said here, or discussed here, I think it will it will really reflect in their personal and professional life.** So,

**Jayakrishnan**: [60:25] Yeah, and that is also one of the goal that we started ideation sessions. Because, one of the key agenda is we we wanted to be at the forefront of data science and tooling, at the same time, keeping in mind, there is a live course which is running alongside it. How does our thought process affect the course? How how is it accepted by students? What do students look from these kind of thing? I think, if you actually look at each of these ideation sessions, we have gone beyond curriculum in certain sessions. And it it is intentional because a lot of our internal discussions also somehow veer into that realm very often. But, I think what students also have to understand is this is a this is a live simulation of what we do when we think about the course, when we think about assessments inside the course, etcetera. I think that's the take away that I would ask all students to have. And all these talks are there in his talk space, so you can, at any point of time, go back, use your agents, and get different learnings out of out of it. And each of us have our own versions of the thing. But, I think it is important that you also think, ask more questions, it would be useful for you, in general, as you progress across different levels within the program as well.

**Carlton**: [61:45] That's all. Thanks, everyone. Have a good day.

**Jayakrishnan**: [61:49] Thanks. Hritik?

**Hritik**: [61:51] Yeah. Just I was adding a one thought that, as JK sir has said that this is my setup, what is way you can do? So, I was thinking in that line that could we collect all the data, I mean, if we force students that they will submit their own method, then we can give all those data to students. And students themselves, like over a 4-month, we can give all the data. Students themselves then go and see what how the other person has done this work, how the course team has done, and they have all the data, and they can improve themselves for any particular task. So, it is like a full video library, full discourse discussions, all things placed in some files, and their agent, student agent can navigate and give the insights.

**Carlton**: [62:45] Could we do it this way? Could you prototype it on your setup with it? Share a model of what it might be and what it might look like. Let's iterate on Wednesday when we meet. We craft a prompt out of it. We course team, we connect once. Let our setup go out. We'll get a sense and shape of what it is. Invite a few students as volunteers, share their setup, learn, iterate, and expect. It can happen even on this term. Thank you. I do need to drop.

**Jayakrishnan**: [63:18] Thank you.

**Hritik**: [63:19] Thank you.

**Carlton**: [63:23] JK, I'm available if you wanted to do the Operations meet after this meeting, so if you want to.

**Jayakrishnan**: [63:30] Yeah, so are you available at 7:00-ish, Carlton? Because I just have to run out for a small errand.

**Carlton**: [63:36] Yeah. 7:00 is fine, also.

**Jayakrishnan**: [63:38] Yeah, yeah. I'll I'll ping you at around 7:00. Okay?

**Carlton**: [63:40] Okay. Great. Thanks.

**Jayakrishnan**: [63:42] Yeah. I'll I'll ping you in chat. Yeah. And, generally for all other students who have been listening to the sessions, I would strongly encourage you to go into the talks page where all the summaries are there. There are enough and more resources that are available, literally get updated daily. I'm not saying that you have to completely take all the talks from Anand, but look at TDS, I think what would be critical is look at TDS, what are the discussions that has happened, what are the key messages that we have been trying to convey to you over last 9 to 10 weeks. And yeah, I mean, what all you have seen in the graded assessments would be another important part to look at it. Okay? So, if and you can share, I mean, please feel free to share all the analysis with us, because we also learn from you. We also learn from each and every issues that you raise, each and every concerns that you raise, each our successes that you raise. In fact, the entire chat today that we are having today is also processed into our learning system, so to speak, the learning ecosystem of TDS. So, that is something that we would want you to understand. Please do know that there is a value for you, okay? So, there is a value for you as a human in this entire thing, because you can you are the one who can creatively look at each of these with different vantage points. AI is just a tool, at the end of the day. That would be something that I would really ask you to do. Yeah, yeah, Susmita.

**Susmita**: [65:24] Hi, sir. Am I audible?

**Jayakrishnan**: [65:26] Yeah, you are audible.

**Susmita**: [65:27] Okay, sir. My question is regarding the GA assignments. First is, this GA6 assignment is going pretty slow. So, when can we expect more questions? And what about GA7 and GA8, because our course is going to end and it's almost 14th December. This is my concern.

**Jayakrishnan**: [65:49] Carlton, I would [laughter] I don't have an answer to that, but I know for sure that GA6 and 7 are in the pipeline, and they are going to release it. Most probably, Wednesday, you will see at least one or two assignments getting released. That's what I understood from the team. Carlton or Hritik, if you guys have any other later latest inputs, please feel free to share.

**Hritik**: [66:16] Yeah, so GA6 and 7 will definitely be get released before Wednesday, and most probably, GA8 as well. Deadline will be 21 and 28 December.

**Susmita**: [66:27] For all the assignments till GA8?

**Hritik**: [66:29] GA8 is 28.

**Susmita**: [66:32] 28th, and others is 21st, right, sir?

**Hritik**: [66:34] Yeah.

**Susmita**: [66:35] Okay. Thank you.

**Karthik**: [66:38] Sir, quick question. Again related to the assignments, is the PA assignment done, because they've been asked to create bots and my bot has been running for like almost two days now, and I I don't know whether it has missed anything or whether there's nothing new no new questions being sent. Same is true for GA6 as well. For question two, I have my bot running trying to find out if there are any more details being sent, and I've not found anything yet from the bot side and same problem, right? Like I don't know whether it have missed my bot has missed anything or there has been no updates. So, just wanted to check.

**Jayakrishnan**: [67:21] Hritik and Carlton, I'll I'll [laughter] redirect the question to you guys.

**Hritik**: [67:26] So, the P2 you are talking, right? So

**Karthik**: [67:30] Yeah, yeah. So, there was one update that I got early morning at 3:00 a.m. on Sunday. I had it running overnight and that was the only update that I see.

**Hritik**: [67:39] So, don't worry about that. It is running on Anand sir cloud. So, all the data that you have submitted, it is stored there.

**Jayakrishnan**: [67:47] No, no, no. Their their question is are there any more new questions?

**Hritik**: [67:51] Oh yes, there are possible any more new question. Before deadline, questions are possible.

**Karthik**: [67:58] So, one thing that could help is, for instance, now the bot is, as I said, right? It's been running since Saturday morning. The one update that I saw was on Sunday early morning like around 3:00 a.m. And after that, the bot has not, at least to me, has not reported that any new questions has been sent. The the problem is that I don't know whether there are no new questions

**Jayakrishnan**: [68:20] Got you. What is the what is the frequency of polling of the bot? I mean, I can help you over here, as in

**Karthik**: [68:25] See, I did I did not want to get blocked, so I kept it 5 minutes, right? Which I thought

**Jayakrishnan**: [68:31] I think it is too, I mean, 5 minutes is too frequent. I would actually put it once every 3 hours. And if you have a cron, running every hour might be a cleaner way of doing the same thing.

**Karthik**: [68:49] Okay. I mean, I I did a little bit unconventional approach. I did not do a API call, rather on my system itself, I'm just having it click the refresh games button again and again, just to see whether I get an update there. Right, so that way I did could not want to

**Jayakrishnan**: [69:04] That is nice. I mean, do that hourly, man. Hourly or, I mean, so basically increase the hours. The more you think is See, that's also a natural strategy, right? As in, you don't see you don't see any updates over over a 24-hour period, then I would reduce the frequency a little bit.

**Karthik**: [69:24] When I increase the frequency, it should not happen that something appears and goes away in 15 minutes.

**Jayakrishnan**: [69:30] So, Adwitiya has another alternate strategy to polling. Yeah, yeah, Adwitiya, you may want to share that with Karthik.

**Adwitiya**: [69:36] Sir, polling was something that I initially experimented with, but that was you know, affecting limits and on top of that, if you use something like Telethon, so there have been cases where, you know, you get banned and all that sort of stuff. Yeah, so so the alternative was to rely on that notification mechanism of Telegram. So, like what Telegram does is in its own structure

**Karthik**: [69:59] Yeah, it stores it. I know it stores it that there's a new action for you being sent out, right? So, I'm doing all three, so I'm doing that as well and at the same time, I'm having it refresh things.

**Adwitiya**: [70:10] No, no, no. I've got a Python wrapper that sort of connects my agent and to the Telegram bot. So, what it does is it acts as an sort of a non, you know, supervised interface. So, what it does it it notices that there is a new message or specific activity in the bot, then wakes up the agent, hands it the task, so that automatic polling is so, ideally, Telegram doesn't even detect that, you know, the bot or I have seen the message. So, it also drastically reduces the chances of getting your account banned.

**Karthik**: [70:46] Okay. Let me check that. Sure.

**Jayakrishnan**: [70:51] Karthik, you can DM Adwitiya to get more information on and it's completely fair, and anyone can DM Adwitiya and get understanding of what the strategy is.

**Adwitiya**: [71:02] Sir, sir, in the spirit of TDS, I'll be very frank, even I don't have a complete understanding of what it built. So, I used like the earlier message I had sent, right? The logging part. So, this time what I wanted to do was that something that doesn't even require me to intervene for the building part also. So, I just wrote down my final aim in a LLM for ChatGPT at just medium level, minimal usage and gave it just one tool, web search. Asked it to create the architecture, plugged it into Claude Code to execute the architecture, and just one thing that I did was I asked it to actually test it on a Codex binary in its cloud computer before sending me the code or having me test it and then report any errors. So, that worked remarkably well. Like it was just one shot, all the files worked as intended, and it took me less than 20 minutes to set up the entire agent.

**Jayakrishnan**: [72:01] So, Adwitiya, one thing that you may want to actually do is do a trace of what the agent did, its own individual conversations, so to speak.

**Adwitiya**: [72:11] Sir, I that's what I said. I didn't use the agent, because see, the agent, the thing was it was affecting limits and on top of

**Jayakrishnan**: [72:18] No, no, no. The exact binary that you wanted, if you can get the JSONL of that conversation and

**Adwitiya**: [72:24] Oh, the binary. Okay, okay, sir.

**Jayakrishnan**: [72:26] Okay, so if you can get the the conversation that created this binary, right?

**Adwitiya**: [72:30] Yeah, yeah, sir.

**Jayakrishnan**: [72:32] Don't look at the polling mechanism. I'm more interested, see, you are more interested in what it created than I mean. And for all those people who are talking of digital life and other things, there is a there's an awesome movie in Netflix which talks about where the entire I mean, you the view itself is you have all the information coming in in a It's called I mean, forget the name, the guy in International is the Clive Owen is the lead in that, and they are part of a detective agency and it it actually The moment a crime happens, all the associated information and it's it's visible in your eyes and it is plugged in like that. I think Entity or something like that is the name. I forget the name of the movie. If you get a chance, do see it. It is amazing, and it shows the utopia that is going to come, in general. But it's a nice exercise, in general. I mean, when you see these kind of things also emerging as part of the entire It it looks almost like a a a video game in itself. So, that would be, yeah, in case you are able to see it. I forget the name of the thing. I'll I'll try to find out.

**Karthik**: [73:51] Is it an old movie?

**Jayakrishnan**: [73:52] No, no, no. The last two years, it couldn't have been too earlier than that. It's called Entity or something like that. Or Anon Anoni.

**Susmita**: [74:05] Anon is a movie there in Netflix, a sci-fi thriller.

**Jayakrishnan**: [74:09] Yeah, Anon, Anon. Anon, I think. 1 second, I'll just do a check right now itself.

**Karthik**: [74:17] Yeah, I've seen it. I think it's where you walk and automatically the person's name and details gets appears right in front of you when you are walking.

**Jayakrishnan**: [74:25] A little more than Terminator-ish. But I don't think it is there in India Netflix. I saw it in Netflix only, but I'm not able to see It's not there in my history also, so, my list, recently watched.

**Karthik**: [74:45] Sir, I have one one more question, and that's a little bit of concern that I have and I don't know how other students are working with this, is the part with security. Like see, we get the questions and everybody just rushes for the answers. Now, same thing I also do. The one thing that right now, my this thing is doing, my agent is doing, the one that I've written, it's and even now that I have my browser open, it says that, you know, "Open code browser started debugging this browser," right? Now, this this has all my Gmail and everything open. Okay, I have no idea and I'm hoping it's only reading the tab where my Telegram is open, and it doesn't read anything else. And the same thing and I'm and I try to solve some of these problems with as minimal information as possible that I'm sharing with the agent. That's one of the reasons why I did not, you know, create the API IDs and everything, because I had to share my I would have had to share my phone number and all of that. So, that's one of the concern that I see and I don't know how other students are handling, is while they're solving this problems, they need to make sure that, you know, when they are running these agents, what data does it collect? I mean, if they if it runs a script on their system, how much of the disk does it scan? Like, you know, what does it collect from there? All of those things is something which I don't know whether everybody pays attention to.

**Jayakrishnan**: [76:09] I don't think 80% of them pay attention to this Karthik, and I mean, the way things are evolving, so if you actually see, I mean, I am very well aware of the security limitation. So, what I would do is I'll put a get a cloud VM, sandbox it, and run it through headless, run it most of the tasks over there. That would have been the cleanest way of doing it, and I think in some of the discussions, we have actually seen doing it. But see, the other part of it is, for all that you know, Google is doing much more worse than or your Insta, your I mean, each of them is having a fair share of your data across tabs also getting collected, right? Of course, they are not revealing it. The the realistic that I could sense was we were having a conversation, I mean, internal family we were having a conversation and suddenly, I see a lot of Amazon ads related to a specific product. Okay? I'll tell you the biggest scare that I got. In one of my college group, we were discussing about consent. Consent and Article 498 a lot. Suddenly, I'm getting thrown into a lot of ads. I mean, my Gmail interface is throwing me a lot of ads, not just Gmail, Facebook, I'm getting notifications in Facebook, which is actually I mean, I mean, the kind of groups that you should these are these groups might be relevant to you. And see, WhatsApp is end-to-end encrypted, right? [laughter] That's the claim.

**Susmita**: [77:54] That is the myth, sir.

**Jayakrishnan**: [77:56] No, to a certain extent, yes, but there are other ways of doing this also, right? I mean, it's not just, I mean, we are knowingly giving out a lot of data. So, what is the I mean, so what is the greatest security threat that you have? I mean, deepfakes can actually do a lot more with minimal of your social information, right? And that's why I I mean, I said I mean, so there are in this movie, how they make sure that they're not being unnecessarily used is, they make sure that most of their things are analog. They use analog for a lot of things. So, so Karthik, if you ask me what is the security threat, I would say it is compared to what is happening outside the TDS ecosystem, it is absolutely what do you say? I don't think there is too much of a problem, because almost all your data is out there. So, what extra can you give? [laughter] Is the is the next part to it. But yeah, I mean, frankly if you

**Adwitiya**: [79:05] If you're talking about security, so I I was like I am one of the few who are quite conscious of what actions AI is taking on my behalf, or, you know, what exactly it is doing. So, initially, I was hesitant to even set up an agent on my machine, because you know, it's less about security and it's more about stability and they have to, you know, system snapshots is one thing, but having

## Chat

> 00:00:48.696,00:00:51.696
> Adwitiya Chauhan: Good evening, sir
>
> 00:00:54.537,00:00:57.537
> Carlton D'Silva: hi anand. sorry cant come on mic at the moment
>
> 00:01:22.599,00:01:25.599
> HRITIK ROSHAN MAURYA: https://discourse.onlinedegree.iitm.ac.in/t/i-am-not-able-to-participate-in-tds-project-2-cause-i-am-not-from-a-privileged-background/221857/11?u=hritikroshan_hrm
>
> https://discourse.onlinedegree.iitm.ac.in/t/what-setup-are-you-using-for-overnight-tds-work/221881/5?u=hritikroshan_hrm
>
> https://discourse.onlinedegree.iitm.ac.in/t/project-2-not-opening-in-tds/221773/2?u=hritikroshan_hrm
>
> https://discourse.onlinedegree.iitm.ac.in/t/ga-7-not-released/221836/2?u=hritikroshan_hrm
>
> https://discourse.onlinedegree.iitm.ac.in/t/which-ai-agent-are-you-using/221804/7?u=hritikroshan_hrm
>
> 00:07:43.095,00:07:46.095
> Anand S: https://forms.s-anand.net/
>
> 00:09:00.739,00:09:03.739
> P S: second game?
>
> 00:11:35.407,00:11:38.407
> P S: 606
>
> 00:15:30.345,00:15:33.345
> P S: GA2??
>
> 00:15:48.775,00:15:51.775
> Swarnam Palaniswamy: Yes, assuming so
>
> 00:15:50.501,00:15:53.501
> Jayakrishnan Warriem: Yes, the current term GA2.. Assuming GA2 deadline is this week
>
> 00:16:38.712,00:16:41.712
> P S: oh ok
>
> 00:20:14.707,00:20:17.707
> ABHISHEK PARMAR: 600
>
> 00:20:19.153,00:20:22.153
> Jayakrishnan Warriem: Mean - 400
>
> 00:20:22.015,00:20:25.015
> Kartikkumar: 650
>
> 00:20:23.311,00:20:26.311
> SUSMITA BHATTACHERJEE: 590
>
> 00:20:25.172,00:20:28.172
> Swarnam Palaniswamy: 700
>
> 00:20:26.408,00:20:29.408
> 24DS3000094 R SHUNMUGAM: 450
>
> 00:20:29.153,00:20:32.153
> Carlton D'Silva: 500
>
> 00:20:29.880,00:20:32.880
> P S: 600
>
> 00:21:04.807,00:21:07.807
> HRITIK ROSHAN MAURYA: 500
>
> 00:25:31.451,00:25:34.451
> HRITIK ROSHAN MAURYA: https://discourse.onlinedegree.iitm.ac.in/t/can-an-ai-outguess-tds-students-my-first-research-experiment/221339
>
> 00:31:59.538,00:32:02.538
> Anand S: https://www.s-anand.net/blog/prompts/pending-actions/
>
> 00:41:10.550,00:41:13.550
> Adwitiya Chauhan: In a way, "logging" actually helped me alter my approach for plan-limit management when I was trying to set up the bot for P2. Now, that single new approach is effecting my entire view on what Agents CAN do and what they NEED to do for me and when I need an agent or just a simple chat with an LLM would suffice.
>
> 00:43:08.037,00:43:11.037
> Jayakrishnan Warriem: Yes, but I would add on and say that with new GAs you will have to go back and look at what kind of meta decisions  you made in this exercise..
>
> 00:44:42.021,00:44:45.021
> Jayakrishnan Warriem: Suggestion: You should put this in a datasette for people to experiment with visualizations and insight generation. Datasette now has a lot of agentic capabilities
>
> 00:51:01.921,00:51:04.921
> Jayakrishnan Warriem: This is similar to a Confidence Based Assessment that we have seen in MOODLE interface.
>
> 00:52:17.418,00:52:20.418
> 24DS1000121 ULAGAOOZHIAN: You are 100% correct sir !!
>
> 01:01:43.432,01:01:46.432
> Kartikkumar: can we get transcripts of these sessions?
>
> 01:02:07.772,01:02:10.772
> Jayakrishnan Warriem: look into https://talks.s-anand.net/
>
> 01:02:17.693,01:02:20.693
> Jayakrishnan Warriem: All transcripts, summary etc are available here
>
> 01:02:18.891,01:02:21.891
> P S: you can it from Anand sir's blog
>
> 01:02:26.956,01:02:29.956
> P S: get it*
>
> 01:03:22.030,01:03:25.030
> P S: thank you sir
>
> 01:06:41.299,01:06:44.299
> P S: storm is coming
>
> 01:06:49.759,01:06:52.759
> SUSMITA BHATTACHERJEE: Tsunami
>
> 01:07:56.147,01:07:59.147
> P S: yup..
>
> 01:08:08.096,01:08:11.096
> Swarnam Palaniswamy: :(
>
> 01:09:23.678,01:09:26.678
> Adwitiya Chauhan: Sir, we can also bypass polling
>
> 01:10:27.533,01:10:30.533
> ABHISHEK PARMAR: just /test_agent
>
> 01:11:16.231,01:11:19.231
> Carlton D'Silva: what i got from today's session is its high time i logged my "entire" digital life and us ai to find optimisations to my personal life.
>
> 01:12:05.818,01:12:08.818
> HRITIK ROSHAN MAURYA: soon ai will clone us in digital
>
> 01:12:25.490,01:12:28.490
> P S: 🤐
>
> 01:12:27.099,01:12:30.099
> Carlton D'Silva: i am sure thats true ... thats why i am experimenting heavily on local ai
>
> 01:12:36.012,01:12:39.012
> HRITIK ROSHAN MAURYA: https://youtube.com/shorts/XYjgmrHa4xs?si=R_Tq8X1wN4y4-lXQ
>
> 01:13:04.089,01:13:07.089
> Swarnam Palaniswamy: Argentina govt is already trying to create digital version of the people
>
> 01:13:20.270,01:13:23.270
> Swarnam Palaniswamy: Peter Theil is helping there
>
> 01:13:25.085,01:13:28.085
> P S: Great..
>
> 01:13:59.082,01:14:02.082
> HRITIK ROSHAN MAURYA: https://aidemos.atmeta.com/brain-perception-decoder/
>
> 01:14:53.599,01:14:56.599
> P S: Anand sir was able to do that in post rOE ideation session
>
> 01:16:07.404,01:16:10.404
> Adwitiya Chauhan: Solved it with AI. Use AI to setup the agent.
>
> 01:16:42.501,01:16:45.501
> HRITIK ROSHAN MAURYA: I guess 99.99% don't check what ai is doing.
>
> 01:16:54.705,01:16:57.705
> HRITIK ROSHAN MAURYA: Small 1 percent ask agent itself what you have seen
>
> 01:16:55.952,01:16:58.952
> Swarnam Palaniswamy: 100% sir
>
> 01:17:01.682,01:17:04.682
> Swarnam Palaniswamy: Google collects every thing
>
> 01:17:19.779,01:17:22.779
> SUSMITA BHATTACHERJEE: Nothing is personal when you are on android
>
> 01:17:19.905,01:17:22.905
> Swarnam Palaniswamy: True, I have seen such ads sir
>
> 01:17:39.580,01:17:42.580
> P S: it has ears as well
>
> 01:17:54.100,01:17:57.100
> Swarnam Palaniswamy: Just after talking to a friend, I have seen similar ads in Google
>
> 01:18:00.072,01:18:03.072
> P S: eyes, ears, everything
>
> 01:18:16.839,01:18:19.839
> 24DS3000094 R SHUNMUGAM: True
>
> 01:18:25.536,01:18:28.536
> Swarnam Palaniswamy: Sometimes, I ask my friends to keep phone in Airplane mode, when we meet for coffee
>
> 01:18:45.777,01:18:48.777
> Carlton D'Silva: thats why there is a market for the paranoid. Not android and not ios
>
> 01:18:55.811,01:18:58.811
> Swarnam Palaniswamy: ok sir
>
> 01:18:58.429,01:19:01.429
> Carlton D'Silva: degoogled phone
>
> 01:19:26.149,01:19:29.149
> Carlton D'Silva: okay nice discussion ... signing off

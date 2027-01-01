# Transcript

<!-- "The Art of Storytelling with Data": Anand S (CEO, Gramener) interviewed by Kunal Jain (founder and CEO, Analytics Vidhya) for episode 1 of the Leading With Data podcast, released 13 September 2023. Recording date not public. Video: https://youtu.be/ZGbbWVy4K0A (Analytics Vidhya, uploaded 11 Oct 2023), 48:04. The first 27 seconds are a trailer cut from 27:28. Machine transcript made 31 Dec 2026 with gemini-3.8-flash in two chunks; timestamps match the YouTube video. Speakers confirmed by the name tags on screen. Compared with YouTube's captions and a Whisper large-v3-turbo run; repeated words, "uh"s and false starts trimmed. Doubtful passages were re-read by two Whisper models. Not proofread by ear. A word in brackets inside a sentence was heard by only some of the machine readings. [Square brackets] mark our notes. Bold marks passages worth finding, not emphasis in the voice. -->

**Anand**: [00:00] **The last time I felt that the world had changed around me this much was when Google was launched.**

**Kunal**: [00:05] Oh wow, okay.

**Anand**: [00:06] That was at google.stanford.edu. This basically means I never need to learn stuff. I can look up anything.

**Kunal**: [00:13] Right.

**Anand**: [00:15] And **with LLMs coming in, now I realize [shit,] I never need to think. I just need to learn how to get things to think for me.**

**Kunal**: [00:32] Hi Anand, and welcome to our show, Leading With Data. And thanks for, you know, taking time out from your busy schedule and, and the travel which has been you know, ongoing for you. But really looking forward to the discussion. For our audience, Anand is you know, someone who has been there with our community for now last five years, or probably longer. Actually, you have been at DataHack Summit since 2017. And I've loved every session you have done at DataHack Summit and, and each of your talks. So, so I hope I'll, I'll walk out with some insights about how to create that magic by the end of the discussion today. So, welcome Anand.

**Anand**: [01:15] Thanks for having me, Kunal.

**Kunal**: [01:17] Great. So Anand, I'll actually start at, you know, your talks and, and the magic you create. So you know, I've now as I said, I think I've attended probably five four or five talks on DataHack Summit a few others. You had done, I think I had attended one at Fifth Elephant, if I'm not wrong, and then a few online sessions as well. And every time I just you know, walk out being wowed about how you go about narrating the story and the visualizations. So can you walk us through, you know, what goes behind creating these talks and how do you approach it? So, assuming, let's say, that you have to create a talk on on a new topic or a new story you have in mind, how do you go about doing it? And then what what does the process or the how does it evolve over time? It would be great to hear that.

**Anand**: [02:15] **There are usually two kinds of talks that I deliver. One that is aimed at teaching, and the other that is aimed at learning.**

**Kunal**: [02:22] Okay.

**Anand**: [02:24] **The learning talk is where I pick something that I don't know enough about.** I say I've got to become good enough to be the master at this topic, and that's why I'm picking that topic.

**Kunal**: [02:37] Okay.

**Anand**: [02:38] And it gives me a deadline. It almost gives me,

**Kunal**: [02:42] Very interesting.

**Anand**: [02:42] a slot or, say, a schedule to work against. Those talks are usually hit-and-miss, in the sense that the stories that come out of that may not be good, because I'm trying them out for the first time. But that's what provides the raw material for many of my subsequent talks, because I know what aspect worked, what aspect doesn't work. And I will be conscious of the use of the word "aspect", because it's not that a talk or the material itself doesn't work. Some things will work, something will not. And it's about discovering what works. So, put another way, I get raw material for talks, and raw material for creating stories, by trying out new areas. And in the process, I also get the benefit of learning something new.

**Kunal**: [03:31] Mhm.

**Anand**: [03:33] The second is, and the second kind of talk is where I aim to teach. And that is assembling what has worked well in many of my earlier talks, picking just the parts that were interesting and stitching it together into the final talk.

**Kunal**: [03:51] Okay.

**Anand**: [03:51] What is interesting in a talk may not necessarily be even content-related. To give you an example, I was exploring a talk on the use of comic characters.

**Kunal**: [04:06] Okay.

**Anand**: [04:08] It struck me that while there are many interesting things about automating comic characters, one particular story particularly resonated both with me and the audience, which is that as a kid, I wanted to draw cartoons for Disney.

**Kunal**: [04:24] Yeah.

**Anand**: [04:26] And the reality is I can't. If I put a gun to my head, I can't draw. So I failed. But, because I put together, along with my colleagues, this comic generation API, and I was effectively using their drawing skills combined with my programming skills, which happened to be used at Star TV, which got acquired by Fox, which got acquired by Disney, I ended up drawing for Disney in a really indirect way.

**Kunal**: [04:56] Amazing.

**Anand**: [04:59] Now here's the thing: **this is an interesting story, but has absolutely nothing to do with the technology behind or the data behind the talk itself. And that's what I mean when I say it's not that the storyline necessarily has to be something that strengthens the content directly. It can be something that augments the content in a different way, and it literally is a story around it.** So I try these out, whichever works, distill those, and then it gets into the talk. Which basically means two things go into supporting many of my talks. One is the quantum of raw material that goes in, experimentation and trying out with different audiences and with different topics. The second is a certain amount of creativity in going beyond what the content itself is about, and taking the liberty to stitch together unusual stories.

**Kunal**: [05:57] Right, right. And just want to, maybe, go a level deeper, right? So I'm presuming a lot of what you do in the talks where you are learning would ultimately go into the teaching talks. So let's pick up the learning talk. There again, as a process, do you kind of do as much research first, or you, let's say, stitch a story, and then find the data points? I mean, how does the actual creation or the research phase happen?

**Anand**: [06:32] **What I find is that purpose-driven learning works better than systematic learning.** What I mean by that is if I pick up a book or an API's site and go through it end to end, I learn less than if I pick up a problem and try and solve it.

**Kunal**: [06:50] Mhm.

**Anand**: [06:51] I also find that if I pick a problem that I'm interested in, I'm more likely to get to a solution than a problem that I'm just making up. So my first task is to figure out a problem that I want to solve, for whatever reason. For example, I decided that I need to learn social network analysis. So the first part was figuring out what kind of social network problem would I care about? And one of the answers that came to me just for, you know no no explicit reason is: if Govinda wants to act with Angelina Jolie, what is the network of actors that he would connect with to get to Angelina Jolie? And, no, my initial thought was not necessarily Govinda and Angelina Jolie. I probably started off with Rajinikanth and someone else, in some shape or form. But, just eventually said, "Okay, how would two actors connect with each other?" And a related question: who are the actors who crossed over from the North to the South, or who are in between multiple regions? I want to know the answers to these questions. So I said, "Okay, now I have a problem. Let's go about solving it." Which is the second. And the second part is a whole lot easier, because now I have something that I'm interested in. I have something that is also related to the topic. The rest is just doing it.

**Kunal**: [08:13] Right. And so in this phase, you have almost started taking the creative liberty which you kind of mentioned. So this happens at the start, when you are also just thinking about the research. So the storyline formation and some of these dimensions maybe, in which you want to explore, that happens the start. Is is that how it works? Or that evolves, and?

**Anand**: [08:43] When it's a talk that I'm planning to learn about.

**Kunal**: [08:47] Mhm.

**Anand**: [08:48] If it's a teaching talk, it works the other way, because I already have the raw material. And then I think about, "How do I stitch it together to form an interesting story?" For example, one of the TEDx talks that I gave it was TEDxWhitefield, if I remember right, was, I honestly had no idea what the theme was going to be. So I said, "Let's look at all of the interesting anecdotes, examples, datasets, stories that I have. Put it together. And what is an interesting way of stitching it together?" Now, I've worked a fair bit on education. I've worked a fair bit on politics. I've worked a fair bit on a variety of public topics, geospatial analysis. And so when threading through this, it struck me that one thing that I can stitch together as a common topic is: when a person was born, where a person was born, how a person was born, what a person is born as, how all of these affect them in each phase of life. So, the theme ended up being, "How your birth determines your life."

**Kunal**: [09:54] Wow.

**Anand**: [09:54] Now that's a case where I get to the topic by picking from raw materials, and then do a little bit of filtering to say, "Okay, this fits the topic well. This doesn't fit the topic well." So, to summarize, if it's something that I'm looking to learn, I pick an interesting problem first. If it's something that I'm looking to teach, then I pick the base, and then stitch together what is an interesting story around it.

**Kunal**: [10:17] Great. And you know, between the two phases, and maybe they're interrelated, so they aren't two phases in terms of how the talk comes out, which is more kind of impactful? So is it that, you know, getting these questions is the most critical part, or is it that, you know, that creative liberty, or you know, just what are those dimensions where you would want to explore, that's usually the most? So what's the most critical part in the process, and then where do you I mean, where would you want to focus the most in order to bring the talk out in the most impactful manner?

**Anand**: [10:55] Got it. I don't know, and I think it may vary from person to person. Let me explain. There are a number of data visualization stories that I've created over the last close to a decade, decade and a half. And yet, a few of the stories that I had created in 2011, including, for instance, a visual analysis of the Mahabharata, and an analysis of birth dates, are stories that people still remember more so than almost any of the stories that I've told later on. Which tells me that **the content totally matters.**

**Kunal**: [11:33] Right.

**Anand**: [11:34] Having said that, what I've also realized is that **a big part of it was because of the way some of those stories were told.** For example, when I would tell people that elder children tend to score more, they'd say, "Yeah, I could have guessed that." So I changed the narrative to say, "Do you think the sun sign affects the marks of a child?" At which point, they start to think, "Yeah, no, that can't be." And the reality is yes, it does, which makes it a hell of a lot more memorable. When I talk about a network of the closeness of characters in the Mahabharata, it's interesting, but it's only when I started narrating it as, "Let's find out which Pandava is Draupadi's favorite," that it started becoming more memorable. And, therefore, **how you tell it clearly has a strong impact.** And what I've found is that people sometimes remember the how I tell more than the content. Like, for instance, I mentioned that I, therefore, drew for Disney. People don't remember the content of the talk, but they do remember that I achieved a childhood ambition through something to do with technology, and nothing to do with drawing, actually.

**Kunal**: [12:44] Yeah.

**Anand**: [12:45] So to your question, "Which of these is more important?", I don't know. I haven't been able to figure out a pattern. In fact, I do believe that one can definitely compensate for the other. So even if someone has a poor style, or even if someone has poor content, I believe that you can quite with some effort, you know, offset the deficit quite well.

**Kunal**: [13:11] Got it, got it. Great. So, so essentially in the learning talks, you spend the time researching about it, where some of these creative questions come in. And once the, let's say, storyline is ready, that is when you would spend time on what's the best way to bring it out, and narrate the story. So there is explicit kind of thought on what could be the best way to bring out these to fine-tune the story.

**Anand**: [13:41] Absolutely. In fact, there are a number of talks which I give that I prepare for just an hour before the talk. It's usually on the taxi ride to the place. And the only thing that I do at that time is write down the storyline. The content is all there. It's usually just demos. I just need to know in what order to jump across those. For which, the only thing that's required is a storyline. So that is certainly a critical element. If someone has a good storyline, which is literally the titles of the slides that you're going to be talking about, and just narrating that storyline can cause an impact, the rest is detail.

**Kunal**: [14:21] Right. And very interesting. And does this change when you are doing the teaching talks? I mean, obviously, the mode has changed, because you now are stitching different things, but I mean, do they, a, do they necessarily come together coherently to form an overall story? Because these are kind of modular pieces. You're bringing it together.

**Anand**: [14:46] Yeah. No, and part of the trick is in figuring out something that is coherent. That is one half of it. But the reality is given a heterogeneous bunch of topics, no one theme will fit them perfectly.

**Kunal**: [15:00] Correct.

**Anand**: [15:00] After that, it's two steps. **Step one: drop what doesn't fit.**

**Kunal**: [15:04] Mhm.

**Anand**: [15:05] **Second: make what is remaining fit better.**

**Kunal**: [15:09] Mhm.

**Anand**: [15:10] So you take specific aspects of an analysis and talk about it. To give an example, we were working with Karnataka marks data, and found a variety of interesting things, like government schools tend to be, on average, worse than private schools in terms of marks, but the best government schools are on par with the best private schools. Which is a useful and interesting piece of analysis, but is something that I discarded, because it did not fit with the theme of my TEDxWhitefield talk, which was how your birth shapes your life.

**Kunal**: [15:45] Right.

**Anand**: [15:46] Instead, what I took was that aspect of the Karnataka marks analysis where children born in coastal Karnataka score higher than children born in central Karnataka. And that fits, because I can talk about the place of birth influencing your life.

**Kunal**: [16:01] Right, right.

**Anand**: [16:03] That's what I mean by making a topic fit a theme.

**Kunal**: [16:06] Got it, got it. And you know, so these are essentially the talks which you are doing in open kind of subjects. How much does that translate in terms of the workflow, etc., in, let's say, the work which you do with your clients? Does the process kind of remain same, or it's a very different set-up? So you

**Anand**: [16:30] It's 50% different. There are clients for whom we do almost exactly the same kind of work, just that it's with private data. So, for example, a med-tech company said, "We want to reduce our distribution costs." Great. So how does one go about doing that? And for me, it's again the first step is the learning process. So I was curious: who are the customers who will be impacted if they try to reduce the overall cost, and how is it that they can go about reducing the cost for sending it to a customer? So I started playing around. Found that there is one particular case where on a given day, from the same location to the same location, for the same customer, for the same medicine, using the same carrier, using the exact same route, there were 32 shipments on one day.

**Kunal**: [17:23] Okay.

**Anand**: [17:25] Crazy. I mean, look, that's like calling the FedEx guy 32 times to your house and saying, "Look, to that particular house, I have 32 parcels, but I will call you 32 times."

**Kunal**: [17:33] 32 times. Yeah.

**Anand**: [17:35] Which is crazy. Now, here's the thing. It forms a story only when I get to some point where I say, "[Shit,] that's crazy."

**Kunal**: [17:43] That's crazy, yeah.

**Anand**: [17:44] "Why would that ever happen?" Only then it becomes memorable. So it's exactly the same process, just with private data, and then convert it into an application that delivers the same story that I would narrate in some kind of, say, storytelling form. But that is only 50% of what we do with clients, because the other 50% is while in a talk people expect a finished work.

**Kunal**: [18:15] Yeah.

**Anand**: [18:16] While working with clients, they expect two things that are different. One: to be involved as part of the process, so there's a lot of working process output that goes along. Second: it is the ability for them to be able to deliver such insights. So, quite often, they say, "Give me the raw material for me to be able to play around. I don't want you to come up with the answer. I want me to be able to come up with the answer."

**Kunal**: [18:38] Mhm.

**Anand**: [18:40] So when it comes to that, what we do is more tool-building or solution-building that empowers them to find the story and narrate the story. In that sense, it is different.

**Kunal**: [18:49] Okay. And then for that specifically, right? So if you're, let's say, building a tool or a dashboard for a client to bring out those stories how does that process work? So do you focus on a few specific questions which the client would want to answer, or or it would be a mix of, let's say, exploratory data, as well as some insightful questions? So so how does that happen?

**Anand**: [19:17] It's a mix, and it's unfortunately hard to figure out which of these we should go for. Answering a question or exploration. But in both cases, we need some clarity on what problem the person is trying to solve.

**Kunal**: [19:36] Right.

**Anand**: [19:37] So **let's start with what I call explanatory dashboards versus exploratory dashboards.**

**Kunal**: [19:44] Right.

**Anand**: [19:44] **In an explanatory dashboard, there is a specific problem that the person is trying to solve, hopefully, which will lead to a specific action, which will have an impact.** And it's important that we get to know what that is, so that everything is aligned towards that one objective. For example, let's say it's a real estate company that owns a bunch of hotels, and is trying to decide which hotels I should hold, and which hotels I should divest, or sell. In that case, there is only one thing that we want them to know, which is: hold these, and sell these, and why. So the entire decision-making process is structured in a way that they can answer the question, "What should I do, and why is that the right choice in a sequence?" Now, figuring this out is non-trivial. Quite often, the client doesn't know it, that this is what they want. But if we figure it out, and we execute effectively against it, it becomes effective.

**Kunal**: [20:45] Mhm.

**Anand**: [20:46] The second scenario, which is exploratory, is where the client says, "I don't want to solve a problem. I want the capability to solve a problem." That becomes trickier, because then we have to enable a wide variety of interactions. And over the years, we've learned what kinds of interactions people usually want at what stage.

**Kunal**: [21:09] Mhm.

**Anand**: [21:10] For example, Excel is a great tool, and caters to just so many needs, that in many of the cases, what people really need is Excel that can work on top of their data and their business logic. It may be larger than what Excel can hold, and it may be far more complex than what Excel can hold, but that's exactly what they want. For example, somebody may say, "Look, what I need is a pivot table of all of the reviews about my product versus a whole bunch of topics."

**Kunal**: [21:42] Sure.

**Anand**: [21:43] Except that if I had the raw data, I'd be able to do it, but I don't really have those numbers. So, "I want a machine learning system to be able to figure out this review actually belongs 85% to this topic, only 20% to this topic, and so on. So fill out the numbers using some kind of magic or AI, or whatever, but I really just need an Excel sheet, because from there I know exactly what to do." Fine. In that case, all of the capabilities that one needs to provide in an exploratory dashboard are sorting, filtering, searching, pivoting, grouping, charting, all of that.

**Kunal**: [22:17] And the algorithm which is coming up with that numbers.

**Anand**: [22:21] Exactly, which is the precursor to it. The same thing would work in and, for instance, somebody may say, "Look, what I want is I've got a bunch of... a table of numbers in a hundred PDF files. Go extract that, and then I kind of know what to do." In which case, we are providing capability to do certain things. In those cases, it is relatively hard to say, "Give me the problem that you're going to solve." They don't know, and we need to take that next level of maturity to say, "Here are the ways in which they can solve the kinds of problems, and go ahead with it."

**Kunal**: [23:01] Mhm. And does that become a challenge, because I mean, for example, in some of the discussions with you know, some of the projects I have been involved with, it usually ends up being a very open you know, question. For example, in one of the insurance companies we were working with they said, "We would want to look at, you know, every possible interaction effect with agent demographics." So based on whether the agent is from a particular city, how much time they've spent there, what kind of car do they drive, and potentially a lot more other vectors, ultimately linking to the performance or, you know, how the agents are. So how do you kind of zero down on what what could go in the dashboard, or, you know, what does the process look like?

**Anand**: [23:54] If it is completely open-ended, in other words, somebody said, "Here's the data, and go build what you will," then we've narrowed this down to a bunch of principles, which, incidentally, a part of which was the subject of my last DataHack Summit talk, was: here is what people are invariably interested in. **They want the capability to find out which is most important, which means everything should be sortable. Everything.**

**Kunal**: [24:21] Right.

**Anand**: [24:22] **They want the capability to zoom in into a particular area, which means everything should be filterable.**

**Kunal**: [24:28] Right.

**Anand**: [24:29] **They want the capability to be able to find a specific needle in the haystack, which means that all the way across the hierarchy, you should be able to search. But it's not just any arbitrary search, it's an incremental search, search-as-I-type.** And the reason that's important is because, as I progressively go further, a, I will discover adjacencies that I'm not earlier aware of; and I may discover that what if I'm spelling it wrong, and the search-as-you-type, when I hit that wrong character, I can say, "Oh, this is where I made a mistake." So that becomes pretty powerful. I want the capability to be able to highlight pretty much any of the details. Put another way, I may be initially interested in one particular column, let's say, what's the sales? But when I find that something has a relatively low sales, I want to know whether that's because the sales was low or the returns were high. So, I want the ability to add those details around it. So what I just did was listed four principles, which is: sort everything, filter progressively, search incrementally, and highlight details. Which you would want to include in any dashboard that has the capability, and there are four more that are slightly more advanced, which, I think, are again part of the common capability. It's a trade-off, however, to say, do we want to provide people with all of these capabilities in the dashboard itself? Or would they just export after they've gotten a first cut, and play around with that?

**Kunal**: [26:01] Yeah, yeah.

**Anand**: [26:01] In the sense that there are several good tools for pure exploratory analysis, or just take it into a Jupyter Notebook. So, quite often, we end up coming up with a two-phase approach to exploratory analysis, where the first phase is about extracting the right subset of data, which is something that the other tools may not do, which could, for instance, just do OCR, do a round of filtering, do a round of summarization in any kind of exploratory way. And then, push it into maybe Excel, where they download and then analyze it however they want. That's a good option, too. To summarize: a, there are a set of principles that one can apply for any kind of good dashboard...

**Kunal**: [26:40] Right.

**Anand**: [26:40] exploratory dashboard, but you don't necessarily need to go the whole hog; you may choose another tool as the second phase.

**Kunal**: [26:47] Yeah, yeah. And then you can also choose which out of, let's say, these eight principles would you—are more critical, and then you would want to use depending on them.

**Anand**: [26:56] Exactly.

**Kunal**: [26:57] Right. This has been there on my mind with, you know, in terms of use of generative AI. So, I mean, there are a whole lot of different use cases, but what I want to focus on is, you know, as someone who is, you know, really great at building these visualizations and data stories, how has been your experiments with generative AI, and then, you know, how do you feel about it?

**Anand**: [27:28] **The last time I felt that the world had changed around me this much was when Google was launched.**

**Kunal**: [27:34] Oh wow, okay.

**Anand**: [27:35] And that was at google.stanford.edu at that time. This basically means I never need to learn stuff. I can look up anything.

**Kunal**: [27:43] Right.

**Anand**: [27:44] **And with LLMs coming in, now I realize [shit,] I never need to think. I just need to learn how to get things to think for me.**

**Kunal**: [27:50] Correct, correct.

**Anand**: [27:52] **It is that transformational.** So, how do I see it changing the way I work? By and large, I've stopped coding. I just tell LLMs to code for me. And there have been a few applications that I've built that are 100% LLM generated. I was looking at a multi-trend chart. I said, "Given this kind of a data format, generate a chart that'll draw a line through each of these categories." And it did. Then I added a comment, I typed that out, "This is fine, but what I actually want is to draw circles at each one of those nodes, and the size of the circles should be based on this data." It made that change. "Now, fine, I want a tooltip when I hover over those circles." It did it. "Look, this isn't quite working well. When I hover over something, I have to hover exactly over it, and some of those circles are small. So change it so that, no matter where I am, it finds the closest circle, and hovers over that." It did that. And it did it in a way that was computationally expensive. So I'm experienced enough to know that that's going to be slow. So I said, "No, don't use that, use a quadtree algorithm to do that. So modify this program to use a quadtree algorithm." And it did. In other words, I did not write a single line of code.

**Kunal**: [29:10] Right.

**Anand**: [29:11] And the solution works beautifully.

**Kunal**: [29:14] Wonderfully.

**Anand**: [29:16] And this is one kind of assistant. So the way I'm thinking about it is what generative AI has given me, specifically large language models, is the ability to create assistants.

**Kunal**: [29:28] Right.

**Anand**: [29:30] So in this particular case, I just created an assistant who will code for me, and I can create multiple such assistants. I can create an assistant for any of a series of different topics. So one of the common tasks that comes to me is—actually, I cited this as an example—given a topic, or given, let's say, a feedback, find out which topic this is closest to. Or fuzzy matching. I have a column of customers from Source A, I have a column of customers from Source B. Normally, what I do is VLOOKUP, but it needs to be fuzzy, so I do some transformations, blah, blah, blah. Now, instead, I tell this assistant, "Here's column A, here's column B. Find the best matches, knowing that A is a subset of B, mostly." And it tries it. We can do smarter things with embeddings, and so on, but it ultimately gets the job done. Now, that's a different kind of assistant. Now, I also use it to create ideas for me. I want to learn by experimenting. So I use it as a self-help coach, and I create a self-help coach assistant. Now, if that is the case, I'm only limited by my imagination in the kind of assistants that I need.

**Kunal**: [30:46] Right.

**Anand**: [30:47] Which is particularly a problem for me, because I'm the kind of person who would not ask for help, even if I'm stranded, lost in a desert, I won't ask for directions.

**Kunal**: [30:54] Right, right.

**Anand**: [30:55] It is the change that I'm trying to get to. I mean, in 2000... or '98, when google.stanford.edu was launched, I decided that I need to make a transition from knowing to being able to discover.

**Kunal**: [31:11] Right.

**Anand**: [31:12] **Now, I need to make the transition from thinking to be able to guide thinking.**

**Kunal**: [31:18] Guide thinking, correct, correct.

**Anand**: [31:20] It is going to be powerful.

**Kunal**: [31:22] It is going to be powerful. And, yeah, there are all sorts of these assistants which you can think of starting from maybe the research part, for example, right? Or, the creative ideas or dimensions that, you know, just throw 10 interesting ideas. So I guess, you know, the key question is how to use this technology to create assistants, which you're saying that, you know, how do I guide. So, that's what's true. Great. And any particular stories where you have used this more inherently lately? And then how did they come out compared to— So what was the overall impact? Was it on, let's say, better quality of stories or the time shrunk, or maybe a mix of both in terms of the overall impact?

**Anand**: [32:17] Let's take both, but both of these are, in some sense, incremental. And the power of incrementality is sometimes missed. Let me explain. I think it was a McKinsey article that explained one impact of AI dramatically, which is that it's simply economics. **AI lowers the cost of doing certain things, and when something has a lower cost, a lot more things become worth doing.**

**Kunal**: [32:51] Right.

**Anand**: [32:53] If I had to, let's say, improve... okay, let's take an example. Now, I read about one book a week.

**Kunal**: [33:04] Yeah.

**Anand**: [33:05] Ideally, I would remember the stuff, but the reality is I probably remember less than 1%. But I usually remember, "Oh, you know, there was something in one of my books that I read somewhere. I can't remember what it was, but it had to do with how to build the habit of exercising, some such thing." I would love to be able to search my memory or my notes for this. Now, today, it is economical to be able to do that, because I can go to an LLM, and say, "Write me a program that will index my books and my notes, and answer questions," and use that to actually run the application. So now, I have effectively all of my memory and all of my learning converted into a knowledge base. The only reason this is possible now... I mean, it's not that it's possible only now. Earlier, I could have done it, too. It would have taken me 10 hours.

**Kunal**: [34:04] Right.

**Anand**: [34:05] Now, it will take me 1 hour. That's a 9-hour saving, but the thing is, at 10 hours, I couldn't spare the time.

**Kunal**: [34:15] Yeah.

**Anand**: [34:16] At 1 hour, I can. And it is the difference between impossible to possible.

**Kunal**: [34:20] Possible.

**Anand**: [34:21] Usually, because there is that kind of a cutoff. So yes, you're right. It's just that there is better quality, and there is lower effort. But because of that lower quality [he means higher] and lower effort, the ROI or the threshold is breached for so many things that there is an explosion of new stuff that people do.

**Kunal**: [34:41] Yeah, yeah, that is true. That is. Coming back to, you know, one of the points which you kind of mentioned before and I wanted to kind of go deeper in that, and that was the, you know, Comicgen which you had created. So, you know, how did that start, and then how did kind of a inspiration to create a tool like that came out?

**Anand**: [35:10] We had some pretty bizarre characters in Gramener. So, Richie, who was, who used to head our Storylabs team, he had always been interested in creating comic characters as part of our data visualization, and to be fair, he was interested in practically every kind of unusual visual representation you could think of. And we had another colleague, Ramya, who, along with a few of her design team colleagues, just one day decided to decorate an entire wall in Gramener with comic characters.

**Kunal**: [35:46] Okay.

**Anand**: [35:48] Looked at it and said, "Okay, so clearly, we have people who can draw, and people who want to, but cannot draw, but on the other hand can code. What does it take to get that skill into something that's reusable?" And the insight that made the difference was, we said, "What if we could predefine a bunch of emotions, and predefine a bunch of poses, and create characters that can combinatorially match?" In which case, we get a wide variety of characters for a lot less effort. If I have a 10 by 10, I draw 20 characters, but I get 100 characters.

**Kunal**: [36:25] Correct.

**Anand**: [36:26] And that became what is now the most popular site on gramener.com, which is Comicgen.

**Kunal**: [36:32] Right.

**Anand**: [36:33] And since then, it has become an open-source API to generate comics of a variety of different types. And then they started expanding the character base. They said, "Okay, now we need some more variety. We need a woman, we need a teapot, we need a Biden, and Trump, all of those."

**Kunal**: [36:52] Yeah, yeah. And in terms of, you know just, I mean, they still look like very different, you know, capabilities, so, a, kind of generating these ideas and then productionizing it. So when did that, you know, bridge get created or, I mean, did it happen over time, or was it like a instance when this question came up in your mind? So how did that happen?

**Anand**: [37:24] Oh, it was—it took years. And the way I see it, it's not that there is any shortage of interesting or creative ideas. At any given point, anyone, anywhere will have a whole bunch of ideas that they're thinking. For example, one of my colleagues whom I was talking to about an hour ago, he has this brilliant idea of contactless visiting cards. And I told him when he pitched this idea to me, saying, "Look, I need this. Can you get me one like today before I go to this meeting? Because then I can just show my phone and they would be able to get my contact details. I don't carry visiting cards." Now, ideas like this are all over the place. But given that base of ideas, sometimes when the conversations happen—and I think that's an important part—the connections strengthen. And sometimes the connections strengthen enough that they would just go to the next stage.

**Kunal**: [38:21] To the next process, each other, yeah.

**Anand**: [38:23] Somebody says, "Look, I've started off the code, but I haven't done anything about it. Or I've started off the analysis, but I haven't done anything about it." And then a few more connections build. Somebody says, "Okay, I did a cool prototype, I don't think it'll go anywhere." At any point, there would be a pyramid of experiments at different stages, and eventually something just pops up. What builds up a strong base is when there are enough connections and conversations, which is simply about somebody asking, "What are you doing outside of what you're supposed to be doing?" Or what Google made famous with 20% time, for example.

**Kunal**: [39:04] Sure, yeah.

**Anand**: [39:05] And that builds this base and makes the pyramid taller. The second thing that makes a difference in this is when one of these reaches the top, for someone to put together a structure around how to take it to the market, and shape it in that direction. To be fair, I think we've had a lot more success on the former than on the latter. There are many organizations who've had lot more success on the latter than the former. The best ones are, of course, those that get both right.

**Kunal**: [39:37] Right, right, great, great. Thanks, thanks for sharing that. The other, you know, interesting piece I see you doing, so, I think it's probably because I had subscribed to your blog at some point, but I get this annual reflections which you share. When did that start and then how is it going for this year? What are some of the top of the, you know, things you are focusing on these days?

**Anand**: [40:07] So I started this about four, maybe five years ago. And the intent was for me to just to keep myself honest about the things that I want to do in that year, and to share what I've learned in the process.

**Kunal**: [40:24] Right.

**Anand**: [40:25] What I find is that sharing an email every year saying, "This is what I planned last year, this is how it went, this is what I'm planning this year," means: a, I get to reconnect with a lot of people that I haven't connected with otherwise; b, I get to share from what I've learned, which I anyway enjoy doing; and the third, I've put in a public commitment that next year, I either have to go back to this audience shamefaced saying I didn't do it, or I'd better get it done. So, if nothing else, it helps me. So this year, I've taken on three things publicly and a couple of things privately. One is to run 50 experiments and learn from them. This was the same thing that I did last year. It started, and then fizzled out. Again, this year, it started well and fizzled out. So, literally, this week, I've had two conversations with a couple of friends asking them, "How does one build a habit of learning from experimentation?" I'm still struggling with it, but because this is something I know I would let everyone know at the end of the year, I have a constant fear, drive, push.

**Kunal**: [41:37] Yeah, push.

**Anand**: [41:38] Almost exactly like if I commit to a talk to learn,

**Kunal**: [41:41] Yeah.

**Anand**: [41:41] I have to learn, right?

**Kunal**: [41:43] Right.

**Anand**: [41:44] This is one of those. Another which is coming along a little better is, because the human brain really only uses 10% of conscious effort and 90% is shaped by the environment, my theory was, if I use that 10% of conscious thinking to shape my environment instead of [it] influencing me, that makes a huge difference. So ranging from, for example, work out of a different place every day, meet a new person every day, listen to a different genre of song in details. The plan was, every month, I would run one of these changes in experiments. And some of them have worked dramatically, like working out of a different place has made a huge difference, meeting new people has made a huge difference. Listening to different song genres has not made that much of a difference. Eating new kinds of food, maybe, at least now I have more places that I can eat at, so it's made partial difference. But this is one of those things where I'm at least slightly ahead on. That's the broad process where I commit, share, and use that feedback to improve.

**Kunal**: [42:50] And then what's the third public thing which you have taken now?

**Anand**: [42:54] Calendar integrity, that is sticking to what I do. This is something that I used to do pretty well, but last year, I felt I slipped a little bit and took it up this year. But like habits that one has learned once, kind of like swimming, once you've done it, you don't really forget. So I'm ignoring this because it's going so well that I'm not even tracking it.

**Kunal**: [43:20] Okay, okay, great, great. And, you know, given you read so much, you you obviously relate to books a lot, have you considered writing a book on visualization? So for example, this process which we talked about, putting that in a in a kind of a practice book or a guide book or a book of sorts?

**Anand**: [43:42] I realized that writing a book is a lot of work, and I get bored. And having said that, I discovered a few months ago that I have such a high level of cholesterol that my doctor almost got a heart attack. And she scared me enough that I really thought I was going to die. At which point, I started thinking, "Okay, so if I have only a few months to live, then what do I want to do?" Half the answer is probably nothing very different from what I really want to do, so one half of me just went back to watching Netflix. But the other half of me, who still was really scared, said, "Okay, if I want to leave something behind, then it should be perhaps in the form of a book. And it should perhaps be around something that I know better than many people, which includes visualization. Say, for example, how does one create an operational dashboard?" And that's now gotten to the top of my to-do list. But still is one of those things where, even though I'm scared that I might die at any moment and I have to leave this behind for posterity and all of that, I'm not doing anything about it. I'm instead watching Netflix and Prime Video. So, have I thought about it? Yes, more so in recent times, but I'm still too lazy.

**Kunal**: [44:48] Got it, got it. Great. And, just as a closing question, right? So people who are, let's say, starting their career journeys today, what would be your kind of maybe top two, three pieces of advice? Or the other way to put is, what what would you advise your own younger self today based on what you—your perspective, which you've gained over the years?

**Anand**: [45:15] The two are somewhat different. So let me share what I would share perhaps as useful things for someone starting off on their career. The first is **play with what you like.** What I mean by that is, quite often, people say, "Oh, I need problem sets to work on. I need to figure out what I should learn." And my suggestion on that is prioritize the things that you like first, simply because you'll find it easier to stick to it, nothing else. It's not that what you like is necessarily better for you. Quite often, what you like may be the worst thing for you, but whichever way it is, you're more likely to see it to closure than the other way, and that is the simple benefit, and I think that's important. Meaning, take things to closure. The second thing is teach by... **learn by teaching.** There's a lot of stuff that you want to learn. Don't even bother trying to learn alone. Instead, commit to teaching somebody. That has three benefits. First, you're forced to learn. Second, it improves the level, quality, of learning to the point where you can get somebody else to explain it, which is a much higher level of learning. Third, you will make some friends who owe you a favor, and that [counts for a hell of a lot].

**Kunal**: [46:35] Right, right.

**Anand**: [46:36] But if I had to advise myself, say, going back a generation, then what I might tell myself is: **don't get too fussed up about what's good or what's right. Quite often, bad can be good and good can be bad.** Meaning the very things that are the best things for you to do now are probably the worst things that you could do. Every single thing has a good and a bad. Just evaluate both sides of the coin. And this is partly because I would, by default—and I still do—find an answer to a question without acknowledging that an answer is just one way of looking at a question.

**Kunal**: [47:26] Mhm. Interesting, very interesting. Great. Thanks a lot, Anand, for, you know, your time. As usual, very insightful. I think a lot of learnings there for the community and anyone interested in that topic. I think this is almost like a gold mine of experience. So thanks a lot, and look forward to having you in future summits and events at Analytics Vidhya.

**Anand**: [47:54] Would love to. Thanks for the opportunity, Kunal.

**Kunal**: [47:56] Thank you, thank you.

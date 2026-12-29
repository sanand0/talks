## Transcript

**Anand**: [00:26] Hey everyone. Good afternoon. Sorry, I got delayed. Do we have anyone from the, okay, good thing.

**Adwitiya**: [00:34] Good evening, sir.

**Anand**: [00:36] Evening. Uh the course team members, Agrim's on, Hritik's on. Agrim, GAs are all done. Uh it's pretty much only the end term. But uh Agrim, Hritik, anything that you wanted to raise before we dive into other topics?

**Adwitiya**: [01:04] Uh Sir, excuse me, sir. Just before we begin, I had a question. Sir, out of these eight, sorry, these nine assignments, how many will we be considered will we be considering for the 20% score?

**Anand**: [01:17] I have no idea about the grading, Adwitiya. TAs will know.

**Adwitiya**: [01:21] Yes, sir.

**Anand**: [01:24] Hritik, you were saying something, but we couldn't hear you. You're on mute.

**Hritik**: [01:29] Oh, no. I was just saying that, uh, yeah, there is nothing for now.

**Anand**: [01:36] Got you. Uh so, um, but do you know the answer to Adwitiya's question?

**Hritik**: [01:40] Oh sorry, could you repeat, Adwitiya?

**Adwitiya**: [01:43] Yeah, my question was how many out of the nine assignments will we be considering for the 20% of the score? Is it six or seven?

**Hritik**: [01:52] Okay. Uh, I guess seven right now we will consider, but yeah, uh we will let you know. Earlier, it was uh six, but I guess now it will be seven.

**Mayank**: [02:00] Six, I guess. Earlier it was seven, real answers.

**Hritik**: [02:05] After the meeting, it was revised, right? There was one.

**Mayank**: [02:09] According to the date, I guess it was six. It was earlier seven out of nine, but as of now, I guess it's six out of nine.

**Hritik**: [02:16] Okay.

**Mayank**: [02:17] Need to check with Carlton and Prasanna, instructors.

**Anand**: [02:24] Um, let's discuss, uh, Well, okay, one thing that I would definitely want to discuss was end term. Second thing was the, uh, preview for, uh, the next course. Just a quick check, um, Hritik, Mayank, uh, Agrim, did any of you get a chance to go through the preview link that I sent on WhatsApp?

**Mayank**: [02:44] Yes, yes. I went through that.

**Agrim**: [02:47] Yep, submitted.

**Hritik**: [02:49] I have looked at it, but yeah, uh, it, uh, I have not explored the repo yet.

**Anand**: [02:55] I haven't shared the repo. I'll I'll do that. Uh okay. Uh Agrim, Mayank, any feedback?

**Mayank**: [03:04] Uh like, feedback from my side would be like it's obviously it's better than the previous one. And one thing I didn't understood like, uh, is this kind of a partial attempt or what? It's saying submitted attempt one of five.

**Anand**: [03:19] Um, every question, uh, you can try a fixed maximum and then Most questions, you can't, uh, submit multiple times. You can submit once, you can submit twice, like three checks, four checks that we have currently.

**Hritik**: [03:38] Also, I guess, right now, the learning material will be there at that place. We don't need a TDS as an unnamed right now.

**Anand**: [03:46] I'm merging all three into one, network games as well.

**Hritik**: [03:50] Okay, network games. So, all will be in a single repo?

**Anand**: [03:53] Correct. And others, for context, in case you have no idea what we're talking about, uh **we're piloting the next iteration of the TDS portal to capture learnings so far.** And yes, it'll be a single page that'll cover everything. So try it out. Uh not that there's much to uh check, but I did want feedback on the content itself of the next term's GA1 to see if uh there are any So the context is next term's GA1 will be, uh How should I put it? In a sense, the GA1 introduces the course. It says this is how the course will be, this is what you will see, not see, be able to do, not be able to do, this is what you should be prepared for, etc. Uh and from that perspective, if you think there's anything missing, let me know. And uh, Ravikant, to your uh question, haven't published this for everyone yet. I will be, uh Once the course team goes through it and we make a few iterations, everyone will be able to see it. It'll become open for everyone. And uh, all of you are currently taking TDS will again be able to audit TDS. It's open for all. And yeah, Carlton's replied to that.

**Carlton**: [05:29] Uh Anand, just one question. So, um, I know we were talking about how you want this, um, or soon enough, the iteration or the course to actually be almost completely headless. Is that still happening for next term?

**Anand**: [05:44] **This is entirely operable headlessly.**

**Carlton**: [05:51] Okay, okay, okay.

**Anand**: [05:52] The front end is just for us for simplicity, but yeah, it is entirely headlessly designed.

**Carlton**: [05:59] Okay. So the next question is, so if say, for example, for whatever reason, someone wants to view it without using an API or whatever, they can still continue to access course content that way, is it? Or

**Anand**: [06:13] Yes. Um, most uh exams will also have a front end. Some exams may only have uh say Telegram or WhatsApp front end. Uh Some exams will have no front end, perhaps, just use API. But content Well, I'm going to leave the content to you. And Hritik, you've been taking a decent chunk of the load of the content. I'm seeing the content as being in two parts. One, uh, ephemeral, meaning we want to dynamically create uh content as and when required to teach specific topics, and that can reside on a separate portal. Uh More integral that stays in this portal, and I want to keep this small. I would prefer to have content in the form of prompts in this portal. Click, use your favorite agent, iterate, kind of like the ask AI, except focused on content. The context When the entire thing is designed so that there is an llms.txt, and there are a few files which the agents can read, and the entire course's content and assessments, and potentially students' own scores, submissions, etc., are available. So, a reasonable thing to do with the new portal is to ask, "Go through how I've been doing in the first half and tell me what I should do for the second half, or teach yourself how to improve for the second half," is a valid prompt to give the agent.

[07:59] Um, Hritik mentioned one item uh, on

**Hritik**: [08:06] Yes. So, uh, I and Carlton was discussing that uh, okay, so the Google Doc approach that we have earlier discussed, instead we create from our side and share to student, we can add a question where student will submit their Google Doc. Maybe in week eight, we can add or one GA where student will add their Google Doc, and uh here, we could decide that, okay, whether we want the skill or plug-ins or their setup, or whatever we need, we could mention or we could decide in today's session, and a student will uh I will create that question, and a student will share a Google Doc there as a submission. So, this is what we were thinking. And same thing, right now I'm thinking that in all the assignment that headless you are right now creating, this type of thing we can integrate. Student will manage their doc by themselves.

**Carlton**: [09:05] And just to be clear, it's It doesn't have to be a Google Doc. It can be any format that we would like to ingest it in. So in other words, um, from an for from an audit perspective, you know, if they give us information, and we can keep this as a bonus in each of the GAs. So GA1, the bonus question is you give us your entire workflow, how you solve the questions, and uh we structure that bonus question in a way where it's useful for us. So then we are able to identify how the students went about solving the problems. The more clear or replayable that their idea is uh to us, so the in other words, we can automate what they're what we are ingesting from them. Then that gives us a better opportunity or an agent an opportunity to understand and summarize for us how students are producing these results. And that will help improve the course as well.

**Anand**: [10:04] Agreed. In the new uh portal um, wait, let me see if I can share a tab here. Um, Yeah, I guess the tab will be shared. Right. You are able to see the portal, right?

**Carlton**: [10:22] Yes.

**Hritik**: [10:23] Oh, visual.

**Anand**: [10:24] Cool. Uh, the uh questions, in fact, all of the questions or I think all of the questions um will have, once you've answered, uh the option to add a reflection uh and the ability to just send it directly to an agent. But that's not what we're talking about here. And currently, this was one aspect, what would you do uh differently as a bonus question? What I'm taking away is that individual questions could tailor what it is that students share. It could be post-submission Uh maybe even pre-submission, "I think, here's how I will solve the question." No, usually has to be post. Post-submission, uh, "Here's how I solved it. Here's how I would do it differently. Uh different formats at different times, etc." What I'm hearing, Hritik, from you is let's pilot it in GA8, right?

**Hritik**: [11:23] Uh yes, uh, means uh, for this term, one bonus mark student can get from sharing that, and let's see how much or what information we need from student.

**Anand**: [11:33] I think that is a good idea. Um The tiniest brain question is perhaps the best-suited for this one, or at least I have a a liking for that one. Um the model and the prompts. What if we say just share the model and the prompts? Agent and the prompts.

**Carlton**: [12:10] Yeah, but that's uh assuming So one thing is that's assuming that it can be fully solved by an agent and a prompt, right? But that may not necessarily give us answers to For example, certain questions require them to collaborate or require them to um interact, uh and an agent couldn't solve a particular part of a problem. Ideally, we want to find out that mechanism, right? What mechanism do they use? Did they just use some friend? Did they did they hire someone, you know? I don't know what it is that they used, right? So that would be useful for us as a course team, right? So we understand how students are uh tackling the issue, and then that at the end of each term or each even GA, you know, we can then put out a post saying, "This is how the best uh solutions were for that particular GA question." And that itself then becomes a learning for a learning resources not only for the students of that term, but for basically everyone who looks at it. Yeah.

**Anand**: [13:09] Completely agree. JK, uh we would like your inputs, please. What should we ask for?

**Jayakrishnan**: [13:17] I like the idea of uh they providing an uh solution path. Uh So I was just going through what you had shared in the afternoon, and I was looking at all the skills. So I think See, there is a value. I think uh uh that decision, the binary decision making, you are asking them to commit to one answer, which is the priority, which is which is super critical. But I think the manifestation of that in uh So GA1, I would agree, uh let it be a common generic one. But towards the other GAs, I think a detailing of the steps as in how did you solve it, how did you solve the assignment, uh will be more beneficial for us uh as a course team because you're actually uh taking on the collective intelligence, right? And in fact, if you look at all the discussions that are happening, I mean, in the GSpaces, WhatsApp, we are able to see a lot of manifestations of this collective intelligence.

**Anand**: [14:16] Got you. What I'm hearing you say then, JK, is let it be zero marks. It's not even a bonus positive mark question, and share in your own words how you solved a given question.

**Jayakrishnan**: [14:29] Exactly. Exactly.

**Anand**: [14:31] What do you think, Carlton?

**Carlton**: [14:33] Uh, the problem

**Jayakrishnan**: [14:34] Oh, the zero-mark zero mark will be a problem. Zero mark will be a problem. So what we can do is the top top four answers will count towards uh five-mark bonus. So we don't need any separate bonus activities. The best four answers that you provide will uh or best five answers, whatever, uh will count towards their five-mark bonus on on top of the T-score.

**Anand**: [14:57] How would you evaluate it?

**Jayakrishnan**: [14:59] Uh it will be I mean, our agent will evaluate. Which is uh I mean, we look at originality. We can provide a rubric. I mean,

**Anand**: [15:06] **In that case, I will tell my agent to write the answer to get the highest bonus.**

**Jayakrishnan**: [15:11] Okay. Okay, so how do you tackle the

**Carlton**: [15:14] See the See, this is why I don't like the idea of uh only using the top five. I would rather have everyone try it so that we can actually get quite a lot of data from the whole cohort.

**Jayakrishnan**: [15:26] Okay. Yeah. So basically, then Okay, then what you're essentially saying, Carlton, is let there be So if you do four or more, you get five-mark bonus. If you do between I mean, so we can give some kind of numbers which will provide maximum number of solutions to us. So the

**Carlton**: [15:42] Uh, instead of a T-score, how about See, anyway, these GAs are going to get harder. So, um, and they're going to consume I mean, if you look at the later GAs, they know they are now starting to again get to the point where students are finding it very difficult. So, uh, we can just uh have each GA, you know, have one bonus mark in there, right? And that bonus mark is capped to that GA. So let's say they scored nine out of 10 in that GA, and they managed to submit their workflow and everything that we want, so then that caps at 10, right, for each GA. So then that way, that bonus mark is only per per GA rather than for as the T-score.

**Anand**: [16:20] And you get marks for just answering. As long as you put in some, whatever, 10 words in it. Kind of no pressure that way, there isn't an incentive to even go prompt an agent. I may as well just, from what I remember, type what I did.

**Carlton**: [16:38] But is that useful?

**Anand**: [16:40] Well, any kind of optimization uh is going I mean Any more effort than that will be delegated to an agent, and that is not useful.

**Jayakrishnan**: [16:52] Mhm. Correct. Correct. I mean, it should not be I mean, that threshold, they should be in a flow state where they are okay to type something while the agent solves the other questions.

**Anand**: [17:02] Or we put it in a viva-like format, which we'll anyway start introducing next time, and have to answer. You don't have time to

**Carlton**: [17:12] Yeah, or there's another option. We can trial it for a single GA, see how it works, where for each question that they answer, the just getting the solution is not enough to get the mark for the GA. It's a It'll be zero marks until they provide both parts to it. First part is the solution, but the second part is how they solved it.

**Anand**: [17:30] In which case, the solver will have an additional component which provides a series of steps to solve.

**Carlton**: [17:39] But if the series of If that question required outside intervention, then would the solver actually be able to tell us that? That

**Anand**: [17:47] Doesn't matter. We are anyway going to give marks for somebody filling it up.

**Jayakrishnan**: [17:53] Okay. I'm I'm going back I'm going back

**Carlton**: [17:55] I was thinking about it. Uh I was thinking about it from a replay point of view. If you can replay their steps, then that means it was possible through a through just a solver, right? But if you can't replay their steps without using some external agent, as in an uh a human component, then that shows the solver-proofability of each question, right?

**Anand**: [18:23] Completely agree. And where we can measure it, we should. Or yeah, there are times when we should actually uh log the process. Where we're asking students and merely saying that if we couple it with a specific question, the solver for the question I think, see, how are we designing solvers? We tell an agent look, solve this question. It will happily take the bonus question. Unless somebody explicitly says, "No, no, no, don't take the bonus question, put it in," it'll also solve the bonus question and give an answer.

**Carlton**: [18:57] There's There is one trick we could employ. I don't know if uh So one of the things is many of these uh online agents now have lot of safeguarding in their um pre uh pre-prompting um inbuilt into the model itself, uh where they will obey uh if there are some very specific LLM texts, right? So we can put that in the LLM text itself, right, or any instruction that tells them, "You're not supposed to solve this part of the question."

**Anand**: [19:26] We could.

**Carlton**: [19:26] I mean, I'm sure someone will get around that, but

**Anand**: [19:29] Huh. Or LLMs make the dumber LLMs will miss it, which is This is possible. And I All we need to do, for instance, is decouple it. Put it as a separate exam, one bonus mark. Put it as a Discourse question, one bonus mark. That decoupling will solve 50% of the problem, I think. But Hritik, you had a point earlier?

**Hritik**: [19:54] Uh, I have a two point. One is that uh let's take some student feedback from this session as well. And uh I am thinking in a way that if you have solved a question and if someone uh suppose I am solving a question and I have solved the GA, and if some of my friend came, "Okay, could you solve my GA? I don't have a time." How I will solve it? If I have prepared a skill, and I know that what are the plugins, what are the MCP I have used and prompt. So plugin, tools, and uh if I have created a skill, I could run it only within a 10-minute, which I have taken one hour to solve, and if agent is able to solve it within a 10-minute, then uh that skill matters to us.

**Anand**: [20:36] Correct.

**Hritik**: [20:38] So, does student have done some kind of thing to help some other and created such kind of thing? So can they share uh that uh skill to us? Or we should ask that skill and list of plugins?

**Anand**: [20:52] That's what the students are sharing with each other in any case. It's great, and we should just plug into the ecosystem and ask. But what will we do with it? Our aim is to teach students.

**Jayakrishnan**: [21:01] Exactly. Yeah, yeah. So I I was going back and thinking again, why are we breaking our head on all this? And ultimately, the point is So if you ask me why are we doing it is, one of the reason is **where have students used their judgment? I mean, we should be able to differentiate the human/AI. That I mean, see, it may not be 100% AI. There may be certain portions where the human judgment would have prevailed.** So how have they used it is a much more useful information. Because uh see, certain skills, the skills also get outdated uh based on models, right? So rather than models, the the foundation that we have to tackle is how did the human-AI symbiosis happen? That is a much more useful information for us for So for this class of problem So, uh I mean, I'm trying to visualize a uh narrative that we will create out of this entire exercise. I mean, uh in a particular group of I mean, our cohort of students who are taking our course, when these kind of questions are provided, they use more human judgment than AI. Uh and specifically in these, these formats. Now, that is a useful information back to the course team because then what it says is where exactly is the human value coming in? That is a useful information to one, to give back to the student, and also in general to work on, okay, I mean, in our subsequent weeks, where should we actually focus more? I think that's that's the kind of thought process that I'm currently having after listening to the conversation.

**Hritik**: [22:39] One thought uh I was thinking that uh Carlton said could we replay? So if we have a skill and other part and if we say, "Okay, give give us such that it only took 10 minute." And if we run in a sandbox, and if it is able to solve within 10 minute, we could say that is a authentic. And if there is some human value required, that student can mention in a prompt, "Okay, here interruption is required." Means, this is one small subset I am thinking of.

**Anand**: [23:14] I'll tell you Agrim, go on.

**Agrim**: [23:19] Uh no, sir. I just wanted to mention. I mean, I as a student, I can't think of uh any way which I'll do. I mean, if there is a question like this that, "Mention uh what have you done?" I'll If I'm um giving all the questions to an agent, I will definitely give that question, too, to an agent to fill in whatever it is needed. Now, even if it requires, as HRM [Hritik] was asking, that we can ask them where was the human intervention uh required, that too an agent will go and fill, "Okay, this these were the places where the human intervention or these are the places which requires a human to uh give these, these uh uh things." So I mean, I am not sure if what we are doing here or in what way uh students we will benefit from that. I mean, uh what I can think is any question that I get, I'll just definitely give it to an agent whatever it requires, so

**Anand**: [24:20] I'm actually in support of that for three reasons. One, if it is something tangible and we know it, an agent will learn it. Two, we may not need a student to explicitly say, "This is uh what I did." We will be able to infer it, and I'll show you a few examples. Third, getting the job done itself teaches, and if we in not if we, since we are continuously engineering things so that most Unless you are Unless you know how to get this done, you can't solve the problem. For instance, middle of the night, you're not going to wake up every single night and figure out when the question is going to get get released. So you have to learn how to connect your agent and uh get it to monitor a site, which 32% of the people have done, and almost every single one of them got full marks on the night chart uh thing. 68% could not get it to do the job. I mean, they may have connected the agent, but not in a way that was able to solve the problem. So we, in a sense, are granularizing what needs to be uh learned in the first place, perhaps. Second, the earlier uh point I mentioned, let me share a tab. Um So, for the ads, here is the analysis of what kinds of entries Yeah. Let's take, for instance, the embedding space of the animations that were created, or yeah, let's take the posters that people shared. Okay, I think shared for No, I yeah Animations, sorry, yeah. They had shared the prompt itself. Let's take this one. What was the prompt behind it? This one was not a prompt, was an actual ad. Uh animation was where Yeah. This is an example of a prompt that they had shared, which we ran. Now, if we look at the animations, then using themes related to mesmerizing visuals, faceted that tends to be a reasonably good predictor of of success, as opposed to Let's see if I have the list, animated. Fascinating is a great predictor of whether uh your animation will do well or not. Cinematic is not. And that tells us the nature of how prompting in a better way is helping, and what kinds of prompts end up working better. And students presumably have done this and figured it out. Not that many, but this in itself is extractable insight from the the results. To recap, my proposal is, not everywhere, but in many places, the atomicity of the question means it teaches a specific thing. Solve it, you've learned it, and what it is that you have learned is generally explicit. How you solved it is about explaining a step-by-step process. The more explainable it is, the more uh AI can learn and therefore has diminishing value. And I'm not prioritizing that so much. Having said all of that, we could be wrong. Hritik, to take the first question that you uh shared in the first place. Okay, sorry, I need to jump. Uh can you please carry on? Give me 15 minutes, I'll just catch Andrew and get back.

**Jayakrishnan**: [28:38] Sure.

**Carlton**: [28:42] Hritik, are you going to share the cookie and cookies with us?

**Hritik**: [28:47] Sorry?

**Carlton**: [28:48] You got some cookies on your table.

**Jayakrishnan**: [28:49] No, no. That's, that's coffee and coffee and Yeah. So I uh see, another part of it, I think see, uh just to extend what Anand was saying, I think there is Yeah, so the point of the exercise uh reflection exercise, Carlton, Hritik and others, I mean students can also chip in. I mean, uh all of you have suffered TDS in this term. Uh so a good question for all of you is, I mean, if you were willing to share one thing or a couple of things from the current uh offering of the course, what would it be?

**Carlton**: [29:29] Yeah, raise your hands, and just uh share with us, no? That would be good. All the students that are here. Uh, Padma and, yes, Susmita. Yeah, go ahead, Susmita.

**Susmita**: [29:51] Yeah. Good evening, sir. What I have learned, my takeaway from this course is uh, this is the first time I have created agents. I learned how to do that, and used it in most efficient way, because the last uh, two assignments, I haven't touched

**Susmita**: [29:58] I haven't touched it by myself. I just gave it to the agent, and it solved brilliantly to me. That is my takeaway from this, and I'm very happy of that. Though, if someone asked me to write it from, from the scratch, I won't be able to do that, but at least now I can tell them how it works and what are the processes one need to follow if someone need to do some tasks using an agent or how it can be created. That's it.

**Jayakrishnan**: [30:24] Susmita, I mean, **what kind of agents have you used?** I mean, just piggybacking on what you just said. I mean, if, did you use the same agent? Did you use different agents? Not agents, what kind of models have you used? How did you prioritize which model to use for what task?

**Susmita**: [30:44] Actually, at first, I gave the same task to two of the models. Yeah. First, if I say, I used GPT Go, and the same task I gave to Claude Pro also. And since Claude Pro is far more capable than GPT Go, but in some cases, GPT worked better than Claude Pro. So, in that way, I have decided that what type of task, see, suppose if the task is about to get a keyword or to get that question that you are discussing, that bonus questions that you need to give some kind of keywords like that, GPT performed better compared to Claude. So, my thinking is that maybe the creative works I should go with GPT, and if it is more about technical kind of a thing, then I will go to Claude Pro. So, this is what I can say right now.

**Jayakrishnan**: [30:45] No, fantastic.

**Hritik**: [31:39] Which model?

**Jayakrishnan**: [31:40] Yeah. And within GPT, yeah Claude, with what model?

**Susmita**: [31:46] Yeah, for Claude, it was Opus 4.6, I guess.

**Jayakrishnan**: [31:47] 4.6? Okay.

**Susmita**: [31:50] Yeah, yeah. Okay.

**Hritik**: [31:52] But with the Pro, why you are using 4.6 instead there is 5.5?

**Susmita**: [31:56] Ha, yeah. But it will add up more tokens, no? Cuz I have a limitation for that as well. So that's why I went through it, and it worked, so I thought no need to go to higher models. Restriction is there, so I have no idea whether it will be adding up more tokens, it will consume more token or not, I don't know, but I thought maybe if it is higher model, then it will be more expensive to go for that.

**Jayakrishnan**: [32:22] Have you figured out how token consumption is going to be? I mean, while, I mean at least once in a while you would have, I mean one of the question is have you tried doing same, same company and different model, same class, different models, have you tried that?

**Susmita**: [32:41] Sorry, I didn't get you, sir. What, what actually are you asking?

**Jayakrishnan**: [32:45] So basically, have you tried comparing? I mean, I know 5.5 is a little high, so yeah, so 4.6, 4.8, Sonnet 4.8 would have been there at some point. So have you tried among the same class multiple models and—

**Susmita**: [33:00] Yes, yes, yes. I have tried. First, it was Sonnet, then I switched to Opus. Yes, I have, I tried doing that.

**Jayakrishnan**: [33:07] And have you metered the token consumption?

**Susmita**: [33:12] No, that I haven't done, but that I haven't done. No, no. So, in that way, I have no idea. It was my perception, but now Hritik sir has posted it in the chat that 5.5 is cheaper, so now on I'm going to try this one.

**Carlton**: [33:28] Something else that's, so this is good learning, even in our own experiments, right? So sometimes, I will find like, we may think, "Okay, 6 Luna is cheap on OpenAI," but 6 Luna has high verbosity. So in other words, it produces lots of tokens, and sometimes it has to go through many steps and many error cycles to solve a task. **So there is something called cost per task rather than cost per, per token.** And sometimes you'll find that certain models, they may solve the task with cheaper tokens, but the overall cost of the task might be more compared to a much more intelligent model that will use less reasoning, less tokens, and may produce the result quicker.

[34:17] So these are some trade-offs that happen, and it's usually good to have a standard test suite of work whenever you want to evaluate a new model. So say, for example, a new model comes out, and you want to know can it do the same set, so this has to be customized to your workflow. So say, for example, you have certain tasks that you want to measure, some benchmark you want to set. So then have a set of tasks that you're always going to run against a new model and measure some metrics: how much time it takes, that's one; secondly, how much tokens it consumes, that's another one; then how much the cost of the task itself would have been. So these sorts of metrics, if you implement in your workflow, then these are things that will help you make good decisions on what to use when.

[35:10] And some models are also specialized at certain things. For example, Sol 6 is generally considered better than Terra, but Terra is optimized for browser usage. So whenever I want to use the browser, the cheaper model is actually more optimized to use the browser than Sol is. So these kind of trade-offs also happen. So these are some things just to keep in mind, it's just some something because you mentioned about your learning. So I just wanted to share that these are the kinds of things we learn, and you know, will be helpful even going forward in your career.

**Adwitiya**: [35:47] Sir, I am, I am really sorry to interrupt, but can you please just confirm what we are discussing? I just rejoined, actually.

**Jayakrishnan**: [35:56] No, so we were discussing, I mean, what did you learn from this particular version of, I mean, offering of the course and how did you go about it. So Susmita started off, and we were just doing back and forth on her learnings.

**Adwitiya**: [35:57] Okay, okay, sir. Got it.

**Carlton**: [36:12] And the question generally to the students is, you know, what have you learned from TDS this term, and what were the, you know, what's what are some of the things that we can take forward in the course? I know someone has mentioned making things visible at a place. Abhishek mentioned it, but I don't quite understand what that means. Abhishek, can you just shed some light on what you mean by that?

[37:00] Is Abhishek here?

[37:09] You're, you're muted in case you're speaking, but if, if not, someone else can also chime in about the discussions we're having.

**Adwitiya**: [37:28] So sir, of course, I mean, from a technical point of view, it's pretty obvious what we ended up learning. We learned how to use agents. We were, you know, barely scraping the surface of the capabilities of an LLM, but now we have actually set up agents ourselves, so that was quite an educational experience.

[37:52] But apart, if we, apart from the technical knowledge gained, if we look at it from another aspect, it would, I think, you know, collaboration, of course, the course claims to teach it, and we were, we did learn that indeed. But apart from that, you also to a certain extent learn acceptance and, you know, how to move on, because ideally, in a course, let's just say this course taught us how to accept things as they are, not to dwell too much on how things are, and just, you know, try your best in a given situation. So that is something that I at least I, that was what I took away.

**Carlton**: [38:36] Yeah, no, that's, that's great. I'm glad you brought that up, because that's, that's a part of every TDS student's experience, all the way from my batch. So acceptance and moving forward, continuing to drive forward, that's a very good thing to learn, because in life, you will find that all the time, and if you can't learn that, you know, it's very difficult to succeed. And success depends on being able to drive forward, yeah.

[39:20] Yeah, Ravikant, those will be uploaded. The TAs have access to the sessions, so when they have a chance, they will upload it.

[39:33] Yeah, anyone else? Either learnings or any thoughts on the ideas that Anand presented earlier?

[39:46] "Will we be getting an a mock?" So one of the challenges of a mock, I mean, I guess we will try to give you a mock, but the best way to get a mock is to look at the last term's end term paper. We will closely follow that kind of pattern, where we'll be testing mostly your reasoning and your problem-solving skills with regards to, you know, when you're faced with a certain situation, you know, what kind of prompt you make to an agent, all the things you've experienced in the course. But they won't contain like heavy recall-based questions too much. The only recall-based questions we'll give may tend to be around things you've already learned in the rest of the diploma. I mean, at this stage in your diploma, ideally, you should already know what APIs are, and you should know, you know, how the internet works, these kind of some basic things might be there. But we will refrain from, you know, questions that you would generally jump to a GPT to find the answer, because the reality is in the real world, you will not need to know memorize a lot of things, right? So we will not try to ask you questions that require recall, but we will ask you questions that generally should know the answer to, is the, and a good example of that was last term's end term.

[41:19] One thing we suggest students should do, and we have suggested this in previous terms, **point your GPT at the, at the content, course content, right, and give it an example, give the last term's question paper as an example, and ask it to generate a similar mock paper**, because that's exactly what we do. We point it at all the repository of information that we have, and we say, "Okay, these are the, this is the, these are the guardrails that we want on it, and we want questions framed in this way that requires students to learn problem solving." And we generate the questions, and then we curate it, and based on that we create questions. So if we do that, you also can do the same thing and generate your own mock papers as such, and so that would be a great way to do it.

[42:08] Yeah, Hritik did that last term. Yeah, yeah.

**Hritik**: [42:16] Last session, I shared with the student.

**Carlton**: [42:21] Yeah, I mean, it's not so much of guess guessing the system prompt, it's basically looking at what we've covered so far, right? That gives you a good sense of what kind of questions to expect, and even if you use as a template the previous terms question paper, that gives it a sort of framework around which to make questions, right? So that's what you can

**Adwitiya**: [42:46] So sir, that's, that's actually a relief to hear that, because that's exactly what I've been doing till now. But because I'll, I'll be very honest, I haven't even properly gone through the content that was, the week-wise content that was posted, because I, it's pretty obvious that at the current stage the LLMs can do most of the heavy listing, heavy lifting for many of the tasks. So the classical learning aspect of the course has been a little reduced in that area.

**Carlton**: [43:20] Yeah, yeah. It's go, it's going to be obliterated. I mean, when, when I see what CEOs of various companies are saying, right, there many of them are saying the, the job of a software engineer, junior software engineer roles are dead, you know. And you're going to need people who are going to be able to problem-solve. So, so even if you look at fields like mathematics or any other field, you know, it's it's quite challenging in the sense that, you know, here are people who have spent their careers doing these things, and there's going to be whole scale industrial revolution of sorts on how these fields move forward.

[44:02] There is value in having expertise, there is no doubt about that, that's still going to remain, but the pool of people that'll be needed will be quite narrow. So experts will be needed, but they will be like, I don't know if you know the creator of Doom, John Carmack, right? His, his specialty now is, you know, he's someone they pay $1 million to troubleshoot something that no one else can troubleshoot, even with agents. So they use him as a parachute expert. They parachute him into any problem they have that's critical, time critical, and cannot be easily solved with an agent, and so some experts will be needed, but that pool will be very narrow.

**Adwitiya**: [44:48] Yes, sir, of course. I mean, I over the weekend, I had quite an experience that aligns with what you just said. I mean, if we look at how software was engineered until a few years ago, it was simple to say that anyone with a basic knowledge of computer science could put up a basic website or even run a server or you know, any of those things. But to put up a proper application which had the intended functionality and was almost bug-free, it required months work of, worth of work and, you know, deliberate attempts to stress test it and all of that.

[45:27] But for example, over the weekend, I, just a few days back, I got some extra, you know, usage limit because it was Chris, Christmas time and Claude was giving a sort of passes and all that. So I, I like to write in my free time, but I do find Word a bit of clunky and not the most optimum text editor for writers. So I asked it to whip up a Rust-based alternative for Linux and Mac, and I gave it my required specifications and what I wanted. I want fuzzy search and, you know, there's the sneak functionality where you don't have to use the mouse as much, all of that, and I just worked on it for, I think, just a day and a half, and it's been perfect. I've actually been actively using that, so it's something like this would have been unimaginable at least until the beginning of last year, I think.

**Carlton**: [46:24] Yeah, yeah. I mean, it's extraordinary what can be done. I mean, **they've democratized software in a sense, right? It's accessible to anyone who's a legal age to access the the internet**, right? So it's, it's remarkable. So now the real, the people who will be able to capitalize on this are people who can solve problems, right? And so if you can solve a problem that someone has, you know, they say, "Build a better mousetrap and the, and the world will come after you," right? So that's what it will end up being. If you can solve real problems that real people have, then you know, those are the, those are the things that'll be valued.

[47:15] And the gateway to that is using agents and these tools effectively. If you can do that better than others, and we hope that's what TDS has given you, you know, has given you the confidence to, "Hey, I can do this." So, so then you're now left with the important part, which is not worrying about how things are put together in the sense that, you know, you don't care about the underlying code, but you actually care about the problem itself. So now your mind is focused on actually solving the deliverable. So that's, that's a good thing to, to have.

[47:50] I mean, it's very, very sobering for people like even me, right? I've spent like the past 20 years learning how to build full LAMP stacks and things from scratch and using books before the YouTube era, all this sort of thing, right? But that's all kind of point, I won't say it's pointless, but it's all gone away, and I cannot turn back the clock and hope for the golden era of that, right? That's pointless. Success depends on us, like you said, trying our best in the sense, you know, and just moving forward, and learning to adapt, and trying to solve a new class of problems that you weren't thinking of before.

**Hritik**: [48:36] Okay, so one question, it is related to the bonus as well. If all of you student, so it is to the students only. If you want to share with us, and we are, we want to give some bonus marks, and we will create a question, and you have to share with us some details that we can evaluate, and we will know, "Okay, how you have used the agent to solve the problems?" What you would like to share, and in what manner? So could you design this question, and I mean, this is the straight-forward to you all question. Can you think in a little different way? Or any thoughts you can give to us, that will bring us that, okay, this is the final way we are designing the bonus question to, for you.

**Adwitiya**: [49:32] So sir, is like is this more of a thought experiment or are you actually preparing a bonus question?

**Hritik**: [49:37] Yeah, that is what we are thinking to give a bonus question to you. So what you want to

**Adwitiya**: [49:41] Okay, so sir, so in this case, I mean, specifically in my case, the, essentially, I didn't have a fixed manner for solving the assignments. On some assignments, all of us collaborated, where one or two of us would create solvers or links or scripts, and the others would run that. So for that, we didn't even get to the LLM or agent stage, so we won't even have logs to share, actually.

[50:09] But on the other hand, for example, I myself created solvers for one or two of questions, and then there were other students as well who created solvers. So we, of course, we haven't used our agents or our own skill for the entirety of the course. So just an idea at this point, but to judge it by just our essentially like JK sir said in the last session, the logs of our agents, that wouldn't actually, you know, be the right way to measure what we actually learned.

**Carlton**: [50:44] So, so I guess the question is, what would motivate yourself or anybody else to share with us, you know, to take the time and effort to share with us how you solved something?

**Susmita**: [50:56] Sir, what I think, only the extra marks will motivate students to share something extra, if

**Carlton**: [51:03] Yeah, but Anand asked this question, right? If an agent can write it for you and it may not be what you did, then is that, does that have value? I mean, that's the thing. So what we're trying to get at is, how do we motivate a student like yourself or anybody else to actually genuinely share that? Because what you learned, right, actually helps not only us, but it helps a larger ecosystem of people, right? So that's the, we our goal is to be able to help not only the course team, but also help, generally, people to just solve problems in a better way. And if we can achieve that, then that's quite a noble thing we can achieve, right, from a as a learning institute or an education point of view.

**Susmita**: [51:48] Sir, there can be a categorical thing like if you can give a student marks based on whether they are speaking the truth or not, that whether you have used a solver or you have just went through the question all by yourself while solving. And maybe if they are saying if it is I'm using I have used a solver, and he's true about that, then he might get certain kind of marks. And if not, then they have to share their processes, and on looking their processes, if they have genuinely done that, then it will be different for different student. It can't be the same prompt for everybody. In that way, you can think about it, you can ask them.

**Carlton**: [52:28] So how do we judge truth then? Like if someone is being truthful or not?

**Susmita**: [52:33] Sir, if agent is generating that, and if truth in the sense that whether the agent is generating it or they are genuinely have done that in the past and just sharing with you, not generating it right now for just the sake of the marks.

**Carlton**: [52:56] Anyone else have any thoughts?

**Hritik**: [53:01] You are on mute, JK.

**Jayakrishnan**: [53:04] No, no, I was asking for more inputs. I mean, is there a different, a very different reason that you think that you would engage in an activity like this?

**Adwitiya**: [53:16] Recognition could be, I mean, if you look at it from a psychological perspective, recognition could, of course, be a motivating factor. I mean, if you want to go beyond marks, there are students who might be interested, and, you know, if there is a chance that they might get recognized even for their workflow setups or for even for the loopholes that they found out, then, of course, there is a chance that they might be willing to go the extra mile and, you know, take the effort to explain how they solved a question or overcame a problem.

**Jayakrishnan**: [53:56] Thanks. Yeah, yeah, thanks, thanks, Adwitiya. Yeah, makes sense. Anyone else who want to contribute?

**Carlton**: [54:04] How do we design such a leaderboard, JK? Do you have any thoughts?

**Jayakrishnan**: [54:12] See, a lot of it, I would go back to, I mean, see, we will need some kind of external validations to this. So, for example, okay, if I were to design a leaderboard for a course that I'm teaching, let's say the SWAYAM course that I'm teaching, and I know that AI is going to be there in a lot of points, I would look for one or two, so in each of the assessments, I'll identify one or two questions where the human judgment is very explicit and it cannot be simulated with a, with an AI agent as, because there will be some kind of instruction that has to be, I mean, some kind of thing that the human has to do along with the AI.

**Carlton**: [55:04] Here's a thought, I mean, just a random idea that came to my mind. But you know like how sometimes you have these, so this is quite big in gaming, right, where people will stream themselves playing a game to show people that they've done it, right? So, in one sense, maybe students sharing their workflow is them actually recording themselves solve the problem using, you know, so it's a bit like how IBD and MLOps works, right, where you actually demonstrate that you this is how you solve the problem. They have live execution, and the videos don't have to be big, they're quite small. Even a 10-minute video, if properly optimized, they are no more than like 30 megabytes, so that's not enormously large.

**Jayakrishnan**: [55:05] Mm.

**Carlton**: [56:00] So we don't have to have that for every question, but we can have them for interesting questions.

**Jayakrishnan**: [56:04] Yeah, yeah. So I will do a prioritization. I'll, I'll try to figure out some kind of prioritization within a GA to look at questions that are that I would say require a little bit more, and then frame the reflection around it.

**Carlton**: [56:24] Yeah. I also think this will be useful not just for TDS, but generally for online degrees, this is a major, major problem now, right, which is how do you effectively assess what the student's competence is?

**Jayakrishnan**: [56:25] Yeah.

**Carlton**: [56:40] So if we can solve that, then there is much more value to the program as well.

**Jayakrishnan**: [56:45] Correct, correct. So see, I mean, if you look at how different universities are solving the problem, they are they're going back to pen and paper for validation, right?

**Carlton**: [56:56] Yeah, but, but that's not a great solution, right? So, so that's why we, if we can innovate something in this space, then that'll remarkably improve the credibility of our programs.

**Jayakrishnan**: [56:57] Correct, correct.

**Carlton**: [57:08] And, and the people who graduate from it, as a result.

**Jayakrishnan**: [57:12] Yeah, so the point is something like a, I mean, how do we set up? So I mean, the best-case scenario is while the solving is happening, you set up a, I mean, you have a bot which will open up and it will it will just look for an audio response. I mean, it is like a simulated, I mean, even if it is a simulated audio response, it will look for an audio response from you, right? That is the pinnacle that you should

**Carlton**: [57:40] Susmita's idea is quite a good one also, you know, where failing is equally valuable as succeeding, you know, and if students can share what mistakes they

**Jayakrishnan**: [57:49] Oh, how they fail. Yeah, yeah, yeah, correct, correct, correct. I mean, so see, the point is then how will you distinguish between actual mistakes versus simulated mistakes will the will be the greater question for us.

**Carlton**: [58:04] Yeah, but why would anyone generate useless mistakes? That's just pointless, right? I mean, in one sense.

**Jayakrishnan**: [58:12] No, to answer the question, no? See, if

**Carlton**: [58:16] Yeah, but you might as well solve it, right? If you're going to spend tokens on solving something, you might as well spend tokens on solving it rather than share generating nonsense, right?

**Jayakrishnan**: [58:28] I don't know. I mean, see, it depends on how much you put the evaluation at. I mean, see, I'm 110% sure that failures are much more important than successes when it comes to use of AI.

**Carlton**: [58:29] Yeah, yeah.

**Jayakrishnan**: [58:41] But that is that is going to be the absolute thing that every student can learn. Yeah, yeah.

**Carlton**: [58:42] Yeah, that's that's when you learn, right?

**Jayakrishnan**: [58:43] So

**Carlton**: [58:49] I mean, you and I both have learned from from a plethora of mistakes along the way, right? So yeah, yeah.

**Jayakrishnan**: [58:59] Yeah, so I think that part is yeah, that part is definitely going to be very critical. All I'm not able to, see, how do you ensure that, I mean, see, what if you ask the agent to simulate a mistake that could have plausible mistake that could come in this exercise? See, that is also, I mean, it is just some additional tokens after solving the problem, right?

**Hritik**: [59:28] Okay, I have one idea. So I mean, I have created a site, SolutionHub, earlier. It was for different aspect, but it is like a GitHub for a particular organization or other thing. And it will have an MCP. You can connect with your coding agent. So suppose I am working on a GA8 problem. I created one folder. I have worked, so

**Hritik**: [59:58] I have worked, solved all that parts. After that, I will just give one command. Okay, just update this on my site. So, it will not record the all the files and folders will not go to our server. It will just go like a README file, and all the links, if you have added a small video, that will be there. And what task you have done, GitHub, Hugging Face repo, links, various files, that all will be present.

[60:32] Every individual have a their own account, and if I want, so if somebody want, "Okay, what Hritik has done?" they can go and see that Hritik has these, this task have done.

**Carlton**: [60:33] Mhm.

**Hritik**: [60:48] So, it will be upfront visible to anyone, even I'm piloting or running it. So, it is just like a small document, whatever I have done on that particular GA, just went to that one server, Solution, or whatever we can call for now.

**Carlton**: [61:04] Adwitiya has a very good idea, which is in one sense, just building upon what he's written, **we can have each student actually open their own YouTube channel, okay? And there, they have to broadcast how they solve the problem.** As in they should as if they are teaching it, right? If someone goes there, they will learn by watching their video how they solve the problem, and they publish that as a YouTube video, then we don't have to worry about the storage issue. We don't have to worry about the, you know, them submitting issue. The fact, only they have to give us a link, and then that would be a good way to evaluate, you know, if if they are able to successfully teach, then that shows that they've learned something, right?

**Anand**: [62:00] Might have missed a lot of it, but that sounds like a lovely idea.

**Agrim**: [62:04] Yeah, we can have it as a, in the format of a viva also. Like a panel and we have to solve a problem.

**Adwitiya**: [62:10] Sir, that that was actually, my I actually had a viva for a project just a few days back. And that was, after the viva, it hit me that students get nervous when there is just a single examiner in front of them. What would happen when they know that there are at least 10 or 20 people watching them in live time, or, you know, they can they can even go back and view their mistakes? So, they will be more nervous, of course. But then, of course, having the, you know, it it it also invokes a sense of pride in you that you're actually teaching something. So, others are willing to spend time and, you know, lend an ear to hear what you're actually saying. So, it's it serves both purposes, actually.

**Carlton**: [62:52] And it also has there is a important skill there as well, which is, one thing that you want to be able to learn is how to communicate, and that's a fantastic human skill, you know? So that, I really like this idea, where students are the teachers.

**Jayakrishnan**: [63:15] Anand, so the only point that I would I would ask is, I mean, imagine 1,300 students all starting a YouTube stream, right? So

**Carlton**: [63:28] Yeah, yeah, that's okay. They spawn their own channel, right? YouTube can serve billions.

**Jayakrishnan**: [63:31] No, no, no. So so the point is, okay, from a See, so this comes back to that leaderboard question, Carlton. I mean, does that mean a popularity vote or something? Should we add that on top of it? So, popularity vote is a separate part of it, but see, students showcasing it to others is absolutely fine. I think that is spot on. I even I don't have a disagreement on it.

[63:56] But then the question is, okay, what are we going to learn? So we are Okay. The YouTube is there, and we have the transcript and video frames coming out of it. But then we are going to do frame analysis for 1,000, whereas most of them would be doing the same thing again and again, right? So how would how would we go about that process?

**Adwitiya**: [64:18] Sir, just just thinking Just thinking out loud at this point. So when I had initially proposed that idea of students as teachers, what I meant was like, you are a course team. There's Anand sir, you, and Carlton sir. There's an entire team of few people, right? So, if time permits, I think it would be a good idea to have students form groups of, let's say, five or even if you want to reduce the number of groups, you can go till seven.

[64:46] So if five or seven students form a group and we get each of us get assigned a random topic from the domain of AI, let's say. And that can be something as simple as a neural network to, you know, an entire agentic workflow, anything that requires an explanation. And then we can either prepare a sort of, I won't call it exactly presentation, but we are supposed to prepare beforehand for the session. And then the there won't be a presentation of sorts, but it would be more of a sort of, you know, live doubts that spring up in every live session. The TAs, they take sessions, so they know. Students ask questions constantly. So one of us will have to answer that. Then if the group is well prepared, of course, they perform well and they get equally good marks.

**Carlton**: [65:44] But JK, going back to your question, you had some concerns, right? Can you raise them again? Because I didn't get to hear all of it, so.

**Jayakrishnan**: [65:50] No. So so yeah, the point number one is I mean, we have 1,000. See, the sheer volume, even if, let's say, we take Adwitiya's latest proposal of converting into a smaller number of group, so which is like 100 groups, that itself is a See, the problem that we have is the the scale. Now, at the scale, how would you ensure that reflections come in or the solutions part come in back to the system is the larger challenge for us, right? I mean, I'm talking from

**Carlton**: [66:19] But that's okay, right? But that's okay, right? It's it's data we can ingest. We The grade doesn't have to fully depend on it. That is one data point that we have available, and that pool of data we can use going forward in the future because even later we may come up with a solution to it. We may not have a solution today, but maybe next term we may have a solution around, but at least the data is there, sitting there, ready for us to find a way to creatively solve it.

[66:47] I mean, when you know, even just doing summaries from videos, like MLOps and IBD did not have transcripts even. So, I just built a pipeline. It transcribed those 100 videos or whatever it was. It took 1 and 1/2 hours. It transcribed it, generated notes, all using local models. They did not use even one cent of anything else. But that's a solution to a particular problem I had, and that was only a 100 videos.

[67:17] So in terms of computing capability, that's going to keep getting that's going to keep getting within budget over time, what computational power we need in order to solve this issue of how we evaluate. But at least if we start, two things I see achieved by this. One is the important skill of communication, you know? Students being having confidence to present a solution because that you cannot really fake at the moment anyway. So them being able to present because that's a skill you'll need in real life, right, when you're presenting before a board or you're doing an interview. These are anyway learnables that we want them to have.

[67:58] So in that case, at least they are making the effort and they are exercising the skill. Whether or not we are able to currently evaluate in a robust way or not will be less important because they won't carry all the marks, but it'll carry some marks, but they've at least done the exercise. And we will solve the problem maybe later is what my thinking is.

**Jayakrishnan**: [68:28] Agreed. The only downside that I can think of is, so then why would a student I mean, what is the incentive for the student to share? I mean, see, this learning part of it, communication part of it is clear. But is there a separate incentive for them to do it?

**Carlton**: [68:44] Yeah, initially we can give them a small mark for it, so there is that. But the advantage is all of them, I mean, these days when a grandma in a village can set up a YouTube channel to show how she's, I don't know, chopping some wood and make money out of it. So why not a TDS student be able to launch their own channel? Okay, today they've launched it, and they've put one video, but tomorrow they may use their channel to actually do something valuable, right? So that resource will remain with them, so that's good, right?

**Jayakrishnan**: [69:16] No, no, no. Completely agree. So it's the same thing as a GitHub repo in at least 10 years back, right? I mean, that GitHub repo is yours, you are sharing it public. It's the same. I mean, see the Okay. So, for lack of better word, I am seeing the wheel turn [laughter] turn back and provide the same thing in a different format. [laughter] So, we have seen variations of this across at least multiple decades, I guess.

[69:44] I mean, before this, it was libraries. I mean, you put your stuff, go at least in where we were living. The stuff was the entire discussion points, everything. Libraries were one of the key places where this kind of sharing, and there could be artifacts that we put over there, I mean, books, short annotations, drama recordings, plays, all those. I mean, these are various formats in which it used to happen.

[70:11] Then it changed to, I mean, when we were more capable with tech, it get got converted into GitHub repo. So the manifestations have been very different, but the core ideas still remain the same. And can someone actually pass on the gyan [knowledge] in in one format, right? That is super super important and super critical.

[70:32] So the only thing was at that point there were only very few who were able to do it in a very convincing fashion. Now, everybody is doing. So, my problem is, how will you handle the deluge, right? And there should be some kind of affirmations on what is quality, and some kind of a binary evaluation, if it can happen, that would be nice.

[71:00] So if let's say seven people I mean, if we stage it as one person should teach the others in the group, like taking Adwitiya's example, one person teaching others, showcasing that as a live solving session and the others giving the feedback, that would be that would be the way in which we will have to do it. I think Adwitiya exactly has returned some version of that on chat. So, simulated meeting instead of live meetings.

[71:33] Yeah, I mean, I would say live meetings instead of So what if it is my friend who is explaining problem number three of GA1 and we trying to repeat it, and how many of us got it right using the methodology that they obtained? And or even how many different ideas got shared? I mean, there could be multiple things that we could assess from it. But yeah, something of that sort, I mean, yeah.

**Anand**: [71:34] We can

**Jayakrishnan**: [72:00] It becomes like a gurukul [traditional residential school] of it, so. [laughter]

**Carlton**: [72:03] It can be like a game challenge, right? A game challenge. Like, say for example, a question could have a one-hour slot, like a competition, right? So now seven people get together, and they record in live what's happening in that one hour when they try to solve. Now, it's a bit like an RoE, but not quite.

**Jayakrishnan**: [72:04] Mhm.

**Anand**: [72:20] We can ramp up the notion of explanations, or ramp down, however. To say, for instance, here's a concept. Create an explainer animation.

**Jayakrishnan**: [72:21] Mhm.

**Anand**: [72:33] Peers evaluate. A is easier to understand versus B. LLMs evaluate, and the trick or the learning is what is a better way of explaining a concept, except visually, more lightweight, easy to see an animation for 5 seconds here versus 5 seconds here, and compare rather than, perhaps, a video that is a minute long.

[72:58] And explain the concept in voice in 15 seconds. Looking at the transcript, primarily, as the basis, and we can even use the transcript itself as A versus B. Which one helps you understand it better? What I'm saying is, I think the the power or the ability to explain is an important thing. And I'm seeing more ways in which we can start assessing.

**Jayakrishnan**: [73:32] Yeah. In fact, we have enough data to give us some kind of understanding on what kind of things are more more easier or more understandable, the popularity versus quality metrics.

**Adwitiya**: [73:48] Sir, another idea would be to, like, we at this stage, obtaining the information is not at all an issue. I mean, you put a query in an LLM, and you get the information. But the idea is to the filtering process, at this stage, needs to be quite good in order to, you know, function efficiently.

[74:10] So what just a suggestion once again. For example, if a team or a student joins, let's say, we have created a game interface. They knew beforehand that they will be judged based on LLMs or neural networks or or any such topic. But then the thing is that on the interface, you get questions with timers. Now, you don't have to type the answers where an agent can take control of the system and, you know, directly type it out. You actually have to copy the question, paste it into your agent, check the output. And within, let's say, a minute and a half to 3 minutes, you have to filter out the information so that your explanation doesn't have to be perfect, but your main aim has to be that you're conveying an idea, if not perfectly, but it's not something inaccurate or wrong. So your filtering process, that would be something worth judging at this point of time.

**Jayakrishnan**: [74:11] Mhm.

**Anand**: [75:08] That's fantastic.

**Jayakrishnan**: [75:20] So I I mean, yeah. I mean, I so I have complete subscription to what you are saying. I only have only one I mean, so this is where I wear my operations hat, and I think about the kind of deluge of queries that will come after the exercise, right? I mean. [laughter]

[75:36] So this is where I I'm I'm I'm more pragmatic on certain aspects of it. Not that I don't want students to learn or be But see, the thing is, we are I mean, this is like swimming against the tide, right, or the current. That is what a lot of us are doing as part of TDS or any I mean, even the online degree, for that matter. It is completely against a standard learning process, and within that itself, we are among the the fastest in terms of [laughter] we are finding the deepest end and trying to [laughter] swim against the current.

[76:17] So, yeah. So that is where I'm I'm slightly more worried. I mean, I don't have any I mean, I'll try to look for safety hooks and harnesses that can hold me for some amount of time. So my only problem would be only on because the See, all of you understand the the impact of this, right? I mean, you're forced to come out of your notion of what what it means to learn. I mean, I I don't have a problem with what all of you are suggesting, but this is quite contrary to our current understanding of what we are learning. I'm not saying whether it is correct or incorrect, but this this whole thing is and it's a change, a drastic change that we are experiencing ourselves.

[77:05] And that there is going to be a lot of friction in that. So the question would be also, I mean, how would you make sure that it is slightly seamless, or there is sufficient lubrication to the friction so that, okay, at least you you you are there at least, go three steps before going back five steps. So at least the reaching of three steps is noted by the student. That would be the biggest win. Yeah, biggest point that I would be looking at when we are trying to develop reflection exercises.

[77:36] Like, I mean, every time when I suggest something, Anand asks me certain questions, and it forces me to think, "Oh, yeah, this is solvable. This is solvable." And when we come up with a very human, I mean, fundamental to the learning process, that's going to be super hard, and we have seen it time and again. These kind of fundamental skills are what we should And for lack of better word, 20 years of education did not teach us those. I mean, not 20 years, at least 15 years of education actually eroded a lot of our skills. [laughter]

[78:09] And I'm telling you because I have a 5-year-old who does a lot of this. So that's that's my benchmark at this point. So the 5-year has a less of inhibitions, less of is free to attempt. They have their own model, mental model of the entire thing, and they're free to do a lot of things, whereas yeah, 20-year I mean, take a 20-year-old, you have a lot more problems. And as age goes, [laughter] this becomes even more harder [laughter] is what I've seen. So, yeah. So that is where my primary concern is. It's more operational. I don't think there is I don't deny the cognitive or educational value of the entire exercise.

[79:00] Okay. That just reminds me that I have a hard stop in another 2 minutes. We Oh, we are already 20 minutes [laughter] ahead.

**Anand**: [79:12] You had a hard stop 20 minutes ago.

**Carlton**: [79:14] 20 minutes, yeah. I think it's so This was a very good session. I think I'm very hopeful that the new term is going to be quite quite good.

**Jayakrishnan**: [79:20] Oh, yeah. Hey, I scored full mark for the GA1. [laughter]

**Anand**: [79:28] [laughter] I didn't, by the way, huh? [laughter]

**Jayakrishnan**: [79:32] No, no. At least I I knew the kind of I mean, yeah, I just corrected a few things, but three attempts, and I scored one.

**Anand**: [79:40] A few comments from Andrew and Bharti that I think we should factor in, JK. I know I know you have to run. We'll keep it quick. One, maybe we could ask for students' prior scores in MLT, MLP, DBMS, whatever, to see and I know we can get this offline, but I would rather have them share to see, A, if there's a correlation, and therefore, B, which of these should become prerequisites in future terms.

[80:09] Second, can we, maybe, to see if and let's even be explicit based on age, people over, I don't know, 70, or people who are in villages with access being relatively difficult, etc., should have a separate course on how to, for instance, work around some of these. What does it take to get a laptop? What does it take to work with an agent, stuff like that. And these Yeah, basically, those were two thoughts for next term.

**Jayakrishnan**: [80:44] No, no. I think, yeah. I mean, internally, I think Bharti and Andrew were separately also discussing. We were also separately discussing while we were in New Zealand about some of the things where we would want a little bit more of changes. But yeah, I mean, let's I'm also independently thinking of few items like the operational items came in precisely because of I mean, it's there in my back of mind. [laughter]

[81:08] Yeah. Cool. So I'll I'll have to drop off now. Others can continue. Thanks.

**Anand**: [81:13] Yeah, let's hop. I need to jump as well.

**Jayakrishnan**: [81:14] Yeah.

**Anand**: [81:17] Let's catch up.

**Jayakrishnan**: [81:19] Yeah. Thanks, everyone.

**Anand**: [81:20] Yeah, thanks. Bye.

**Jayakrishnan**: [81:20] Bye.

**Adwitiya**: [81:20] Sir, I just had a question regarding our scores on the dashboard. By when can we expect the P2 and the RoE component to be updated?

**Carlton**: [81:32] Probably this next week or sometime next week.

**Adwitiya**: [81:36] Okay, sir. Got it. Thank you very much, sir. And, sir, indeed, it was quite a refreshing session. [laughter] So.

**Carlton**: [81:44] Thanks. Thanks, everyone. Good night.

**Hritik**: [81:47] Thanks, everyone. Good night.

## Chat

> 00:01:41.278,00:01:44.278
> SUSMITA BHATTACHERJEE: 6 out of 9
>
> 00:04:29.849,00:04:32.849
> RAVIKANT LALITKISHORE JOSHI: where we can see that ?
>
> 00:05:02.021,00:05:05.021
> Carlton D'Silva: currently its not accessible to current students. we are trying it ou
>
> 00:05:25.299,00:05:28.299
> HRITIK ROSHAN MAURYA: one item on this term is google doc creation from student side
>
> 00:16:16.465,00:16:19.465
> HRITIK ROSHAN MAURYA: may be some student can also provide some input that how they will like to do and what they will agree to share with us
>
> 00:29:45.510,00:29:48.510
> ABHISHEK PARMAR: make things visible at a place
>
> 00:30:28.832,00:30:31.832
> Carlton D'Silva: @abhishek you will have to explain what you mean
>
> 00:32:32.024,00:32:35.024
> HRITIK ROSHAN MAURYA: 4.6 is more costiler that 5.5
>
> 00:32:44.645,00:32:47.645
> HRITIK ROSHAN MAURYA: 5.5 is cheaper
>
> 00:39:05.431,00:39:08.431
> RAVIKANT LALITKISHORE JOSHI: Sir, please upload ideation sessions on Youtube 
> last 2 sessions are not available
>
> 00:39:43.524,00:39:46.524
> Adwitiya Chauhan: Sir for the ET, will we be getting a mock?
>
> 00:41:24.390,00:41:27.390
> SUSMITA BHATTACHERJEE: It would have been even more enriching if we have few more collaborative tasks
>
> 00:41:59.816,00:42:02.816
> HRITIK ROSHAN MAURYA: last session i took on generating end term paper and solving and learning via  agents
>
> 00:42:11.818,00:42:14.818
> Adwitiya Chauhan: So sir we need to guess the system prompt of the course team? :)
>
> 00:42:32.120,00:42:35.120
> HRITIK ROSHAN MAURYA: https://www.youtube.com/live/JinEP8_dgL8?si=duoctmSKvisI5LE4
>
> 00:48:41.590,00:48:44.590
> Adwitiya Chauhan: TDS has been a positive "exposure therapy" for the fast paced AI development.
>
> 00:56:37.295,00:56:40.295
> SUSMITA BHATTACHERJEE: If you can make it clear that sharing mistakes and failed experiments is equally valuable as sharing successful outcomes then many student can share their journey
>
> 00:59:08.649,00:59:11.649
> Adwitiya Chauhan: Students as teachers perhaps? If we can teach how to use the tools in live-time, rather that in a pre-prepared video, then we have obviously learned something, right?
>
> 01:00:34.012,01:00:37.012
> Agrim Srivastava: Good idea Adwitiya...it's like an upgraded version of viva.
>
> 01:00:51.833,01:00:54.833
> Carlton D'Silva: @adwitya thats really good
>
> 01:02:51.116,01:02:54.116
> SUSMITA BHATTACHERJEE: Also, other students can review the contribution
>
> 01:03:10.500,01:03:13.500
> HRITIK ROSHAN MAURYA: student form 5-10 people group present there work or how they have solved and discuss wihting themself within 15 - 20 min
> sharing that video to us, our agent can evalute based on transcritp and frames
>
> 01:04:02.229,01:04:05.229
> HRITIK ROSHAN MAURYA: transcritp and video frame analysis agents are dooing well
>
> 01:05:14.321,01:05:17.321
> HRITIK ROSHAN MAURYA: even 700 people, 7 ==> 100 groups to interview
>
> 01:09:35.572,01:09:38.572
> Adwitiya Chauhan: What if we go with simulated meetings instead of live meetings? Groups join, maybe via the "games" website, we get the questions, a few seconds worth of time, and rather than typing, we need to actually speak up, in an organized manner, and explain the concept. Once that "meet" is over, the transcript can then be judged by agents on the basis of legibility, accuracy, team spirit and other such parameters.
>
> 01:10:13.408,01:10:16.408
> Adwitiya Chauhan: The result (bonus marks) will depend on the performance of the team, not just a single person who spoke up.
>
> 01:10:34.031,01:10:37.031
> Anand S: Agreed, Adwitiya. I'll add this.
>
> 01:11:27.029,01:11:30.029
> SUSMITA BHATTACHERJEE: Students won't be happy....for sure
>
> 01:11:31.390,01:11:34.390
> Adwitiya Chauhan: Great sir! Thanks for the considering the suggestion.

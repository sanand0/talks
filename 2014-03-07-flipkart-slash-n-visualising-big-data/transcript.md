# Transcript: Visualising Big Data, Flipkart slash n 2014

<!--
Source: https://youtu.be/ZisvLtTO9fA (51:44), recorded 7 March 2014 at IISc, Bengaluru. Flipkart uploaded it on 1 April 2014.
Made: automated transcript (Gemini) of the video's audio, corrected in December 2026 against YouTube's automatic captions
and the slides visible on screen. No human listened to the recording.
Timestamps are the video's own. [Square brackets] mark unclear words and editorial notes. A few false starts are trimmed.
The host and the questioners are not named in the recording. Questioner numbers follow the automated transcript
and may split or merge people.
-->

**Host:** [00:16] With no delay, I'd like to introduce Anand S, who is the Chief Data Scientist at Gramener, and his talk's going to be on "Visualizing Big Data".

**Anand:** [00:26] I'm going to start with a quiz. I'm going to ask you a question based on a set of numbers, okay? I'm going to show you a table of numbers, the kind that you would have seen in a variety of Excel sheets. And I'm going to give you 30 seconds to answer three questions, 10 seconds per question. They are very simple, they just have numeric answers. You don't need to shout them out, you can just write them down, or even remember them.

[00:46] So, let's start. On this table of numbers, how many numbers are above 100?

[00:56] How many are below 10? Same set of numbers.

[01:03] And, if I put it into quadrants, which quadrant has the highest total?

[01:11] That was 30 seconds. Let's do a quick poll. How many numbers are above 100?

[01:19] I'm hearing 3, 5, 6, 7. I'm not hearing a 4. Any takers for 4? Okay, we've got 4. Okay, so somewhere between 3 and 7. Any takers for 8?

[01:28] Okay. Any takers for 2? No? Okay. Somewhere between 3 and 8. How many numbers are below 10?

[01:36] I heard a 12. That is the second highest number that I've heard so far. Somebody did say 19 once. And which quadrant has the highest total?

[01:46] Okay, I'm hearing all four quadrants. So cool, we effectively have all the answers.

[01:50] Now let's play through the same thing again, but this time a whole lot simpler. What I'm going to do is do some very basic, very simple highlighting and you still have the same 30 seconds. How many numbers are above 100?

[02:00] How many are below 10?

[02:03] Which quadrant has the highest total?

[02:07] I could hear you say the answers out loud, right? Now, that incidentally took about 12 seconds. Now, if you think that 10 seconds per question is too little time to be able to answer anything meaningfully, let me tell you how long 10 seconds is, okay?

[02:31] That was 10 seconds. It's quite a long time. I don't think most of your users would spend that long looking at a table of numbers. In fact, I don't think most people would spend that long looking at anything. With one exception that I'll come to towards the end of my slide deck, perhaps.

[02:44] Now, it's not just about the speed of being able to do this, though. It's also about the correctness. The fact that we got a range of numbers. I mean, if I wanted you to come to different conclusions, then I don't have to do analysis to show you a set of numbers. I can say, "Pick a random number between 3 and 19," or something like that, and you'd be fine. I mean, I don't need to go through all of this effort to show you some numbers for you to take a guess, which means that if you're all going to read the same data set and come to different conclusions, then what is the point of my having created it or shown it in the first place?

[03:15] Further, speed has one other advantage. There is the consensus or people understanding things in a common way that I talked about. Incidentally, there was one tweet, I forget who, somebody was mentioning that depending on whom you ask at Flipkart, you get different answers on the number of items on the catalog, you know, 20 million or 25 million, or 40 million, and so on. Now, of course, in this particular case there is a reason for it.

[03:35] But in general, I've seen people who look at the same data set and come to completely different conclusions. But not just that, see, when you're showing a bunch of numbers, what you're doing is leading the, allowing the user to come to conclusions based on their interpretation of numbers.

[03:48] Now, we as humans have been looking at numbers intensely for the last what, 50 years, max 100 years. We've been looking at text ever since the Gutenberg press. I mean, as a civilization, that's pretty much when text really came into place, so we can read words reasonably well. We don't read numbers as well. But what's best is that we've been looking at imagery ever since we had, as a species, a pair of eyes. And that is several millions of years.

[04:12] Now, visual imagery short-circuits the brain's pathways and leads you to jump to conclusions far quicker than any kind of analytical process, and it frees the mind to start interpreting the results. And that's the "why" of visualization, why we tend to try and present information in a visual fashion as possible.

[04:28] And the bulk of this presentation, this talk, is going to be about some examples of visualizations that led to interesting insights, things that we found because we visualized them and could not have found otherwise.

[04:39] I want to start with the election context, I mean, it is the buzzword right now. So, this is a map of the 2004 General Elections, where each constituency is colored based on the party that won in that particular constituency. So, you'll see that the bulk of the map is maroon, right, followed by blue. And it would be an obvious conclusion to say that the party in maroon would won the 2004 General Elections. The party in maroon is BJP. The party in blue is Congress. BJP got 138 seats and was second. Congress got 145 seats and was the leading party. What went wrong with this visualization? Why is the obvious conclusion wrong?

[05:24] Yeah, I think you get this by and large. It's the area. The fact that a constituency has a large area, so Jaisalmer has a huge area, that doesn't mean that BJP won a huge victory or even that it won multiple seats. It won the same one seat that it did in Jaisalmer as it did in, as Congress did, for example, in these tiny little constituencies in Delhi.

[05:45] A different representation, which is called a cartogram, in this particular case it's a Dorling cartogram, throws some light on it. Here what we're doing is using these constituencies not as shapes, but as circles, so the area completely vanishes and instead each of these circles can have a size that's entirely up to us. If we were to choose constant sizes, then we're saying that each of the seats is equally important and you get a certain distribution. In this particular case, I've said that the size is based on the number of people that have voted, and therefore the total area is the number of people that have voted for a particular party. And in this case, it becomes a lot easier to see that at least it was a closer race between Congress and BJP. It's not so easy to say that BJP won a huge victory or Congress won a huge victory. It was pretty close and that is in fact how the race was.

[06:23] Now, these cartograms can throw a fairly interesting bunch of stories, and I'm going to show you one that happened a few years ago, if I can get to it.

[06:34] Yeah. So, these are the results of Tamil Nadu's Assembly Elections, starting from 1967 when the state had its first elections. The circles are constituencies. So, this is Perambalur, for instance. The size of the circle is based on the number of candidates that stood for elections, so the larger the circle, more candidates stood for elections. And the color of the circle represents which party won. So, this is where Congress won, BJP didn't even exist at that point, this is where DMK won, AIADMK did not exist at that point. You can see that's really, for all practical purposes, two or three parties. CPM had a few seats here and there.

[07:07] Let's move to the next year, 1971. Nothing much has changed in terms of number of seats. It's the same number of people standing. You have 748 candidates standing for elections. The next year, however, AIADMK comes in and you have a lot more participation in the elections, at least because there is one new party and they clearly have done a much better job than, well they've done a good job, they won the elections.

[07:27] In 1980, participation shrinks a little bit, but you still have an AIADMK majority happening all over the place.

[07:32] Now, this is interesting. We've got Maduranthakam, which has 90 people contesting in one election. One seat, 90 people. Well, that's fairly crowded. At this point the competition starts heating in.

[07:44] 1989, you have 3,000 candidates right across and in almost every place you have a massive contest. You have DMK winning overall, but clearly this was a very heavily contested election.

[07:56] 1991, you have two of these spots standing out completely. There's Pallipattu with 264 candidates, and there's Aravakurichi with 249 candidates. Now imagine, this is not a ballot sheet that you tick. This is more like a ballot booklet that you got to flip through and say, "Oh okay, there's my cousin's brother-in-law's daughter, tick."

[08:16] All right. Now, you'll notice that some of them have gotten pretty low votes, two, three votes. So it's not a particular, oh sorry, wrong one, I should click on Pallipattu. Oh, okay, yeah. So, 30 votes, 40 votes, 20 votes. It's mostly their families, friends, classmates circle that's going in.

[08:31] But all of this pales in comparison with Modakkurichi in 1996, which had a whopping 1,033 candidates. Now, this did not require a booklet, this required a book to be printed.

[08:42] Now, what's even weirder than the fact that 1,000 people contested, of whom more than 1,000 were obviously independents, there just aren't that many parties in the country, is that, firstly, let's take a look at some of the number of votes. Five votes, four votes, three votes. There are more people having one vote than anything else. And look at the names: Loganathan P, Loganathan P, Loganathan S, Muthusamy, Muthusamy, Muthusamy, Muthusamy, Muthusamy, Palanisamy, Palanisamy, Palanisamy. I mean, what, this is worse than a telephone directory, okay?

[09:08] But look at the number of people that got zero votes. 88 people forgot to vote for themselves. Why would you contest in an election without even voting for yourself? I, this beats me.

[09:23] Things settled down thereafter. You know, the next year it was kind of okay, the next election was kind of okay, and 2000 elections were kind of fine, but this remains a complete mystery to me. We kind of drove past Modakkurichi once and I was very tempted to step down and ask people, "Look, have you contested in the last election? Looks like almost every one of you had."

[09:42] Another weird thing that happened was with regard to this party, which I suspect most of you haven't heard of, called the DDP, the Doordarshi Party. Founded in 1980 by Baba Jai Gurudev, they contested in the 1984 elections in 97 seats. Now, that's a fairly large number. They won zero seats. First election, didn't do a particularly good job.

[10:04] So, they came back in force the next year, in 1989, where they contested in 298 places [published results say 288]. That is the second largest number of seats that any party had contested in. Congress was the only party that had more contestants than the DDP, and they won zero seats.

[10:19] They didn't give up, okay? So they contested again in the 1991 elections, this time with 321 candidates, even more candidates, and they got zero wins. Now, this is like an all-time record. The only other party that comes kind of close to the number of losses that they have is the Janata Party, who at least had about six wins out of 400. But these guys, 700 places where they contested in, and zero wins.

[10:44] I'm hearing a lot of theories about, "Look, this is really a front for various things." Let me not speculate. But utterly bizarre. I mean, why would you go about contesting in 700 elections, not winning? But what's worse yet is that, not only did they not win, none of them came even as a runner-up in any one of the elections. They were third rank at best, and that too happened in like half a dozen constituencies. And then thereafter it was like fourth, fifth, sixth, effectively the last in each one of those.

[11:15] Elections are pretty interesting. But let's move on. Let's just talk about what we had done here. We had taken a geographic representation and tried to look at it in a different way. Now let me take a geographic representation again and show it in a different manner.

[11:28] I'm going to take the temperature data for a century. We have, the IMD thankfully provides district-wise temperature data month-on-month for every year starting from 1900 all the way down to 2001. So we said, "Okay, let's take that and put that on to a map and play that as a video."

[11:49] So, starting from 1900, all the way down to 2000, you have, month-on-month, the map changing colors. You can see the waves of heat moving up and down the country. You can see that, incidentally, the regions of Jammu and Kashmir are cool through the year. You can see that parts of Northeast are reasonably cool. You can see that the west coast is consistently cool through the year. Incidentally, I've found my retirement spots, okay, where I want to settle down eventually.

[12:11] But you'll also notice that there are, there is at least one spot out here, which seems to be flashing. It's got a different color. It's hot when the surrounding areas are cool, cool when the surrounding areas are hot. You're not able to quite see it as clearly on the screen, but there is one other spot here as well, that has a similar behavior that's a little clearer on this screen.

[12:28] The big one, that's Bilaspur, in Chhattisgarh. The smaller one is Shimoga, in Karnataka. We have no clue why. These exhibit countercyclical behavior. They're hot when the surrounding areas are cool, and vice versa, which means that they're fairly good retirement spots, summer homes, call it what you want.

[12:44] Incidentally, Bilaspur, this is a, the fact that Bilaspur has this kind of weather apparently is well known to Naxalites. I was told that they've been, for a long time, using this as summer camp or winter camp, depending on the weather, because they have sometimes to sleep outside, poor Naxalites.

[12:59] But the question is, why does this happen? And we don't yet know. This is an ongoing research problem, people are looking into it. One theory that came up was that it's because it's a valley, but then Shimoga is more like a plateau or hillside. Another theory was that it's because Shimoga gets a lot of rain, but then Bilaspur does not. We still don't know yet, but at least this is a pattern that gets spotted. And it's a pattern that's very difficult to spot analytically. It's very difficult to quantitatively define countercyclical behavior geographically. Worse yet, you're very unlikely to think of it in the first place.

[13:34] Let's move on to something in the retail context. We were working with a retailer who said, "Look, we've got a 40-page report, we want to condense it and get more insights out of it." So we put together a simple, compact dashboard that shows them a bunch of things like where people are coming from, which areas had lots of sales, where did they get a lot of opportunities, where did they miss opportunities, and so on.

[13:53] Now, out here the actual dashboard was extremely simple, but the crux of it was that it was able to focus their attention on what was key. And one of the things that I want to leave you behind with is that visualization is not just about fancy graphics, it is mostly about communicating ideas in a simple and easy-to-understand way.

[14:08] In this particular case, for example, one of the things that when we, on the first day that we prepared the report, we found that when we look at the section with lost opportunities, which was where are the people coming in and searching for stuff, but not buying. So that's effectively the equivalent of a stock-out situation, right? You've asked for something on the search engine and you're not buying anything. So, it could be stock-out, it could be a variety of reasons, but effectively that's a lost opportunity that you have there.

[14:33] Now, when we were looking at it, we found that there were a surprisingly large number of searches for a few keywords, most of all this word "Cherokee". There were a huge number of visits coming in for that, but absolutely no orders being placed. And this, when we ran the report for a few more days in the past, just kept happening, happening, happening.

[14:49] So, we went to the website, everything was fine. The item was in stock, it was well priced, all was fine. That evening the project manager went home and shot out a frantic email saying, "Do you know the site looks completely different when I view it from home? We have the winter catalog in summer." Some testing switch had not been turned off, or on, or whatever. And within the organization everybody was seeing the summer catalog in summer, but outside the entire world was seeing the winter catalog in summer, and obviously not a single thing was being sold.

[15:15] Now, weird thing is without looking at something like this, you'd never know. But then you know that. You know that without some kind of diagnostic you can get into weird kinds of issues.

[15:26] Another thing that came up was, where is the traffic coming from? Are there certain referrers that are sending us traffic that just do not lead to any conversions? eBay is a classic example. People buy on, let's say, Amazon, then six months later they sell it on eBay, and when they sell it on eBay they link back to the Amazon website, saying, "This is the item that I bought and therefore you're going to buy." So people click on that link, go to Amazon, see the product, come back to eBay, and purchase it, or make the transaction there.

[15:48] So, eBay sends a lot of traffic that doesn't lead to conversions, which is what we were expecting to see in the list of sites that was sending traffic, but did not lead to conversions. But instead what we found was a huge bunch of Ukrainian sites, Latvian sites, Russian sites, and this was a store in the UK that absolutely did not sell in any of the former Soviet countries.

[16:07] So they were a bit puzzled. They ran around, found someone who spoke and read Russian, got her over to look at the websites that were sending traffic, and she burst out laughing. What's so funny? She looked very sweetly at us and said, "You guys are in the middle of a Russian mafia smuggling operation."

[16:22] Okay, sorry, what?

[16:24] So apparently, the modus operandi is this. They buy in bulk from online retailers or any other place, they ship without paying customs duty, and set up stores in Russia. And when they want to describe the item, they just link back to the original site, saying, "This is what you're going to buy," and sell it. And it's a mafia, I mean, nobody can do anything about it.

[16:40] Their legal team threw a fit. They're, "Okay, start implementing controls. You've got to find out who these guys are. You cannot buy more than 10 items per basket. You cannot have more than three orders per day. You cannot have this. You cannot have that." One week, all of that was implemented. It was good fun watching it.

[16:55] While on the subject of fraud, an energy utility spoke to us and said, "Look, we want you to show something very simply. We are trying to move towards automated meter readings, and the problem that we are having is that the union is saying that you're moving to automated readings because you're saying that there are issues around correctness, you're saying there are issues around fraud. How many examples do you have?"

[17:11] "We have about a dozen examples."

[17:13] They're saying, "We are 100,000 people strong. We need some systematic evidence, you can't just give anecdotal evidence."

[17:18] But he said, "Look, I could try and figure all of this out with my huge SQL Server database, I could try and do some analysis. But, a) I don't have the ability. More importantly, even if I did, I need to communicate it to someone who's probably not going to understand all of the statistics that someone can put together. Can you help me put across this point in a very simple fashion so that it's convincing?"

[17:36] So what we did was the simplest possible thing, which is put together a histogram of how many people have meter readings of 0, 1, 2, 3, 10, 20, 30, 50, 100, and so on. You'll notice it's approximately a log-normal curve. It's reasonably, there are very few people with low meter readings, there are very few people with high meter readings. But you'll notice also that there are spikes. For example, the biggest spikes are at 50 units, 100 units, 200 units, 300 units, which also incidentally happened to be the slab boundaries.

[17:59] Now the way the metering system works is that if you consume 51 units, then your entire payment base shifts. It is not an incremental at a higher rate. Your entire rate shifts to a higher slab, which means that I have a strong economic incentive to keep my meter reading just at or below the slab boundary, because that way my rate is contained.

[18:17] Now, there are two ways in which this can happen. One is I constantly monitor the meter and the instant it hits 50, I turn off all my lights and fans, and do not consume electricity anymore, which is option one. Or 5 rupees changes hands, or how much ever, I don't know what the going rate is.

[18:33] So this was proof enough, and there was fairly strong and conclusive evidence for fraud that was happening at a systematic scale. But what surprised us was the fact that there were also spikes at 10, 20, 30, 40, etc., which completely flummoxed us. Now there's no economic incentive here. There's no reason to have a meter reading of 10 as opposed to 11 or 9. It's just one meter reading anyway, I'm not going to pay anybody for it. So we were surprised. We said, "Okay, something's going wrong," we didn't know.

[18:57] The Energy Commissioner said, "No, no, this is absolutely fine. See, I only asked you to find fraud, but you found a completely different, but equally interesting phenomenon. What you've found is laziness. These are the meter readings of the guys who never went to take the meter readings. They just sat back and cooked up a number, and when people cook up numbers, they cook up round numbers."

[19:12] Just last week he said, "I fired one guy who had not taken meter readings for an entire colony of houses simply because he said, 'Sir, there's a pack of dogs in the colony. How can I go inside?'"

[19:20] Fair enough. That's why we are going in for automated meter readings in the first place.

[19:23] I'm going to skip some of the other examples.

[19:27] A similar thing happened in the education space. And while as part of another engagement, we were looking to see if the same kinds of patterns could show us something. Now, we had the data around the distribution of marks. We said, "Let's just simply see it. What does it look like? Who knows what kinds of patterns it might throw up?"

[19:41] And when we plotted the marks for English, the number of people that have zero marks in English, one mark in English, and so on, all the way up to 100, this is the kind of curve that you get. It's approximately a normal curve, which is what you expect, but for this little spike. And you know what this spike is, right?

[19:56] The pass mark, exactly. So what's happening is all the people here scoring between 30 and 34 are being scooped up and placed into 35. Not that it's helping everyone, because there are still some people, the people in red are the people that eventually end up flunking because of other subjects, but at least a reasonable number of people are made to pass in English.

[20:13] But note that not everyone passes. The number of people flunking at 34 is nonzero, which means that it depends who's correcting your paper. At least in English, if you're a borderline student, you'd better pray to get a good teacher.

[20:25] This, however, is not the case in social sciences. Nobody flunks between 30 and 35. Except for three poor students, I don't know what they did, at 30, 31, and 32, just these three guys flunked. But otherwise all the social science teachers decided to get together and they said not to flunk anyone between 30 and 35, and just scoop them up. So, you'll see that the level of moderation or call it what you want, is quite high there.

[20:48] Which is not so in the languages. There isn't that much of this push-them-into-the-pass-mark kind of phenomenon. But then you may argue that there is no need for it if this is a subject where there are more students scoring 90% than any other subject, than any other mark. I mean, if like a huge chunk of people are scoring 90%, then I mean, why would I bother getting anyone to, force-fitting someone into the curve?

[21:12] In the sciences there is a lot of moderation, fairly heavy. And there are also a lot, there's also a lot of pushing up towards the higher side.

[21:19] Mathematics is a bit of an extremity. See, I happened to have chopped off this out here. It actually goes on to about two and a half times this size. It is also, despite this, the subject in which there are the largest number of failures compared to any other subject. There's also a little spike out here at the 100s. Now, I've heard a number of explanations for it, I'm not going to go into the theory of it.

[21:41] But what's weird is that even in a simple graph, when you just look at it, there's a whole story to be told.

[21:46] Let's take the ICSE marks, which is without doubt the weirdest pattern that I've seen, and this was in the press earlier last year. Out of the total 100 marks that can possibly be awarded, not one student in the entire country got 93 marks. Not one student got 91, not one student got 84, no one got 71, sorry, whatever that number is. Out of the 100 possible marks that could be awarded, only 33 marks were at all awarded [press reports say 33 marks were missing].

[22:14] So what happened to the rest? Now, people check the patterns of questions to see if they can only add up to certain kinds of numbers. No, that was not the case, there were a lot of one-mark questions. Then people started hounding Gerry Arathoon, the chairman of ICSE. After one week he comes out with a very mild sounding statement. He says, "We use a policy of moderation," sorry, "normalization, that leads to this kind of a distribution." That's it.

[22:36] What policy? Why? Nothing. This is completely unknown. It is a black box. If anyone knows anyone at ICSE that has to do with this, please do reach out to me. I would be very curious to see what's happening.

[22:47] This year CBSE had another interesting pattern. There were a huge number of students scoring 95%, but this was not because they were being pushed up. Notice the number of marks that are there in the 96, 97, 98 to 100 bucket. This year CBSE decided to wake up and counter all the accusations of moderation by looking at everyone who got marks between 96 to 100 and pushing them down. Very bad year to have taken CBSE exam. And that incidentally even beats the pass mark of 35 in terms of the size.

[23:17] Now, since we had so much of data on the education side, we said, "Look, let's do a little more of analytics on this. Can we predict stuff? Can we, for example, let's see if we can find out what makes a difference. Does gender make a difference, for example?"

[23:31] Now, how many of you people, let me ask the question, who scores more, boys or girls? Okay, how many people think boys score more?

[23:42] How many people think girls score more? Okay, that's a reasonable number. You're right. Girls do score more. Across the country the percentage varies. For instance, in Tamil Nadu it's about 2.5%, in Kerala it's about 2.3%, sorry, less than that, 1.8%, and in Bihar it's about 2.9% or 3%. So, but that's roughly the range. And consistently, in every case and in almost every subject, I say almost, in every subject, girls score more than or equal to boys. There isn't an exception, at least in Class 10 and Class 12, so fine.

[24:13] But then you would say, "Look, is this really a gender bias? Does it mean that girls are smarter?" Maybe, maybe not, I don't know. One theory that seems to explain this reasonably well is the drop-out ratio. There is a consistently higher girls drop-out ratio in every state than there is a boys drop-out ratio, which possibly means that the girls that are staying back in school are more likely to be the smarter ones. I mean, if you have two kids, both daughters, one has to be taken out of school, you're more likely to take out the one that is not studying as well as the other, right? So which means that there is a self-selection bias, and we do find that there is a correlation between the drop-out ratio percentage and the difference in marks. In Kerala, for instance, the difference is relatively lower than in Assam, where both the girls drop-out ratio as well as the difference in marks is higher. Maybe that is an explanation, I don't know.

[24:54] We had every student's names, we tried to see if the name makes a difference. Is there an impact of numerology? I mean, for instance, does the first letter of the name make a difference? How many people think that the first letter of the name makes a difference to the marks? 1, 2, 3, 4, 5, 6. Okay, strong believers in numerology.

[25:10] Okay, unfortunately, you guys are wrong. At least based on every single examination mark that I've seen, which is about 18 crores students' worth of marks, there seems to be no impact whatsoever of the first letter of the name on their marks. So please don't change your kids' names, at least for the first letter, if you want them to score higher marks. It makes no difference.

[25:28] Then we said, "Look, we have their date of birth, we have their address, everything. We can compute their horoscope. I mean, can we find out if the sun sign makes a difference, for example?" So, how many people think sun sign makes a difference?

[25:42] Okay, one. Only one.

[25:46] Okay, you win. The sun sign does actually make a difference.

[25:51] Turns out that on average, if you look at the marks distribution, June-borns score the lowest. September-borns score the highest, and the difference is not tiny, it is 120 marks out of 1,200. It is a whopping 10 percentage points, enough to get the topper down to the 33rd percentile. And there is only one other factor that seems to make a larger difference, and that is whether the student is SC/ST or not. Massive.

[26:12] We said, "Okay, let's redo this analysis. Let's repeat." This was for 2011 in Tamil Nadu. So, we redid this for 2009 and 2010 in Tamil Nadu. Same pattern. We've subsequently done it for 2005 all the way down to 2013. Same pattern. We did this in Karnataka, same pattern; Andhra Pradesh, same pattern; broke it up by district, same pattern; by gender, by subject, Class 10 versus Class 12, any which way you slice and dice it, unfortunately for you June-borns, June-borns score the lowest.

[26:38] You've seen this pattern, I'm sure, before. Malcolm Gladwell talks about it in "Outliers", where the Canadian junior hockey team only has players born in the months of January, February, and March. Not that there's any selection bias, it just so happens that there's a national training program and all of the people that join in for the hockey training at age 14 go through this program, and the only eligibility criteria is that you have to be eight years old, right?

[26:59] Now, let's say you're January 2nd born, you're almost eight years old, you come for the selections, you're told, "No, you're 7 years 364 days. Come back the next year." At which point you're 8 years 364 days, almost the oldest in the batch, better built physically, more mature emotionally, play a little better, the coach pats you on the back, you feel more encouraged, play a little better, to the point that at the end of six years of training the best players just so happen to be the oldest players in the batch, and it just so happens that the oldest players are the January-borns followed by the February and the March-borns.

[27:26] Schools in Tamil Nadu open around July. So the June-borns just make the cut-off. Six years one month old, they make it. July-borns could go either way. August-borns invariably miss the cut-off and end up therefore being the oldest in the class.

[27:39] So, now, I'm not saying that this is the answer. This seems very, very suspiciously a cause for this pattern. Now, it still wasn't clear why September-borns were a bit higher. So we said, "Let's do another thing. Firstly, let's just see if birthdays are random in general. Let's see how many people are born on a given day."

[27:54] So this is the pattern of births in the US, the number of people born on January 1st, January 2nd, all the way to 31st, so on for each of the other months. And you'll notice that there's a relatively large stripe around June, July, August, September, particularly in September. Now this is a known phenomenon, okay? Most conceptions happen during the winter holiday seasons, and nine months later is when the kids are born. So that's known.

[28:15] But what's weird is that there are very few births during the Christmas holiday seasons, during the Thanksgiving holiday seasons, during the New Year holiday seasons, during the Independence Day holidays. I mean, this almost reads like a holiday calendar rather than a birth calendar. Which probably means that doctors and hospitals want to move things around just a little bit so that they don't, you know, get disturbed during their holiday time. And given that a reasonably large proportion of births are C-section, it is possible to do.

[28:40] But let's not blame just the doctors and hospitals. Notice how few births there are on the 1st of April of any month [as said], April Fools' Day. You don't want your kid to be born on April Fools' Day. Notice how few births there are on the 13th of any month. Unlucky day, superstition.

[28:53] But Valentine's Day, Feb 14th, that's a good day for kids to be born on. March 16th and 17th, St. Patrick's Day, that's a good day for kids to be born on. So if the US can be this superstitious, then what's India like?

[29:05] That is the distribution for India. So, nobody is born in the month of August, or relatively few people. I've scaled the distribution. So, one of the people in the media that I took this to, he said, "You know, this is the month of Visakha," and went on to, you know, a 15-minute long exposition of the properties of the month of Visakha, which I don't get. And if you know something about it, good, leave it at that.

[29:29] But there's probably a simpler explanation for this one, at least. Let me tell you that this is the same data as I used in the previous slide, which is about 17 crores, sorry, how many ever students' worth of school admission data. Now think about it. If schools open in June, July, and your kid's August-born, especially if schools mostly open in July in Tamil Nadu, if your kid is August-born, as a parent you have a couple of options. You wait for one more year because your kid has just missed the cut-off, or you fudge the dates.

[30:01] Now, I'm not saying that the dates are fudged just because there are a large number of births in the first half of June. Notice the stripes on the 5th, the 10th, the 15th, the 20th, the 25th. Large number of kids that are supposedly born on this day. When people cook up numbers, they cook up round numbers.

[30:15] This has an impact on their marks. This is the overlay of marks, the average marks of kids whose birthdays are those days. And you notice that those born on the 5th, the 10th, the 15th, 20th, etc., score considerably lower marks than others, mostly because there's a higher proportion of younger kids who have been squeezed into these dates and brought into school early.

[30:31] The 1st of June is a bit of a disaster. It is the single worse day from an academic perspective. That is the day, firstly, it is the single most common birthday in large number of states in India. It is more common than January 1st by a factor of one and a half, which is huge. January the 1st in itself is about one and a half times more common than any other birthday. But January the 1st is mostly a rural phenomenon. The parents don't know the exact date of birth, the school has to put in something, so they put in 1st of Jan. So that's more explainable.

[30:58] June the 1st, however, is mostly an urban phenomenon, driven by people who want to get the kids in early, win the race, and look what it's doing to those poor kids.

[31:08] Moving on to a completely different topic. So, we were working with a restaurant who said, "Look, we've got lots of sales data. Now, we don't quite know what to do with it. Can you tell us, for instance, if our starting the snacks and starters business, which we did about 4 years ago, was a good idea, among other things?"

[31:26] So, we were playing around with the numbers and, as always, we felt, "Look, let's just see what the result looks like," and we put together a correlation cluster plot. So, each of these product categories is one of the items that they sell, so starters, breads, desserts, etc. Each number here is a pairwise correlation between two of them along with a scatter plot for a subset of the data. This isn't the full data.

[31:47] So, beverages and tiffins, for instance, have a 96% correlation. Typically, when somebody buys tiffins, they also buy beverages. There's a very strong correlation. Set dosa and coffee, in fact, happen to be for this chain the single most selling product combination. Desserts, you'll notice, sell well with everything. They're green all the way through. It doesn't matter what people have, they usually have desserts at the end.

[32:04] So, then we looked at starters. Now, starters sell well with breads, fairly strong correlation there, but breads weren't a huge selling product anyway. They sell well with desserts. Everything sells well with desserts, though, but they're negatively correlated with every single other product, meaning that what people are doing is something that I often tend to do: they walk into the restaurant, order starters, order desserts, and leave.

[32:23] Now, this restaurant had introduced starters about 4 years ago with the aim of bringing a large number of people into the restaurant. So, they had a huge, wide variety of menu. They had a pretty good spread and priced very attractively, so that they could get all these people in. Starters were their loss leader, right? It certainly was making them a loss. But what's worse is that when the people came in, they were ordering the starters, and it was not leading to an increase in sale of any of the other main margin items. In fact, quite the opposite: a decrease.

[32:50] In fact, we found that when we did this at an individual product level, not at a product category level, we found there was one product which was killing the sales of surprisingly large number of products. Any guesses on what that one product might be? Sorry? Idli, okay. Garlic bread. Pudina chutney. Okay. I didn't see if they had pudina chutney. I should check that out.

[33:16] Interestingly, nobody's suggesting beverages. Let me just move to the next one. Okay, for those of you who can't see it on that side, it's the item that's on the right extreme or at the bottom: the 1-liter mineral water bottle, which is strange, right? I mean, everybody orders mineral water, what's the big deal? And we didn't quite, I mean, we thought, "Okay, maybe it's filling their stomach and all that," but, hey, everybody orders water. That shouldn't be killing any sales.

[33:37] So, we went back to them and said, "We can't explain this, you figure it out." They went back and after a couple of months came back and, "We've done a study and now we know what's happening." Turns out that this is a fairly price-conscious segment that they're catering to, and it's mostly a segment of one. It's mostly individuals that come in to their chain of restaurants, not groups of people. Now, 1 liter is fairly huge. When these people pay for 1 liter of water, they want to make sure that they don't waste it, which doesn't leave them much room to eat all that much else and tends to dip their sales a bit across a vast variety of products.

[34:09] So, what they did was in eight of their restaurants, they changed the 1-liter packaging to a 200 ml packaging. Three months later gave us the data. All of it turned completely green. Well, not green, yellow, it was neutral. There was no impact of water whatsoever.

[34:21] At the same restaurant, what happened was, and we were looking at the daily patterns of sales across just to see what it looked like, and on graphs everything looked fine, in other words everything looked equally confusing with little line charts. So, we said, "Let's plot it on a calendar map," where I take a calendar, and on starting from October, November, December, all the way up to, I can't see there, June, let's look at for each day what the sales was, on a scale of lowest being red to highest being green, effectively a heat map overlaid on a calendar.

[34:47] And we found a bizarre pattern out here. Every Wednesday, in this particular in one point-of-sale terminal at one restaurant, the sales was dipping, every Wednesday, almost as if to balance it. Every Wednesday, at the neighboring counter, it was increasing. So, these are four points of sale terminals in one restaurant, two in the front and two in the back. So, it almost looks like every Wednesday, the people were shifting from this queue to that queue.

[35:08] We let them know and said something weird is happening. They came back a week later. Okay, we know what's happening. Turns out that the guy who runs who mans this particular counter takes half day off every Wednesday and the management just doesn't replace him. So, that counter was closed for half a day. Obviously, the queue shifts over to this side. And they said the manager was very proud that on Wednesdays the queue stretches on for very long. Obviously, given that this was an area where there were a large number of restaurants, beyond a certain point the queue starts dropping off. So, they'd been having a net loss in sales every Wednesday. The dip out here is much larger than the mild rise out here. So, every Wednesday, they'd been losing sales for nearly 7 months and the manager's been very happy about it because he had no clue.

[35:45] When you look at product correlations the way we did last time, now this is still a reasonably analytic way of looking at it, but then you could say, "Look, I can abstract this and take any kind of relationship and start viewing those together." For example, would it be possible for me to view the structure of people and relationships or companies, for example?

[36:05] Out here what you have is the directorship structure of the Tata Group over its entire history. All of the blue circles are companies and all of the orange circles are people who have been directors of the Tata Group. What seems to be happening if you plot this on a force-directed layout is that, and by and large almost any which way you arrange it, the group splits into two.

[36:23] There are a bunch of companies which, I've been told by the media, constitute the old group or old-world companies that cluster together, and there's all of these second group of companies which I've been told are relatively newer ones which cluster in. And while they have a few, you know, reasonable number of common set of directors, there are a number of people that are exclusively focused on one side versus the other.

[36:47] And we did a little more work on this and, in fact, as of this week, have shared it with the Tata Group to see what exactly this means for them. But if I were to make a prediction, in how many ever decades, if it happens, if the Tata Group were to have split, I would say that, yeah, that line is roughly the line along which the group would split into two.

[37:10] Some of you have may have seen another similar visualization that we put together for recruiting, which is what we continue to use. This is the social network on GitHub for all the folks in Bangalore. Each circle is one person. So, for example, this is a person called Sudhanshu Yadav, who primarily works on JavaScript, has 10 repos and 19 followers. The size of the circle is based on the number of followers they have. The color of the circle is based on the language they code in. So, all the blue folks are the JavaScript folks. So, if you just wanted to see the JavaScript people in Bangalore, that's them. If you wanted to see all the Pythonistas in Bangalore, that's them.

[37:49] And Bangalore, as you will notice, is a reasonably well, yeah, is a reasonably well-connected city. This is as of about 4 days ago. Reasonably tight in its network. You reach out to one person, you'll be fairly quickly able to find a large number of people, and it shouldn't be particularly difficult to move from one to another. In contrast with if I were to take a city like Delhi.

[38:11] Now, that's a different story altogether. Almost as many developers as Bangalore, probably even more, but absolutely no connections, by and large. In fact, I could go ahead and add the entire NCR region, let me add Gurgaon and add Noida to the mix and make this a little smaller so that it fits a little more compactly, and you'll see that it has made no difference whatsoever to the network. These people just don't talk to each other.

[38:34] Kind of lucky to be in Bangalore. I had an option of either relocating to Hyderabad or Bangalore, and this is what kind of made the decision for me.

[38:43] In or if you were to look for a place in Asia that has a similar behavior, there's only one other place and that's Singapore. Though, if you take these networks of Bangalore and Singapore together and instead of coloring by language let's start coloring it by city, then you have a somewhat interesting pattern. Incidentally, sorry, there's one person who's got a huge number of followers, [unclear name] in Singapore, whom I haven't, okay, 1,100 followers. That's probably the person with the largest number of followers in Asia. This happened to be fairly recently, I haven't seen this.

[39:13] But you'll notice that these two cities are completely segregated. There are very few connections between these, so Bangaloreans don't talk to Singaporeans. But we sure do talk to Chennaites. So, if I were to just take Bangalore and Chennai and put those together, that's, when it comes up, fairly tightly connected clustered network. I mean, not that Chennai itself is very connected, but when you add Bangalore into the mix, that's a pretty tightly connected structure.

[39:38] Now, part this kind of data is available directly from, you know, GitHub's API, for example. We also have luckily some access to private data, which includes, for example, ISP traffic. And what we did was took that and started finding patterns out of that. So, taking some fairly old data out here.

[40:01] We said, "Look, let's," one of our clients in the telecom space, they said, "Look, we are catering to a lot of digital, you know, we are putting together the data infrastructure for a lot of companies and for a lot of telecom operators. We'd like to cache as much content as possible. Obviously, we don't want the user to hit, I mean, we don't want to go fetch each page every time. If we cache some of these in between, then that would just reduce our bills and make things, more importantly, faster. So, can we figure out what are the pages that we should be caching?"

[40:29] We said, "Okay, that's a good idea, let's do that." We quickly started exploring by, you know, each category of pages, URLs that people visit. So, for instance, among content servers, what are the various content servers, and among the social networking sites, what are the various sites that they visit, and so on. With the size being the number of pages, and the color being, what they needed was the number of kilobytes per visitor.

[40:51] Then one category stood out out there, and they started wondering, "Okay, is this something we should be caching or not?" But they were very curious and they explored within pornography, and it turns out that there's one site that just completely rules it all. In terms of total volume of traffic that was going through their network, and they cover a fair bit of India, and it's like the bulk of the traffic that goes through. So, there is one site that just completely stands out. For those of you who don't know what this site is, please don't visit it now. Go home and take a look. One guy didn't, okay, he immediately went there and started looking into, oh, dear.

[41:26] What I've been showing you is a variety of kinds of visuals. But then your question is, "Look, how do I go about creating these?" Firstly, how did I create those? We have a product, so I'm with Gramener, a data visualization company, and we have built a product that created all of the visualizations that you saw. But to your question, what if you wanted to create this? And this is a question that I get asked invariably.

[41:46] My answer to you is: you already have the tools that it takes to create the bulk of these visualizations. You don't really need anything more. Do not underestimate Excel. The first couple of visualizations that I showed you were created on an Excel sheet that I'm about to show you now.

[41:58] So, if, for example, I want to color something on a map, let's say I want to color India's parliamentary constituencies based on the values going from 0 to 50% to 100%, and the color scheme that I want to apply is going from a scale of red to yellow to green, and I will take each value in the parliamentary constituencies and color it with a random number between 0 and 1 and fill the entire map, I get the entire constituent list of constituencies colored.

[42:30] Now, I could take any dataset, like, for example, I could take all of the parties and color it based on the parties and copy-paste the winning party. Where is party? Winning party out here as the list, and the result changes to a party-based color, which is what I actually copied and pasted into PowerPoint.

[42:50] A relatively simple use of macros and, you know, about like half a dozen lines, that's pretty much it. You can do geocoding in Excel. It just takes a few lines of Visual Basic.

[43:01] I'm sure most of you would have seen Hans Rosling's TED Talk, where he shows the tool that eventually became the website gapminder.org. You could do this. Motion charts in Excel are extremely straightforward. The best part is you don't even need to go into macros. So, out here, for example, you have a scatter plot that's moving. No Excel add-ins, nothing, just formulas. All it takes is you can pick a particular value for a slider, change things based on formulas, and get the stuff to move.

[43:29] Now, this, too, is reasonably known. Most people don't take advantage of the fact, but it's a reasonably well-known fact. What is less known, however, is that PowerPoint is an extremely powerful tool. The visualizations that I've been showing you are running on a PowerPoint deck, by and large, and with a lot of interactive features.

[43:47] For example, this is something that we did for an FMCG client. They said, "Look, we want to show look at our worldwide revenue. For example, out of our total revenue of 288 million," this is all anonymized data, "how does that break up by country? How does it break up by channel? Within that, how does it break up by product? And against each one of these, I want to do an ABC analysis. What should I do? Should I accelerate in this segment? Should I catch up? Should I grow?" etc.

[44:06] Now, looks like out here in Japan, I'm not doing so well, particularly in the partners segment. So, let me click on the partners channel to see if that is the case right across the world. Turns out that it is. Let me click on China to see if that's different. Turns out that it is. Click on product, click on back to worldwide.

[44:22] Now, all of this that I'm doing is not a web app. This is plain PowerPoint. Sorry, where did that go? Plain old PowerPoint, nothing more than that, and you can do this. Takes a bit of programming behind it, but the thing is, it is not just web pages that are scriptable, these are simple objects that you can create.

[44:38] Let me take a more complex example. We were doing something for an app store, where people were asking the question, "What determines the number of downloads?" So, for example, if I look at the daily growth of the daily number of downloads across each of these, so this is a simple bar chart. Now, if I take the 100% of downloads break broken up by country, then the bulk of it is in the US, followed by China, followed by Germany, and so on. The color here represents the growth. The green darker the green, the higher the growth; the lighter the green, the lower the growth.

[45:06] And I can start drilling down into each one of these. So, why did US grow? Mostly because the growth mostly came because of the growth in iOS 4. Why did that grow? Mostly because the tools and music videos segments grew. Games didn't grow as much. Why didn't games grow? Mostly because the newbie segment didn't grow as much, that's a relatively large chunk of it. And I can do this for every single one of these and get a reasonably complex visualization in PowerPoint.

[45:27] Further, if you want to take one of those treemaps that I looked at earlier, you can start looking at each one of these segments. So, which segment is giving me the revenue? Let me take an interesting date, 30th of March, is it, or April? Now, the retired segment is not doing so well. Why? Drill down into that. The mainly because they are not downloading games. Why is that? Because there's been a huge dip in the Java and the Android 2 segment, and so on. With all of this drill downs just in PowerPoint, you've got a fairly powerful tool out there.

[45:56] Let me leave you with one last example. This is something that I love. A lot of people say that, "Look, transitions are fine, but," sorry, I mean, "cutouts are fine, but you can't really do smooth transitions out here." This is the list of all the IMDb top 250 movies as of about a few months ago. They are sorted based on ranks. So, there's Shawshank Redemption right out there as number one, there's The Godfather, number, voila.

[46:22] Now, this is fine, but if I wanted to find Gandhi, for example, I would have to know the rank, which is a little difficult. What if I could sort it alphabetically? That works just fine in PowerPoint, too. In fact, you'd be surprised, but I find it's easier to do it in PowerPoint than in D3 or in our visualization server, for that matter.

[46:42] The tools are with you. Sometimes all it takes is imagination. There's just a couple of things that I want to leave you with:

[46:48] Number one, try and visualize data. You are very likely to find insights that you don't find with tables of numbers.

[46:56] Secondly, don't be bogged down by the tools. The tools don't matter, you already have them. It's mostly the imagination that matters.

[47:03] So, just a bit about who we are. Gramener is a data visualization analytics company. We've built a product that created all of these visuals. And that's it about us. Happy to take questions, if any.

**Audience member 1:** [47:24] [inaudible]

**Anand:** [47:26] We do. We do, but only for our clients.

[47:38] Sorry, I didn't hear the question.

**Audience member 2:** [47:40] What about the Tata?

**Audience member 3:** [47:43] The Tata company directors [inaudible] that graph that you were showing?

**Anand:** [47:45] Yeah.

**Audience member 3:** [47:47] So, was it D3 or just plain PowerPoint?

**Anand:** [47:48] D3 can't create it in PowerPoint, unfortunately. So, we've had to create it ourselves. So, see, these are actual PowerPoint objects. I can move them around, every single one of these. Unfortunately, this slide takes a bit of time to generate, but, I mean, if I were to All of these are native PowerPoint objects. Now, D3 works fine in a JavaScript environment, and Microsoft hasn't gotten to the point where they have as tightly integrated the JavaScript environment with Office just yet. They're getting there. When they do, we can we'll hopefully be able to use it, but this was created using our visualization server.

**Audience member 4:** [48:22] Hey.

**Anand:** [48:24] Yeah.

**Audience member 4:** [48:25] Right.

**Anand:** [48:26] Yeah. Oh, hey.

**Audience member 4:** [48:28] Hey. So, we're talking about scale, right? These clients like say Microsoft Excel and PowerPoint do have limits, right? Excel, you have can only have 1 million rows, right? What about when we want to visualize really tons of data, right? How do you

**Anand:** [48:43] I get this question so often: "How do you handle big data? Do you handle big data? Big data, big data, big data." I made a promise that I would always say "big data" at least five times in any talk. It just helps.

[48:53] So, how do we handle large-scale data in Excel? Well, okay, I don't want to sound like I'm a huge Microsoft fan. Not, but, incidentally, they have something called Power BI that can handle fairly large-scale data. They've got database that can handle large-scale data. See, old technology is not too bad. Old technology's been able to handle fairly large volume of data for a very long time. Airtel, for instance, runs on DB2. Ancient, creaking technology, but it gets all of the calls in the country routed and analyzed and, you know, it sort of works.

[49:29] Having said that, a lot of times, what I find is that the problem of visualization is not one of analyzing large-scale data, it is of getting insights out of data which is often summarized. How many product categories do you have? 70 billion? No. Probably more like few tens of thousands. How much can Excel handle? 16 million. [A worksheet holds 1,048,576 rows.] So, if you're looking at a product-category-level analysis, you don't have a problem. If you're looking at a user-level analysis, maybe you do, but then how often do you analyze at an individual user level? Can you consume data at the volume of 16 million? Mostly likely not.

[50:01] The thing about this is that when you're trying to represent something, you are limited by what the human mind can comprehend, which is at best about 10,000 data points at one glance. That's like a huge exaggeration. So, we've rarely been faced with problems of hitting the limits on the browser if you're displaying on the browser or the number of objects in PowerPoint because we hit the human eyes' inability much quicker. So, the answer to how do we handle large-scale data is: we don't, because we don't need to often at a visualization scale.

**Audience member 5:** [50:37] Here. So, you told that tools for visualization are already there, but all the visualization you do, how much data preparation was required before going to the visualization step?

**Anand:** [50:48] Hell of a lot. See, the sad part about data preparation is that, see, we as an organization are not into data preparation. We are into visualization, we are into analysis, and those problems are by and large reasonably well solved, which means that if an engagement earlier used to have about one-third of its time spent on data preparation, one-third on analysis, one-third on visualization, we've managed to crunch the visualization and analysis into relatively small chunks. Data preparation still takes as long as it takes and, therefore, is now a much higher proportion of the work. So, how do we manage it? Very badly.

[51:27] Okay. If there are no further questions, thank you.

**Host:** [51:36] Thanks a ton, Anand, for that super fun and interesting talk. I'm sure each of us in the audience thoroughly enjoyed it.

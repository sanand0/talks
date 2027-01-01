# Transcript: Visualizing the world's largest democratic exercise, Strata + Hadoop World London 2015

<!--
Source: https://youtu.be/oSJrX8zdjNQ (44:16), recorded 7 May 2015 in London. Anand uploaded it on 15 July 2015.
Made: automated transcript (Gemini) of the video's audio, corrected in December 2026 against YouTube's automatic captions,
a third machine transcript (Whisper) of the passages the story quotes, and the slides visible on screen. No human listened to it.
Timestamps are the video's own. [Square brackets] mark unclear words and editorial notes. Stumbles and false starts are trimmed.
Questioners are not named in the recording. The numbers called out during the quiz are the least certain part.
-->

**Anand: [00:09] [The recording starts mid-sentence.] ...a quarter of a billion, quarter of a billion registered voters. [India had 834 million registered voters in 2014.] It was a fairly large exercise that happened last year during the Indian elections. 

[00:21] What we were doing was looking at this to see if there were any insights that could be gathered from the massive volume of data that was coming in. But before I go ahead, a couple of things. Firstly, all the slides for this talk are at this website, gramener.com/strata. In case anyone can't see from the back, firstly, feel free to occupy the rows in the front. Or you could just open your browsers and get into this site and follow the presentation out there. And you'd be able to share the slides from there, as well, on Twitter. The slides are independently linked. My ID is sanand0 on Twitter, and some of these slides are going to be posted there as well.

[01:00] So, it started off when we asked the question, "What can we learn from all of this data that has been collected so far and is going to be collected? If we had every single statistic about the elections, then what can we learn about democracy in action?" Right?

[01:14] The data itself, firstly, was not all that easily available. The Election Commission of India has a website in which all of these files are available as PDF files. And there's lots and lots and lots of these PDF files. Right? So, each one of these is a massive collection. Thankfully, they are somewhat structured. If not internally well-structured, at least layout-wise they're reasonably structured. So, it's kind of possible to use Xpdf and some of the other tools like that to convert them at least into a parseable text form. So, you've got a structure where, from here, I can start using standard text-processing tools to kind of get it to a tabular structure, which looks like this. That took a good few months, but we got there.

[01:54] That's when the trouble starts because we have problems like, for example, the name of a constituency could be spelled in many different ways. So, this is a screenshot of OpenRefine trying to identify clusters of constituencies that look similar. So, out here, we have Madhira, Madira, and Madhur, which are actually two different constituencies, but OpenRefine kind of gets confused as to whether these are really the same or really different. And here are three different ways of spelling the same constituency. So, you've got Devarakonda spelled in three different ways. You've got Sulurpeta spelled in three different ways. But these three are actually distinct constituencies. Chinnur is different from Chennur is different from Chennur. So, it's a mess. 

[02:35] Across the years... well, firstly, one problem is that the name of the constituency can actually change. But, even if it did not, you never quite know if it's the same constituency or something completely different, right? So, we need to clean up this data, and there is a problem because we've got this massive stream of text and data out there, and we aren't too good with this. 

[02:59] To sort of prove that, let me sort of do a quick exercise with you. I'm going to put a table of numbers on the screen here, okay? And I'm going to ask three questions using these numbers. You can just write the answer down, remember it, whatever. It's just three numbers. Let's see how well you do, and we'll do a quick poll at the end. So, your time starts now. How many numbers are above 100? 

[03:22] Yeah, just think about it, write it down, whatever. 

[03:27] How many are below 10? 

[03:34] And which quarter has the highest total? 

[03:39] It's not an unusual problem. 

[03:42] Okay, so that was 30 seconds, okay? And just in case you're wondering, you know, that, you know, 30 seconds is too little, how often do you see people staring at a table of 100 numbers for 30 seconds, right? Let's do a quick poll. So, how many numbers were above 100?

Audience: [04:00] Four, six.

Audience: [04:02] Seven. 

Anand: [04:03] Any takers for eight? I've heard every number from... Okay, eight. How many were below 10?

Audience: [04:09] Three.

Audience: [04:10] Six.

Audience: [04:12] 12.

Anand: [04:13] 12. Okay, we got some spread there. And which quarter has the highest total?

Audience: [04:17] Bottom left.

Audience: [04:19] Top right.

Audience: [04:20] 48.

Anand: [04:21] Okay, I think I've heard at least three quarters. [laughter] I'm sure if I asked a little more, we'd hear the fourth one as well, right? Now let's do this with some basic highlighting, extremely trivial highlighting. How many numbers are above 100? Say it out loud. Six. How many are below 10? Sorry if you can't see from the back. Seven. And which quarter has the highest total? 

Audience: [04:45] Top right.

Anand: [04:45] Yeah. So, you've got that right. [laughter] 

[04:47] So, it's actually fairly basic, but there's a good reason for this. See, we've been, as a species, looking at numbers for the last 50 years, 100 years, maybe. We've been looking at text for, well, pretty much ever since the Gutenberg press, and we've been hearing stories for maybe, I don't know, 7,000, 8,000 years, ever since language has existed. But we've been looking at stuff for millions of years ever since we, as a species, have had eyes, and we're hardwired for visuals. We're not hardwired for stories, we are not hardwired for text, we are not hardwired for numbers.

[05:16] So, which means that if we can convert a cleansing problem into a visual problem, like, for instance, where I have each row being a constituency, and each column being a year, and each of these cells has the number of contestants that stood for elections. So, there were five people that stood for elections in this constituency in '57, three people the next year, and so on. Then, I can start making sense out of it in a slightly different way. I can look at the first row and say, "Okay, in this constituency, the first year, there was only one person that stood for election. The next year, there were three people, then two, then two," and so on. But, there's been somebody standing for elections right through, all the way from '57 to 2013. 

[05:50] But the next one, I have data up to 1972 and then it stops. It continues here, and then it stops again, and then goes back here. Once I put in the names of the constituencies, it becomes obvious. So, you have something that's spelled A-L-A-N-D, A-L-L-A-N-D. So, with the gaps, I can start merging it. I can say that these two are going to be the same, even without necessarily looking at the names, because I can see that this fills a gap that's out here. This fills a gap that's out here. This kind of fills a gap out here and so on. 

[06:16] Now, this is a case where there's a new constituency that's been created. So, there's nothing in the past. So, you've got to know that, you've got to have some contextual history. But it is possible to use the data to fill the gap. And that's something you're familiar with, right? I mean, that's, for instance, something that Google does. 

[06:28] The insight here that we need to remember is that data cleansing can, therefore, be looked at not just as a data extraction or transformation problem, it's really a pattern recognition problem. And that's a different way of approaching it. The kind of techniques that we use for pattern recognition could apply just as easily here. 

[06:46] And like I was saying a few seconds ago, this is something that you've seen on Google, right? So, automated spelling correction, you just look for two different spellings of the word, and see which one is most common, and that's probably the right spelling, because you're using the wisdom of the crowds there. For example, if I were to type two different versions of one particular constituency name, Bhadrachalam versus Bhadrachallam. Now, one has... sorry, one has 1.4 million results, the other has 14,000 results, factor of 100 difference, so you know which is likely to be the correct spelling. 

[07:20] So, automated error correction as well as... I mean, automated error detection as well as automated error correction are both possible, given enough volumes of data.

[07:30] Just as a brief aside, since we are talking about Google instant here. If you went to google.co.in and typed, "How do I convert to?" you get Hinduism, Islam, Judaism, and Catholicism, okay? If you try the same thing in the UK, I just did, PDF is the second largest religion. [laughter] MP3 figures in that list as well, right? So, it's bizarre. 

[07:56] We actually built a tool that helps you sort this out. You can see this on our website, gramener.com/search, where you can pick any phrase, and it, on a daily basis, checks out Google suggests across different countries, right? So, if you search for, "How to," in India, the number one suggestion today is, "How to kiss," followed by, "How to do sex," note the phrase, followed by, "How to get pregnant," and then, "How to lose weight." So, that's India's priorities, right? [laughter] 

[08:27] In the UK, it's, "How to make pancakes." And this has been number one for as long as I can remember. [laughter] Followed by, "How to make money." So, you know, that's not so important. And then, "How to lose weight." So, it always intrigues me that you have pancakes on top and, "How to lose weight," just a couple of notches below that. [laughter] The US is concerned about how to tie a tie. You know, that's like number one. 

[08:50] The kinds of questions that people ask, so "What happens if," Singapore is concerned about what happens if you eat ants. [laughter] Now, I don't know why they would want to eat ants, but it's also more bizarre that this has been the number one query for the last six months. It hasn't budged out of this table. In India, right now, it's, "What happens if the right eye blinks?" "What happens if the left eye blinks?" [laughter] I honestly don't know what the difference between these is. 

[09:15] The thing is, it's out there. I mean, the kind of stuff that you can do with data and the kind of stuff that you can learn from it is always bizarre. But, the thing is, we know that we are good at processing visuals, and we can therefore use that for insights, right? Sort of. 

[09:31] Let's take this example. We plotted the election results for the year 2004, where each constituency is colored based on the party that won, and that's the party legend on top. The first inference that you'd make from this is that the party in maroon won. Right? It's like all over the place, right? 

[09:47] Except that that's wrong. The party in maroon was actually the runner-up. The party in blue was the actual winner. And that's going to become easier to see when I show it to you like this, where each constituency is represented as a circle approximately at the location where it is in. And you'll see that the number of maroons is approximately the number of blues. And you know why you got confused, right? Because out here, area has nothing to do with the number of votes or the number of seats or anything. And yet, it is the dominant visual effect. 

[10:14] We see something that's large, we see something that fills the screen, we believe that's more important than something that's tiny. But this massive constituency has fewer people than, you know, dozens of these tiny constituencies that are hidden out here. And that comes out through this representation, which is a Dorling cartogram. A cartogram is something that distorts a map and shows an alternate representation for it. A Dorling cartogram, in particular, is one that shows these locations or geographies as circles. And then, there's a Demers cartogram, which shows it as rectangles, and each of them has their own place. 

[10:46] But in this case, the size of the circle represents the number of voters, and the color of the circle represents the party that won. Therefore, the area is effectively proportional to the total vote share of that particular party. If there were equally-sized circles, then the total size would actually be the seat share, the percentage of seats that they won, and would be representative of which party actually won under this election. 

[11:08] So, the visual can actually be quite misleading, and we, therefore, chose to use this kind of representation quite often over this kind of a representation simply because you want people to get the same message that they would have gotten through the numbers if they'd spent enough time on it.

[11:24] So, that's kind of what we do at Gramener. We're a data visualization and analytics company. We process large-scale data. We've got a platform that takes this data and converts it into analysis as well as visuals in an automated way. We don't actually do the analysis ourselves, we just build the software that does the analysis and display it in real time. 

[11:43] So, after we'd set up this company... this was about four years ago. Last year, CNN and Microsoft approached us and said, "We'd like you to do the following for us." The challenge that we had is we want to be able to transform the anchor into an analyst. We want them to go as far as being able to take questions live on television and answer these questions through your visualizations. 

[12:07] So, in order to do that, they installed this massive screen, a 92-inch touchscreen, and said, "Put your visuals out here. Back it with all the data that you've got. And when a question comes, this person's got to be able to, well, take the question and answer it directly by clicking on these visuals." 

[12:26] There is another hack that's happening out here, by the way, which is that out there at the back of behind the screen, you see a bearded chap in a red t-shirt. So, that's me making my first television appearance. [laughter] Managed to just get behind the screen and quickly call home and say, "Could you turn on CNN? I'm on TV." [laughter] 

[12:47] In order to get here, there were a number of challenges. But when we got there, a large number of things started to happen. People started asking fairly interesting questions with some interesting answers, and I'll walk you through a few of those first. 

[12:59] One question that came up was, "What was the least successful party?" Now, this is somewhat difficult to quantify in the sense that you could pick any party that did not win a seat and you could say, "Look, your percentage success ratio is pretty bad." But then, we were looking for a measure of least success. And after playing around with it, the party that emerged was something called the Doordarshi Party. Now, I hadn't heard of them. Most people that I spoke to hadn't heard of them. 

[13:28] But here's how it's panned out. In 1984, they contested in 97 constituencies, won exactly zero seats. They tried again. In 1989, 298 constituencies, at which point, you know, and out of the total base of about 500-odd constituencies, they were in more than half the country, there was only one other party that was contesting in more seats than them, that was the Congress, right? They won exactly zero seats. They didn't give up. In 1991, they tried again, this time with 321 contests, and won exactly zero of those. 

[14:01] So, over 760, 720 or so elections and a total of zero wins. But not just that, not only were they never the winner, they were never even the runner-up. At best, they were the third, and that was mostly in constituencies where there were only three people contesting. [laughter] 

[14:17] There have been various theories about what was happening here. My favorite theory is that so they apparently insisted that their candidates should be vegetarian, teetotalers, non-smokers. I think they weren't allowed to be married, or something like that. I wouldn't be surprised if they insisted that their voters had to be the same, as well. [laughter] 

[14:36] Another question that led to an interesting answer was, "Where did we have the largest number of candidates standing for elections?" So, we checked out the numbers, and there were some anomalies in the numbers. We had to actually go back to the raw data to verify that this was true. But, finally, the story that emerged was this. 

[14:59] In the state of Tamil Nadu, each circle here, as before, represents one constituency. The size of the circle represents the number of candidates. So, the larger the circle, the more candidates were standing for elections. And the color of the circle represents the party that won. You can flip through across the years. So, in 1967, not that large. 1971, nothing much has changed. 1977, now there's a sudden spurt. And that's because a new party has come in in 1977, which is, in fact, dominating and has won, and that's led to an increased participation across the state. 1980, nothing different. 1984, ah, now we have a constituency where there are as many as 90 people standing for elections. Now, after having covered the major parties, the rest of them would be independents. 

[15:40] An overall spurt in 1989. But it's only in 1991 that we have two really big bubbles. 264 and 249 candidates standing in one election. At this point, you no longer have a ballot sheet, you have a ballot booklet, where you have to flip through and find your name if you want to vote for yourself, and, you know, take that. 

[16:00] But all of this pales in comparison with the elections of 1996, where there's one constituency with 1,033 candidates, right? Now, this is not a ballot booklet, this is a ballot book. It's probably the telephone directory of the constituency. [laughter] And with bizarre characteristics. So, if you take the names, for example, out here, so there's a Palanisamy K, Palanisamy K, Palanisamy K, Palanisamy K, Palanisamy K. I mean, how do you figure out which Palanisamy K you are if you want to vote for yourself? [laughter] 

[16:28] So, which probably led to some confusion, because there were as many as 88 people who got exactly zero votes. They didn't even vote for themselves. [laughter] Probably because they didn't find themselves in the voter registry. [laughter] 

[16:41] So, you know, this is one way in which voters can get confused. But is this a general phenomenon? Do voters, in general, get confused if there are a large number of candidates? So, if I were to introduce a new candidate, does that mean that the winner's margin would reduce? Would that reduce the runner-up margins? Now, we tried this across a large number of elections, you know, for every single state, for across the country, for different years, and the consistent result has been this: that the winner's margin, which is on the vertical axis, is largely unaffected by the number of candidates. There's invariably a variation, but a factor that does not affect it is the number of candidates. 

[17:15] So, if you introduce 20 candidates into the election, say, "Stand up, stand as independent candidates," it's not going to make a difference to the winner's margins, but it is going to affect the runner-up margins. The percentage difference between the runner-up, the second, and the third steadily starts declining when there are more candidates. 

[17:33] So, which means that it's a winning party strategy to introduce new candidates. If you've got a fairly strong candidate and you want to be doubly sure, then you take 10, 20 independents and toss them into the elections to make sure that the runner-up does a worse job, but the likely winner gets a much better margin, potentially risky.

[17:51] But has this actually been applied? Well, the elections that we were covering had some fairly interesting characteristics of this of this sort, in fact, of a fairly strong nature. Unlike earlier elections, there were a surprisingly large number of duplicate names of candidates having exactly the same name as the sitting MP. 

[18:11] Specifically, there were 11 Chandu Lal Sahus standing for elections in the same constituency, and Chandu Lal Sahu was the sitting MP. There were five Lakhan Lal Sahus standing for elections in Bilaspur. There were three Jarnail Singhs standing for elections in West Delhi, and so on. 

[18:28] Did this actually work? Largely, no. And one of the strong reasons for that is because the voting happens not as much by the name as by the party symbol. So, the only cases where this actually worked was where the sitting MP was an independent candidate, and we don't have enough data to say that's statistically significant or not. We're watching for the next election to see if this recurs. 

[18:52] But hey, this is a tactic that is being used. It's also interesting that the single largest party, the Congress, does not figure in the list of affected parties, meaning there was no one from the Indian National Congress who had a duplicate name. In other words, this tactic wasn't tried against them. Now, I'm not making any conclusions or inferences from that, it's just an observation. But it certainly looks fishy that, you know, they weren't affected. 

[19:19] What about age? Does it make a difference whether you're an older candidate or a younger candidate? Is that going to have any impact whatsoever on the elections? Well, it turns out that the older you are, the higher the chance you have of getting elected or reelected, but there is a dip. Specifically, at age 60 to 65, it sort of comes down and then catches up after some time. It's almost as if people believe, "Okay, you're 60, you're going to retire, so I'm not going to vote for you." And it takes a few years for you to prove and, you know, keep trying and retrying elections until they say, "Okay, fine, you are in here for the longer haul." And people at the age of 90 do have an extremely high success rate. There aren't many of them, but the ones that live that long do tend to do pretty well on the elections. 

[20:02] This is irrespective of any kind of election, assembly elections, parliament elections. There's consistent dip, and it happens exactly at age 60. So, there's something about the retirement age that people say, "You know, no, we'll just send you off."

[20:16] So, all of these were preparation and build-up for the final for counting day, day on which the verdict was to be announced and we were getting ready for this. The deal was we had to serve an expected audience of 5 million visitors on three different sites. One was a pretty small site. The two major ones were the CNN website, the other was bing.com, which had an elections page, which is going to serve all of these. 

[20:45] So, the actual visual, like I said, was intended to allow the anchor to talk about the results real time as it happened. And here's how that was designed. Let me show you the actual visual. So, it's got two parts. The part on top is a summary. And this is a summary that shows a race towards the middle. That's going to be easier to explain through this video, which oh dear, I seem to have closed. 

[21:15] Videos, now let me reopen that. Elections 2014, let's open this video, okay. 

[21:28] So, as the day progressed, what we did was, on the top bar, showed how many votes were won by this alliance versus this alliance. And then, there was a third front, which also was growing from the middle. So, effectively, the theme was a race towards the middle, and each alliance is also broken up into the individual parties, at least the major parties that comprise of that election. So, unlike many other countries, it wasn't a two-way election, it was a three-way election, but with two dominant parties. 

[21:57] And, over time, the party that wins and gets to the absolute majority, if any gets to the absolute majority, pushes all of the others out. So, you can see that, towards the second half of the day, it's clear that the party in saffron or the alliance in saffron, which is the NDA, was the one that won the overall elections. 

[22:13] That was the first part of the visual. The bottom part, which you again saw there, was a map which shows who exactly won where at what time. So, you can see the evolution of history. But the important stuff were the filters where, at any point in time, you could ask questions like... in fact, let me tell you a few of the actual questions that were asked. 

[22:31] So, one question that was asked was, the party in saffron, which is the BJP, tends to be not very successful in Muslim-dominated areas. So, one of the viewers called and asked, "So, how are they doing in this election?" So, what the anchor did was clicked on, "Muslim 40% plus votes." So, there are 22 of these constituencies, and that's where these are. Out of these, the BJP was winning in click on BJP, three of these. So, that's not a pretty good performance, especially given that they were the party that actually won the election. And where is this happening? Show the list and so, two of these are in the state of UP, which is where they have a fairly strong presence in any case. So, they are able to hold on to a certain amount of their presence in some areas, but by and large, they're not doing so well. 

[23:18] Or are there cases where this party is winning where, you know, the BJP is winning, where the Congress won last year, oh sorry, where the Congress won this year and BJP won last year? In other words, the party that lost this year, are they able to take seats away from the winner? So again, he clicks on, "Where did the BJP win last year and the Congress won this year?" So, looks like there are seven constituencies where this happened, so only seven cases where there was a reversal of the trend. And many of these seem to be concentrated in the southwest. So, there's one state where you have this kind of scenario. 

[23:51] So, the fact that you could do live dynamic filters means that the audience, as well as the anchor, can turn into analysts and start exploring their own data. The challenge here, of course, was delivering this in real time, and I will be talking a bit about the technology behind this, but one small aside. 

[24:08] This is actually what the screen looked like when we produced it, because it had to be shown on television. And this is what looks like white when you record it on a camera for production, right? Took us a good week to get the color combinations right, because it had to work on print, it had to work on television, and it had to work on desktops and mobiles. Small things like this takes quite a while. 

[24:34] But back to the problem of serving fairly large volumes of data that's coming in at a fairly rapid rate. We were getting about 1.5 megabytes of data every second, and this needs to be streamed as rapidly as possible, because the speed at which people get the election results is a competitive advantage. And obviously, you've got to have real-time filters where you can't really afford to have the user click on something, take the data to the server, and then bring it back from the server.

[25:00] So, what I'm going to do in the second half of this talk is spend a bit of time on the technology behind this and the techniques, rather, more than the technology, that made this possible. The first is just data compression.

[25:11] The thing is, there are two parts to the data: one is the static part, the other is the dynamic, the votes that keep coming in, right? On the static side, there was only one thing that was relatively large. That was this image, the SVG. We chose SVG as a format as opposed to a raster format because it allows us to zoom in, and the resolutions that we were dealing with were extremely varied: on the one hand, print at high resolution; on the other hand, television with, what, 400 pixels kind of resolution. So, we do need to span the depth and rather than use multiple raster representations, we chose to go in for an SVG one, which was clocking at 3 MB.

[25:49] Now, the thing is, if you actually look at an SVG file, this is what the file looked like. The number of digits that are being used to represent any single location, it's like 13 digits. You never need 13 digits. I mean, your resolution's got to be several billions of pixels if you want to get to a 13-digits kind of resolution.

[26:13] So, what if we truncated it? Which we did. We got it down to two decimal places. Now, the good part is it brought the file size down to 95 KB, but it's kind of jagged. You can maybe make out the constituencies, but it doesn't quite look real. It looks somewhat artificial.

[26:29] Three decimal places, that's about 145 KB. So, a step in the right direction [unclear], but it's definitely looking better, but if you zoom in, that's not quite where we want it to be. It's still a little jagged.

[26:41] So, four decimal places, that takes it to 600 KB, still 1/5 of the original size. However, now, even zoomed in, it starts looking pretty good. So, simple things like just cutting short the number of decimals, factor of five reduction.

[26:55] The other part of it is compressing the live data itself, right? So, while we actually get 1.5 MB of data every second, what's changing is not so much. In fact, there's only one thing that changes: the number of votes. And if you predetermine that there is a static list of candidates and you know all of the metadata about the candidates, you know that this candidate belongs to this party, you know that this is how old they are and all of that stuff, if you leave that out, the only thing that is changing is a single array of the total number of votes, and you don't even necessarily have to send all of that, you only need to send what's changing because once they've gotten to a certain point, it doesn't change thereafter.

[27:36] So, what that did was brought down what was 1.5 MB into just 27 KB, fairly big reduction. But we buffered it up a little more because we did want some amount of redundancy. We did want the browser to have a little more information, rather than having to compute every single thing out there on the client side, just make it a little easier so that it was a trade-off between bandwidth and computation.

[28:02] So, overall, what was a static data set of 9.2 MB, finally came down to 379 KB on the first load and 4 KB gzipped on every successive load.

[28:16] Now, there was no algorithmic or tech tool-based technique that was used here, just two simple principles. One, make sure that you don't send the data over and over again, and just send the differences. And also, don't send what is unnecessary, try and reduce the level of redundancy and get the resolution down.

[28:38] And what we consistently found as a principle is that no matter what kind of optimization it is, every algorithm is beaten by just a clear thought process. You don't need a more sophisticated tool, you don't need a faster programming language, you don't need a larger platform with more hardware. More problems are solvable by just thinking it through.

[28:57] And seeing very often that this avenue isn't exhausted, it's a lot easier to ask for budget for more hardware than it is to try and actually crack this problem. But if one actually manages to optimize it, problems usually just vanish. We don't really have a big data problem, or rather the big data problem is probably just the existence of the word "big data," at least in the vast majority of the cases.

[29:22] The other thing that we had to work on was the rendering. See, if we have all of these filters, and the sheer number of combinations is enormous, you cannot afford to have every single click go to the server, come back and re-render it. That's going to be a nightmare. Firstly, there's a latency, and secondly, this is going to be viewed on mobile devices, on a 2G network, in villages in India. So, yeah, just not going to happen.

[29:50] So, therefore, the rendering actually has to happen on the client side. We therefore need a system where the data goes to the browser and the browser takes care of all of the rendering, which, when you think about it, what it's really doing is using the browser as a distributed computing environment. And technically, there's no reason why you couldn't offload your calculations. So, if you were running, let's say SETI@home, right, there's no reason why that can't be done with JavaScript on the browser at one level.

[30:17] Similarly, what we're doing here is computing layouts, what we're doing here is rendering stuff, and browsers anyway good at rendering stuff. There's no reason why some of the transformations, some of the computations, some of the layouts can't be offloaded to the browser, which is what we chose to do, rather than, and which is also why the data was extremely small. We were only sending the data through, and all of the rendering, all of the transformations and computations were happening on the client side.

[30:43] The actual source code for all of this is available on our website. You just do a "View Source" and you can see it, and you can see it from the slides that I've linked to on Twitter. But what I'm going to do is specifically talk about the approach or the approaches that are that are available today to do this.

[31:03] Firstly, let's look at the two different ways in which content is rendered today. On the one hand, you have the declarative approach. You have HTML, which says, "I've got a heading, I've got an SVG element, inside that I've got a rectangle, inside that I've got a circle," and so on, where you say, "This is what it is," and the browser takes care of the rendering. The other is a procedural approach, where in JavaScript, say, you would say, "Take the body element, to the body element add a circle, and then add a rectangle, and then color it in a certain way." So, the focus is more on the verbs on the latter side, the focus is more on the nouns on the former side, but two distinct approaches. That's two ways in which content can be written: by defining what needs to be written or how to write it.

[31:47] As for the data, now, we want to render content using data, and there are two different ways in which you can use data to render content. One is templates. Templates are roughly like saying, "This is the HTML string that I want, or this is the SVG string that I want, and I will construct it like any string. I'm not treating the content with any intelligence." The other is binding. "I've got a DOM tree, and into that DOM tree I would say I want this particular column mapped to the color, I want this particular column mapped to the width, I want this particular column mapped to the height," and so on.

[32:20] And these are two distinct approaches. There are libraries for the intersection of every one of these, and I've just picked one representative library for each one of these. Underscore, for example, it has one tiny little function, which John Resig wrote seven, eight years ago. It's a micro-templating library, which in, what, like, seven, eight lines of code, effectively gives you the ability to construct any HTML string with JavaScript embedded in it.

[32:45] And there's jQuery, which is classic DOM library wrapper, or just plain vanilla JavaScript, where you say, "Take this," where you construct an HTML string and render it. Or there's Angular, Knockout, React, libraries where you can in your HTML declare the structure and bind that to the DOM. Or there's D3, where you don't put anything in the HTML side, it's all in the JavaScript side, and you explicitly say, "I want to take this particular column and bind it to that attribute."

[33:14] I've got examples in my slides for how to create something like a bar chart using each of these libraries: Underscore, jQuery, Knockout, and D3, but I'm not going to go through these examples, you can do that at leisure. The point is, it's possible to take any one of these approaches.

[33:34] We finally chose to go with declarative templates, specifically using Underscore. This is not a choice that was driven by the technology. This is not a choice that we would make today if we were making that choice. This choice was driven primarily by the fact that we had to minimize the payload, and Underscore was the smallest library, plain and simple, just constraint that drives it.

[33:57] If I were to pick a space today to go for, it would be the declarative binding route, and the reason for that is it's easier to generate content declaratively. When you say when you think about it, you think in terms of the objects that you're going to create, you don't think in terms of the actions that you're going to do to create those objects. So, declarative is a lot closer to a content creator, and when creating visualizations, we normally act as content creators, and therefore that's the direction that I go at.

[34:23] Bindings are infinitely more powerful. The fact that if in a... let's take one of these filters. So, you'll notice that the top bar, as I click on any one of these, tends to move smoothly. Now, what that means is I can do animations, and that is not possible if you are recreating the entire HTML. If you said, "Here's a piece of code, now I'm going to throw that away, take another piece of code and replace it," fine, I can get transitions that are abrupt, but there's no way I can smoothly move one rectangle into another or one circle into another shape, or whatever.

[34:55] So, if you want transitions of any kind, there's no choice but to use a binding-based approach, so it has to be the latter. And that's why the bottom left corner is what we'd pick today, but the code that you will see there actually uses a declarative template-based approach, which is actually pretty powerful. In fact, I would argue that it's more powerful if you do not need transitions.

[35:14] So, with all of this we were set. The deal was that we were expecting 5 million visitors the next day, and all of this site was set up. The architecture was such that we had a server from Nielsen, which was pushing in data into a server at CNN's premises, and from there we were pulling in data into an Azure instance that was sitting in Singapore and was serving all of the locations.

[35:39] The plan was to have a content distribution network set up with four servers sitting behind the scenes. Unfortunately, thanks to simple human error, the fact that we were starting off at 5:00 a.m. in preparation for the elections and nobody had really slept the previous night, we just forgot to turn on the CDN. [laughter]

[35:58] So, really, there was only one server and not four, and that was to cater to an audience of 5 million, and we didn't realize it until about 7:45 or 8:00, at which point it had gone live. So, we were dead. [laughter]

[36:12] Traffic started coming in. By 8:00 a.m., we were quite worried, because in that 1 hour, we'd clocked almost 600,000 new users. The feedback was good: stuff like, "probably the best-done website for tracking elections," "Gramener seems to be the company that's running it," "must-watch link," "Bing's done a much better job than Google at the election results." This was a pretty big thing for Microsoft, was like, you know, "Can we actually beat Google at this?" And the feedback was consistently that, "Yeah, you know, Microsoft's done a better job of this than Google." But we were worried.

[36:43] By the end of 9:00 a.m., we were terrified because it's now gotten to the point, firstly, the server was at 85% utilization. Any more, it's not going to take it, so we were just sitting back and waiting for it to die, and when it dies, we can quickly... so, we'd made all the preps to turn on the CDN.

[37:02] The feedback was still fantastic: you know, "awesome visualizations," "for once Bing beat Google," and all of that. We're just waiting, but of all the weird things that saved us, what saved us was the sheer decisive victory of the BJP. The fact that they won... they were so far ahead by that time [laughter] that the election was actually called by 10:00 a.m. [laughter] And we were the only folks that thanked the BJP for [laughter] you know, for saving us from our server meltdown.

[37:32] So, overall, it wasn't 5 million visitors, it was 10 million visitors served by a system that was slightly less powerful than my laptop. Thank God for that. [laughter] Thank God for BJP for that. And that's kind of the story of our visuals.

[37:47] There are a few takeaways that I'd like to leave you with on this one. First is, like I said earlier, whatever data you have, try and present it visually. We as humans are much better at visual imagery than anything else. Having said that, it's also very easy to fool people with visuals, in fact, for precisely the same reason. Because we take to it instinctively, it's much easier to see something and react to it naturally, which may or may not be the right conclusion. So, it's easy to lie with visuals, very easy to lie with visuals, but it's also much easier to get the point across using visuals.

[38:20] Condense your data. We don't really have as big a big data problem as we think we do or as we would like it to be. It's certainly great for vendors. Any conference that I go to, I like saying the word "big data" five times. Sort of increases our value on the hype cycle, but no, you probably don't have a big data problem. You know, there's a bigger small data problem than there is a big data problem. Or even if you do have big data, just make it small: condense it, aggregate it, take samples. We've been doing this for centuries.

[38:50] Browsers are pretty powerful computing devices. The platform that I see most underused in terms of distributed computing is the browser itself. You can offload a lot of processing onto the browser and still expect it to work. You don't need to have all of this done on the server side. Think about that because that can actually make a big difference to your architecture.

[39:11] So, slides are at gramener.com/strata. You can reach me at my Twitter handle. My contact details are available there as well. So, hope you got something out of that talk. [applause]

[39:30] Any questions?

[39:33] And it doesn't have to be restricted to this. We can talk about visualizations in general if you like. Yes, please.

Audience: [39:39] Is this election site still online?

Anand: [39:41] The election site is still online. You'll find the link to it out there or you can just go to gramener.com/elections. So, the election site is live, the data behind it is available, the scrapers that pulled the data from it are available, so you can explore that.

[39:58] So, that's the code that actually crawled the election website, converted it into PDF, did a fair bit of the corrections and so on. It's an IPython Notebook. The site itself... So, firstly, gramener.com/strata will take you to this page. Incidentally, for those of you who are here, please do rate the session when you get a chance. All of my slides are online and you'll be able to browse that. So, some of these actually point to the live website itself. So, where you see... let me just quickly skim to the elections page. Yeah, here we go.

[40:41] Yeah, so this is actually a hyperlink. You can click on this little arrow on the website and that'll take you to the live visuals page, where you can play around with the results. "View Source," that will give you all of the code behind it. Most of it is unminified JavaScript, so you should be able to read it. And the data, of course, is available on GitHub, which is linked to from out here.

[41:05] Yes, please.

Audience: [41:06] Were these filters pre-defined or they are dynamically depending upon the viewers' questions?

Anand: [41:12] The filters were actually pre-defined, but they grew over time. The thing was the filters are largely constrained by the available data on the one hand, so we initially said, "Let's just put them all in and play around with it a little bit to see which ones get used." So, internally, we and Microsoft and CNN started exploring some of these, started creating stories around these and said, "Okay, fine, let's restrict it to this subset," which kind of fit in the available space, which was the dominant constraint that we had.

[41:41] But based on a few audience questions that came in, we had to rejig the filters and, you know, deprecate some, bring in a few new ones because that's what finally ended up happening. So, yes, the filters were predefined. But that does beg the question: what if we wanted it to be dynamic, right?

[41:57] Firstly, there's no constraint from a data perspective. It's really a space constraint or a design constraint more than anything else. So, one option is to have a settings section, or whatever, that allows the user to pick the kind of filters they want. But, personally, I believe any settings page is a cop-out. It's effectively saying that I am unable to design an interface that provides the user with the kind of interface that they want, and therefore I'm expecting them to take the additional effort of having to define settings and then use the action.

[42:33] What would be an ideal setting is if all of the relevant filters were here. Even better if the filters learned over time. Therefore, the most popular filters, based on what people are clicking, would bubble up on top, and then you have a "More Filters," where click on it. And you don't actually have to do the setting. If you've used it, it's got to be available for you thereafter, and if anyone's used it, it's more likely to be available for everyone else thereafter, right?

[42:55] We eventually moved towards that kind of a model, but that wasn't introduced in these visuals. That's done in a few other visuals that we've gotten. That's sort of the holy grail of settings equivalent that we try and work towards.

[43:12] Yes, please.

Audience: [43:13] Curious. Are you a consulting organization, or what's your product?

Anand: [43:17] So, we have a platform that creates arbitrary visualizations, so that's almost at a library level. We build custom solutions on top of that, therefore are an implementation organization, as well. And we also have pre-built tools that we sell. And that apart, we do consulting, but only on specific areas. So, we don't consult from a domain perspective. We have no domain expertise. We only consult on the data visualization and analytics bit of it and only on our platform. So, it's not an independent consulting piece, it's tied to the platform.

Audience: [43:47] Is the underlying library in-house, or is it sold as a product itself?

Anand**: [43:52] It's sold as a product in itself. So, our clients build visuals on top of that as well. Yeah.

[44:01] Okay, if there are no further questions, thank you. I am available one-on-one if anyone's to talk. [applause]

# Transcript: Building deep learning models on geospatial data to fight dengue, PyCon Indonesia 2020

<!--
Source: https://youtu.be/R1SskwIhBWU (46:25), uploaded 9 January 2021 by Bandung Python.
The talk was given on Sunday 15 November 2020, day 2 of PyCon Indonesia (online).
Made: automated transcript (Gemini) of the video's audio, then corrected in December 2026 against YouTube's automatic
captions, a Whisper large-v3-turbo transcript and the text on screen. No human listened to the whole recording.
Timestamps are the video's own. [Square brackets] are editorial notes. Fillers and false starts are lightly trimmed. Bold is ours.
Speakers: Anand S, co-founder of Gramener, and the moderator, Lutfi Zuchri, named on screen. Askers' names are from the screen.
-->

_Anand speaks until 36:12. Lutfi reads out the audience's questions from then on._

**Lutfi**: [00:01] So, good afternoon again everyone, if you are in room one as well. My name is Lutfi Zuchri and I'll be your moderator for the second session in this room. Today we have Mr. Anand as our speaker. Mr. Anand is a co-founder of Gramener, a data science company. He leads a team that automates insights from data and narrates these as visual data stories. He is recognized as one of India's top 10 data scientists and is a regular TEDx speaker. The title of this talk is "Building Deep Learning Models on Geospatial Data to Fight Dengue." Very interesting because it's also relevant to Indonesia. This talk is a step-by-step walkthrough of how to use deep learning models to classify satellite images based on OpenStreetMap building data to create more accurate population maps than is publicly available. You'll learn how to run deep learning models on geospatial data. So, if you have any questions, you can ask through Hopin, no need to wait. Mr. Anand will answer your questions in Q&A session. So without further ado, let's give a big round of applause to Pak Anand, welcome. Stage is yours.

**Anand**: [00:54] Thanks, Lutfi. Let me dive straight in. What I'm going to be doing is, well, as the talk indicates, talk about how we can manage mosquitoes. But, **why bother?**

Well, if you did a survey of which are the most dangerous animals on our planet, the top answers are roughly in this order: sharks followed by crocodiles, snakes, lions, then mosquitoes and dogs. Of course, people often put humans into this list as well, that's a fair point. **It turns out that the order in reality is quite different.**

[01:31] **That mosquitoes, for example, kill over a 100,000 times as many humans as sharks in any given year. Mosquitoes kill roughly, close to 3/4 of a million people every year and there's just no animal that compares even closely to how deadly it is.**

[01:53] And the reality is that it's partly a function of the infections. You can catch dengue, you can catch chikungunya, you can catch the West Nile virus. But partly it's also the breadth. There are 84 countries affected by Zika. In total in terms of the number of countries affected by mosquitoes, there are over a 100. And roughly 40% of the human population is at risk of contracting dengue.

[02:22] Now with that kind of an impact, clearly it makes sense to focus on preventive measures. And there are some very effective ones. One of them is based on the Wolbachia bacteria. Turns out that there is a bacteria named Wolbachia in most insects. And that includes some mosquitoes. Not all mosquitoes though. In fact, very few. The mosquitoes that transmit [he says “translate”] dengue, chikungunya, etc., they actually don't have the Wolbachia bacteria often.

[02:57] But if they do have this bacteria, then they don't transmit these viruses to people anywhere near as effectively. So in other words, if we could get mosquitoes to be infected with Wolbachia, then the risk for humans is reduced. While the risk for the mosquito population is... it's a fairly benign bacteria for mosquitoes.

[03:19] The way this works is, if you insert the Wolbachia into a mosquito and it breeds with a non-Wolbachia mosquito, then its offsprings are all going to be Wolbachia-infected mosquitoes. So what that means is that if you have a wild mosquito population and you slowly release mosquitoes with Wolbachia, over time, the entire population becomes a Wolbachia-infected population, which means that humans won't catch any of these diseases.

[03:54] This was actually tried out in Far North Queensland in Australia. And the region is effectively dengue-free. These mosquitoes were released very carefully in specific locations in this area. And there were approximately 40 odd such releases. And after that, they've been tracking the result for many years. And over the last eight years, there hasn't been pretty much a single dengue case in this area, in comparison with numbers that were in the hundreds every week prior to that.

[04:32] So given this kind of an impact, what does it take to get this into more regions? It turns out that it's not so simple. In fact, there are a number of operational and people-related problems.

Firstly, the place where you release it needs to be pretty accurate. You've got to place it within a 50 to 100-meter radius, and that's because these mosquitoes are pretty expensive. And you don't want to waste a Wolbachia-infected mosquito's cost in a region where it won't carry. It's entirely possible that the mosquito would die, it's entirely possible that it won't breed, it's entirely possible that it's not in a human region.

[05:12] Which brings us to the second issue. That we specifically want to release in the most populated regions. There are two kinds of populations that we need to factor in: mosquito population as well as human population. And it's only when both of these are high, do we want to release it. Fortunately, they're highly correlated. Where there are more mosquitoes, there are more humans.

[05:33] And the third is that all of this has got to be done on data that's reasonably accurate. How often in third-world countries do we have data that's good enough that we can rely on it to a 50 to 100-meter radius? And I'm going to be showing you an example in Uganda where data exists, but it's potentially not accessible. If it is, it's not accurate. If it is, then it's not granular enough.

[06:02] This apart, it's a very resource-intensive process just figuring out where to release. And you can't get it wrong, you can't iterate on it. You've got to work with the local civic authorities. That takes a lot of planning, that takes a number of volunteers who will be trained on how exactly to release and how exactly to track over time. And this planning requires a lot of specialists: one on the GIS side, to exactly figure out where the human population is, and therefore figure out whether we have an optimal planning of release across these.

[06:36] This was a process that was effectively taking the World Mosquito Program something like three months to just figure out where they need to release using a team of specialists. And that's effectively where we came in.

So quickly, by way of introduction, as you just heard, I'm one of the co-founders of Gramener. And our team works with clients across the globe including Microsoft, along with whom we were partnering with the World Mosquito Program to effectively help simplify data science for everyone. And the challenge or the problem that we were tackling specifically here was, how quickly and accurately can we identify the exact release locations in any city?

[07:22] So what I'm going to do is talk you through the core of the problem first and how we solved it.

The core problem is this: we don't really have good population data at a 50-meter radius or, actually, 100-meter would suffice, and we don't have that. The best source of population density that we have is something called the "Gridded Population of the World", the best global source. And this gives us, for every square kilometer of the planet, what is the total population?

[07:55] Now that's reasonably good, but not dense enough for us. We effectively need a 100 times that resolution. So how do we convert this data into something that's at a 100-meter radius?

Well, it's a three-step process. One of the things we know is that population is very highly correlated with building density. So if, as step one, we took the world population data at a 100-kilometer [he means 1-kilometer] square level radius, and on top of that we overlaid two things: one, vegetation data, so let's just remove any places which are, let's say, forested for example, because people are not going to live there, people aren't going to live in oceans or rivers by and large, and overlay that with the building footprint data because, to a reasonable extent, building footprints are an indication of the number of people.

[08:58] Now this method has its issues. For example, how do we differentiate between a tall building and a short building, right? If there's a multi-storied building, the population density is going to be higher, and otherwise, it's going to be lower. So that is a second-order approximation that we need to factor in. But in countries where the building density does not vary too much, which is usually also those cities where we have a serious mosquito problem, it turns out that we can, by and large, use the building footprints as a pretty good proxy for where humans and mosquitoes are.

[09:36] And that's the second step: get the building footprints. And the third step is to join this data, effectively applying a spatial join on the one kilometer level down to the 100-meter level, getting it to 100-meter square grids.

What I'm going to do is talk you through how we did this for Kampala in Uganda, which is the largest and the capital of Uganda.

[10:03] As I'm going through this, this talk was originally planned to have two parts. The first part, where I would take you through how we used the gridded population data and building footprint data to create the finer population density using Python. The second part was how we go about building a deep learning model that detects these footprints if this is not available.

[10:30] Unfortunately, I'm not going to do the latter. We realized that the data that we were using for training was satellite imagery that was purchased, which I don't have permission to share during this talk. So I'm actually going to skip a quarter of this talk, which is focused on how we build this deep learning model and converting it into building footprints. Conscious that this is something that you would have been very keen on and it really is an exciting step. Acknowledge this is a miss from my side, and I'll make it up for you by making sure that an anonymized version of this does get published by the end of the month, and I'll share that in the groups.

[11:13] So let's dive into how exactly we did this for Kampala. Going to switch over to Jupyter.

So let's start with Kampala. It's the largest city in Uganda, and that's kind of what the satellite map looks like. On this, first let's start by importing the libraries that we need. Now, the two packages that we primarily use are, first is GeoPandas, and second is Rasterio. GeoPandas is effectively the Pandas equivalent for geospatial data if you haven't used it. And for those of you who may not be familiar with Pandas, think of it as the primary package that you would use for processing any kind of geospatial data.

[12:03] Rasterio is specifically helpful when dealing with raster data. Geospatial data often comes in one of two forms. The first is like, like what you saw on the previous slide, raster data where you have a picture and each of these points represents a specific location on the planet. And these are often geo-encoded, meaning that the image itself knows that this particular point has a certain latitude and a certain longitude. These are often rendered as GeoTIFF files, which is an extension of the standard TIFF, .TIF, file format.

[12:41] The other is a vector data. And GeoPandas has some solid capability to process vector data. One of the things that we can do that is more effective in vector data is intersect two shapes and then say how much of this shape is a part of that shape. And we'll be using a lot of that, so that's where GeoPandas comes in. And then we're going to be using Seaborn and Matplotlib to plot some of the stuff. Those aren't as critical.

[13:13] Let's continue. The first step, as I mentioned earlier, is... well, okay, pre-first step: let's start with the boundary data of Kampala. Now where does one get... yeah, okay, where does one get the vector boundaries for any region? The short answer is just a search on Google would get you these data sets. They are fairly popular. One popular source is the GADM database, but a Google search does a pretty good job of that. So here's one link from where we got the boundary information for Uganda. And this is available as a GeoJSON file. A GeoJSON file is a JSON file with a specific geographic extension.

[13:59] Now when we load this data and plot it, this is what it looks like, and you can see that the shape of the region is roughly in line with the shape of the satellite image.

Now let's dive into population data. What we want is the population for every 100-meter square grid within this, for which we start with the population data at a world level and then get it down to Kampala level and then get it down to the grid level. So where can we get world population data from? That's available from the GPW, Gridded Population of the World dataset, which has a population count across 2000, 2005, 2010, etc., and you can download a single GeoTIFF file, which is roughly half a gigabyte.

[14:51] That's the file that we have. And when we load that—incidentally we're loading that using Rio, which is capable of handling raster geodata—the next step is we're going to just take that region that corresponds to Kampala. So we take the window in this that corresponds to the box for Kampala. Now we computed box from Kampala's boundaries, and when we apply this, the net result is that we have an image that shows specifically the population data for Kampala. So from the overall level, we've broken it down just to Kampala.

[15:37] Now there are a few other things that we are doing here, which is that if we had just taken it to this boundary, all of the region outside of Kampala would have come in and that will mess up our population counts. So what this is doing is using a Rio functionality called masking. We are saying, "Take the world population dataset and mask it with the region's geometry, and make sure that you get every single cell that is touched." So if the boundary of Kampala touches any cell even a little bit, make sure that it's included, and crop the rest of it. So if there's any cell that does not fall inside Kampala even a bit, then just remove it. And then we say, "Look, show me only those regions that have any kind of population data."

[16:26] So with this, we have the population of something that's very close to the Kampala boundary. It's a little more because if there are some people living in this tiny little corner that is outside of Kampala, then this image will actually count those people as well. We'll get rid of that later.

[16:47] Now why does this tiny little grid matter? Well, the reality is that we're actually going to be going into even tinier grids at a 100-meter radius, and if one of the locations that we need to release it is going to be this grid and we are basing that on the fact that this entire cell's boundary is going to be included, or the population is going to be included, then we're going to run into accuracy problems.

[17:15] But the other issue is also that the center of this cell literally falls outside of Kampala. And if the algorithm says the best place to release it is there, then we'd be talking to the, I don't know, let's say the counselor of Kampala, saying we want to release it. And he's going to come back and say, "But that's not even in Kampala. That's a different boundary altogether, you've got to be talking to a different person." And a fair bit of effort is going to be wasted that way. So these things we've learned matter quite a bit.

[17:43] So now we have roughly the population of a 100-meter grid within Kampala. Let's go to the next step. We want to merge with the building footprints. Now where do we get the building footprints from? Well, fortunately, building footprints are available from OpenStreetMap, and what we did was pulled out one of those OpenStreetMap outputs and that's available as a... oh sorry, sorry, no, before that.

[18:16] What we need to do is, given that this is raster data, if you want to do any kind of joins, we have to convert it into a vector. And that basically means converting it effectively into the equivalent of a data frame in which each of those shapes are regions or vectors. So we do that using the library Rio. Rio also has a command line function. You saw that we had imported Rio earlier, but you can use it as a command line API. What we do is take the same TIFF file that we saw a short while ago, and then with a specified precision, convert it into a GeoJSON file. So that effectively says read the TIFF file, save it as a GeoJSON file.

[19:00] Now we can use Pandas to read that file, and this is what it looks like. Each row is a region which contains a geometry—the geometry is the actual shape of that region—and the value. In this case, the value is the population of that region. What does this look like from an output perspective? This is what it looks like. So we have a small little cell here, a rectangle, that has a certain population. We have a long strip here that has a certain population. We have this strange shape that has a certain population.

[19:35] So what it's done is taken all of the data in that raster image and created shapes saying all of these shapes have roughly equal values. And that now allows us to start doing the joins. Now this in itself would normally have been okay. The only trouble is that there is a small quirk in the way Rio works, which is that we want the total population in each polygon, but Rasterio actually calculates the average in each polygon. What does that mean?

[20:12] So what it's saying is that there is... the population of this region on average is whatever this value is, not in total. So the fact that this is red indicates that on average the population density is high here, not that this particular cell has high population. The fact that this particular region has a much bigger area is likely to indicate that the population will be higher here.

[20:44] So what we want to do is convert this by multiplying it with the area. So we do a small tweak there. What we do is get the width and height of all of the polygons and convert that into each cell's width and height, and update it to multiply it with this, the tile width and height. The tile width is basically the number of rows, the tile height is the number of columns, or the other way around. And we multiply it to get the total population.

[21:18] Now with that, we have these additional columns and the tile population now reflects the actual population rather than the population per tile [he means per square]. And this is what it looks like. So this region has the highest population, not population density, it is the highest population. And this region, which you saw had a much higher density, because it's smaller, has a lower total population even though it's got a higher density. But at least we now have our numbers right.

[21:50] What we've done so far is:
1. Taken the world population data.
2. Cropped it into Kampala.
3. Broken it into grids of one kilometer by one kilometer, which is how it was available, and converted it into a vector format and calculated the population.

Now comes the next major step, which is breaking it from one kilometer tiles into 100-meter grids. How do we do that?

[22:14] Now here's where the building footprint data comes in. Okay, now before that. What we do is first convert each of those big tiles into smaller tiles. I'm not going to go through the entire codebase, but I'm just going to very briefly walk you through it. This is a function that takes a single 1-kilometer by 1-kilometer tile, and then what we do is, for this overall boundary, break it up and calculate... with the width and the height of 1/10th of that tile. Basically create a 100 by 100 [meter] grid and convert that into a series of polygons.

[22:56] Now once we have these polygons, we then use the GeoPandas clip function to say, "Take the overall tiles and then clip it based on these 10 by 10, which totals to a 100, breaking it up into much smaller tiles." And not just that, drop the edges. You saw those small corners that were popping outside. Let me show that image again. So, those cropped images, here we are, yeah. You saw some small regions that are getting cropped out of that. When we break it into a 100 by 100, we also want to remove these. So that again we accomplish using GeoPandas, and the net result is that we have a new region... a new shapefile in which the number of grids is much larger. The original had only 561 tiles, that was from the Gridded Population of the World data.

[24:07] Now we have much more than that, 125,000 100-meter grids, with many of the areas cropped off and they're also more regular and rectangular. I'll show you what this looks like in just a bit because at the moment it doesn't have much by way of data.

Next, we load the building footprints. Where do we get the building footprints? Well, Microsoft has this data, or you can use OpenStreetMap data, or there is a way of using satellite imagery to create this. Like I said, this is not something that I am able to present for this talk, but there is a link that I provided and I'll share the link to this notebook with you, where you can effectively apply a building classification algorithm to satellite imagery, which you need, well, if not at this level, something close to this level of granularity and be able to get this kind of a footprint data set. But luckily for us, in Kampala, this data already exists.

[25:08] So what we're going to do is read that footprint data, make a few small transformations and we get this building count which gives us this kind of a building footprint. What that tells us is the exact locations of each of the buildings aggregated at a slightly higher level plotting the centroids.

[25:30] So now if we have the shapes of each of the buildings and we have the population at a 100-meter by 100-meter level, what we can do is compute, first, the number of buildings and the building area in each of these grids and then use that to morph the population.

The logic is this: **supposing there are two 100-meter by 100-meter grids, the first is only 5% populated with buildings, the other is 95% populated with buildings, there must be a larger population in that grid with 95%.** So if I take a 10 by 10 set of grids and see where exactly the buildings are, I can distribute the population in that big tile in proportion to the building area within each of these smaller ones.

[26:22] So the first thing that we do is create a geospatial join and this function, `sjoin`, a spatial join, is at the heart of the bulk of the transformations that we have. We take the grid data and the footprint data and we perform an operation based on the left join, which basically means give me the data against the grids, I don't care what you have footprints for, but for my grids, I want you to take all of the footprint data and put it in.

[26:48] And the operation is `intersects`, we won't go into that. The net result is that now we have a new shapefile and this shapefile has a few additional columns such as building count and building area, which in this case is `NaN`, indicating that there is one particular grid, in fact, all of these five grids, don't have any buildings and have zero building area.

[27:14] Now that's important because, obviously, earlier we would have just taken the overall population and distributed it to this grid naively, but now we know that there's a whole bunch of grids that shouldn't even have any population because there are no buildings there.

The net result is that earlier we had about 114,000 grids and we had about 397 [thousand: the screen says 397,567] footprints, which is roughly buildings. That's created a total of 460,000 polygons as an intersection, which we must now stitch back.

[27:48] The process of stitching back looks like this: we do a `groupby` on an index column—the index column is something we created against the index—and we aggregate it. Pick the first geometry, add up all the building areas, count the number of buildings, and the tile parameters, we just pick up the first tile parameter because it's going to be duplicated right across. That's at a higher level.

[28:13] So now what we have is the original building footprint area, which was about 55 million square meters, is now distributed among the grids, again comprising of the same 55 million square meters. But now we know exactly each row or each cell in that grid, which is 100 meters by 100 meters, what is the building area for that grid and what is the building count for that grid. And as you saw, first five had no buildings, neither count nor area.

[28:46] So now we know the area and the count of the buildings in each grid. This is what we're going to take... okay, there's one more thing that we need to do. Remember I mentioned that some of the grids are going outside the boundary. So we also crop that area based on the population.

[29:06] So if we do that, it turns out that the population actually shrinks a fair bit. The original population in that gridded area all put together, in that entire grid, was about 12.8 million [the screen says 12,827,482,392: billion]. The adjusted population that fits that boundary exactly, that's about 7.5 million [the screen says 7,539,802,685: billion]. So when we knock off all of this white area and this light yellow area, we get the population that fits exactly within the Kampala boundary, which we can now redistribute.

[29:41] So that's what the final grid looks like with the more accurate shapes.

Finally, we do the distribution. What we do is distribute based on two things: how many buildings are there and what's the building area. Now why are we using both of these and why not just the area? Because to be fair, this is a somewhat imprecise thing. Meaning do the same number of people live in a given building or do the same number of people live per square foot?

[30:17] It's hard to tell. I mean, wealthier populations tend to have the same number of people in a building whether it's 3x as large or 1x as large, but on the other hand, larger buildings are a reasonably good indication of more people living.

So one principle is one person per household or one household per building, another principle is a certain number of people per square foot. We don't know and we've left it to others to figure out what is the right geo-social model.

[30:54] But for the purposes of this example, what we've taken is a simple weightage of 50%. So what we're doing is for each grid, saying, "50% of that tile's population we distribute based on the building count." So if there are 10x more buildings, give it 10x more weightage, and 50% of the weight is to the area. If there is 10x more building area, give it 10x more weight.

[31:20] And based on that, we now have the overall population within these grids distributed and this is what it looks like.

At a 1-kilometer resolution versus the 100-meter resolution, these are the densities. It allows us to effectively say that, "Look, in this big blob, while we know that there's a relatively higher population density, it's not uniformly distributed and you've got to pick these specific areas to release the mosquitoes in."

[31:53] So out here, if we wanted to identify, let's say, 100 release points, one naive way of doing it would be to simply pick the largest of these items, the largest of these cells, the reddest of these cells, sorting in descending order. What we did was went a bit further and clustered them geospatially, which is again something that I'm not going to cover in this talk, but then took them together and said, "Here is an actual recommendation of release sites. If you want the top 50 release sites, here's where you would place them. If you want the top 100 release sites, here's where you would place them."

[32:29] Now what we have as a result of this... I'll come to what we have as a result, but the net impact is that the amount of time that it took for them to compute where exactly to release shrank from about three weeks to two hours, which was a pretty big savings. Supposing there's a new city and they have to act quick and they want to know what to tell, let's say, the council, the city council, then in two hours they can compute a plan and take it to them and say, "On your map, here are the points where we are going to release these mosquitoes, so can we plan the infrastructure and permissions around that?"

[33:12] The second is accuracy. Earlier they needed a team of specialists and human calculation always involved a certain amount of error. Now it turned out that based on the post facto accuracy measure, this automated system was roughly 70% better than the original release plan.

And there is also an improved efficiency in the post-release monitoring and validation. What happens here is after we release, we need to check whether these mosquitoes have actually spread around and we need to figure out where exactly those points are that we place monitoring stations to see what the percentage of Wolbachia-infected mosquitoes are and the planning for that also became much more efficient because they have a starting point that they can iterate on. This last part is not yet fully automated.

[34:02] Now this is something that is going to be taken globally. It's being rolled out in as many as 10 countries, including in Indonesia in various regions. And if this proves to be successful at a large scale and we can prove that it's an economically viable and scalable model, then there is a reasonable chance that we may have brought the vector of one of the deadliest animals in the planet under control.

[34:31] What can we learn from a geospatial perspective? I'd say there are three things that we as a team learned:

The first is spatial joins and the power of spatial joins. Data from one dataset, specifically building footprints, can help us refine a completely different dataset, which in this particular case was the population of each of these grids. Given this, we have the ability to impact practically any kind of spatial data improving it using a different kind of spatial data.

[35:07] The second was the power of at least two of the libraries that I showed you, GeoPandas and Rasterio, and the specific capability was in being able to automate the process end to end. There was no human intervention. Basically say, "Here's the city," and make sure that it has the world population data, the city's boundary file, and the city's building footprint. Given this, the exact release points are the output directly. And these two libraries were the ones that made that possible.

[35:38] The third is that even if you don't have that geodata, it's actually possible using satellite imagery to infer that. This is the part where I was going to talk about a deep learning model to detect building footprints, but unfortunately, that's not something that I could talk about, but that was the third biggest learning. So which actually brings us to the end of what I was going to talk about and I'd love to take questions on this.

**Lutfi**: [36:12] Okay, that was an amazing talk. We have lots of questions. I still need to order some of them.

Okay, start with simple one. Is it simpler to use other map like Mapbox to segment the population?

**Anand**: [36:36] Okay. So Mapbox is a fantastic frontend tool and if you want to visualize any maps, it's great. If you want to do a certain amount of spatial analytics, it's great. If you want to do any kind of spatial joins and post-processing on top of that, Mapbox wouldn't be the tool we'd use.

[36:58] As a simple rule of thumb, the approach that I use is if I need to do any calculations and create new maps, then I'd use GeoPandas. If I wanted to render the maps, I'd use Mapbox.

But is it simpler to use Mapbox? Yeah, I guess... well, no, I wouldn't even say simpler. It's easier to expose on the browser. So if you want an application that serves it to people, then yes.

**Lutfi**: [37:30] Okay. Next question, [from Satrio Adi Prabowo] "Since it's hard to get actual the most recent geospatial data, how do we know, measure, our geospatial analysis is still relevant?"

**Anand**: [37:42] That's a good question. The thing is there are three problems with the geospatial data's recency and relevance. The first, like you said, is can I get it? The second is if we've got it, how accurate is it? Both from a timeliness perspective and an actual data perspective. The third is the granularity problem that we saw. Is it at the level that we actually need?

[38:15] The good part is the number of geospatial resources that we have today are growing dramatically. It's the kind of revolution that we had, say, the early 2010s on just open data. That kind of open geospatial data is happening today, which means that while we don't have the mechanism for discovering it, if we want to improve the quality of data, then it's becoming easier.

[38:42] Coming to a specific question, how do we know or measure whether it's still relevant or not? Short answer is triangulation. Meaning, supposing I have two sources, then I don't know which is accurate, but if both the sources tend to converge and they tend to have very similar values, then I'll know that the error in either dataset is not likely to be high.

[39:09] Since satellite data is a pretty rich source, what we can do is apply extrapolations like this. Now what we could have done was taken, for example, the overall Kampala population and compared it with the population that's given from our computations on the 100-meter by 100-meter level, as well as the 1,000-meter by 1,000-meter level, and see what the error is. If you have a 5% error, then, well, maybe it's not too inaccurate.

[39:36] It doesn't have to be building population data alone. It could be, let's say, vegetation data. And if you overlay it with vegetation data, you get a third point of triangulation, and if potentially a fourth based on, I don't know, heat emissions as a possibility.

So the short answer is when we have data from, let's say, satellite imagery, which luckily is a lot more accurate, a lot more available, a lot more recent, and use proxies to cross-verify or triangulate any dataset that you have, you at least get a sense of the spread for the accuracy. That's how we measure the relevance these days.

**Lutfi**: [40:22] Okay. Next question: [from Ali Septiandri] "How did you evaluate your estimation? Do you have the ground truth for it?"

**Anand**: [40:31] So... fortunately, the World Mosquito Program team has a fairly rich set of alternate data sources, both from having feet on the street, as well as from purchasing it from census organizations, organizations that track satellite data, and so on.

[40:53] So as far as they were concerned, the reason why this problem even existed was because there wasn't something that was accurate enough based on a methodology that they felt was accurate.

The methodology that they've proposed specifically is:
1. Take the most accurate population data source at the most granular level that's available, which is the GPW.
2. Knock off all the vegetation data.
3. Third, use building footprints as a proxy, not using the simple formula that I shared, but using slightly more evolved formula to identify what the actual levels are.
4. Verify against the ground truth in the sense doing small censuses, counting the number of people in buildings where there is an actual release, mapping that against local census data where that data's available.

[41:45] Having gone through a few iterations, that's where they came up with this model, and that's how we know that it's 70% more accurate.

But the reality is that the effort involved in evaluating this estimation is enormous. So it's not something that one does very regularly. It's something that you do maybe once a year at best, probably once in a few years to see if a completely new or a better model comes in.

[42:10] Fortunately for us, better models are also coming in not just because we are computing it, but a whole lot of people are working on this problem. So I suspect that in any case, models like these would become outdated pretty soon in that raw data of a better format will become more available, which will eliminate the need for evaluating simple estimations like this.

**Lutfi**: [42:37] Okay. So another question, "How often does population map data need to be updated, before it is invalid to use? What factors could change it?"

**Anand**: [42:45] A reasonably good frequency that most governments use is five years, and that's because every five years the demographics changes enough for the population data to be re-evaluated, which is why there's a census every five, sometimes 10, years, sometimes more frequently.

[43:08] What changes it? Migration. People move from one location to another. It adds up, and over time, regions that are underpopulated become highly populated, become developed, new constructions emerge. I mean, it's not uncommon that you'd see an area that used to be a lake be drained, become a swamp, and then building construction starts, and it's reclaimed, and all of a sudden there's a huge mosquito population in that area because the people have moved in. This can happen over a timespan of a year, maybe two years, where it's a large apartment complex construction.

[43:45] This adds up, and typically five years is when you say, "Our data really isn't good enough for it to be used as is."

**Lutfi**: [43:56] Okay, last question I guess. "In Indonesia our government's geodata is still pretty scarce and scattered all over the place. How can we start with this kind of analysis?"

**Anand**: [44:07] There are three things I would suggest. The first is that this is not really an individual problem, it's a community problem and is best addressed as a community. So there, I'm sure, are already groups that are active in working with the government or nudging the government to release more geospatial data. Join such a group, promote such a group. And I'm not saying start such a group because, I mean, if there is an initiative, it's best to strengthen that rather than create another one and fragment it.

[44:44] The way I've seen these kinds of initiatives help is, firstly, awareness. People increasingly talk about geospatial data. Second is demand. If there's a large group of people that's constantly asking for maps and trying to figure out where exactly this could be found, then the government knows that there is a demand, and the more progressive people in the government can use this as a case to say, "Here's a large audience, here are some of the things that they can do, so why not release it?"

[45:12] So first, join a group that provides this kind of discussion, and second, constantly talk about the need for and share whatever geospatial data you have between yourselves.

The third is create new geospatial data where possible. So for example, if you happen to, let's say, take postal codes and create a postal code boundary using, let's say, Voronoi tessellation, then you've created new data that didn't exist otherwise. Or you take satellite imagery data and create building footprint data. You've created new data that doesn't exist otherwise. Share it in this group. So that way the group becomes a hub for such discussions.

[45:50] In India, I've seen a group called DataMeet that does this, which has become a driving force for opening geospatial data, and there's been a considerable amount of traction, including members of the government joining this group for participation.

**Lutfi**: [46:07] All right. That was a great session. Unfortunately, we're running out of time. It was packed with great insight, not only for Uganda, India, but also relevant for Indonesia. Thank you so much for Mr. Anand Subramanian and also for all you who participated in this session. Allow me to close this session and see you soon in the next session. Let's take a short break. Bye-bye.

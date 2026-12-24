# Prompts

## Try out an image story, 25 Dec 2026

<!--
cd ~/Downloads/image-story
claude --model opus --effort medium
-->

This article had a nice approach: https://maggieappleton.com/planning-agents - it takes a talk and has slides alongside it. Except, I was thinking, most "slides" are conceptual images that explain a concept vividly. Like showing a keyhole view to indicate that humans and machines are seeing each other through narrow interfaces. It's like you could take the talk and add images to explain it vividly. I'd like to try that with some of my talks on ~/code/talks/ or even just transcripts at ~/Dropbox/notes/transcripts/.

Could you give that a shot? Pick one. Use the same spoken words (improved for readability and clarity - fixing errors, repetitions, corrections, etc.) and narrative, but introduce imagery (stock images, generated HTML or illustrations, animations or videos, whatever) that makes the narrative far more vivid. I'd like to see how that turns out.

I'm not fussed about following the design in https://maggieappleton.com/planning-agents - in fact, that feels a bit plain. The only thing I want to take from that is the idea that the image makes the narrative vivid. The way in which some of my recent ~/code/talks/ have been crafted are better and richer, IMHO.

Keep this page portable. I will be moving it somewhere else, perhaps under ~/code/talks/.../

---

I renamed your prompts.md to README.md and lightly edited it.
How much did the image generation cost? Mention it at the bottom of the article.
Compress the images even further. Somewhere between q=20 to q=50 with speed=0. I'd like them to be 25-40% of the current size.
Re-use the .opus file from the original talk - it's on the GitHub release.
Move all files (including prompts.md) into ~/code/talks/2026-09-03-convergence-jio-institute-v2/ and update ~/code/talks/{README.md,config.json,index.html}.

---

Update README.md with:

- How you went about picking the story and design
- How you generated the images (model, API, code snippet, prompts, reference images, etc)
- What to keep in mind when creating more talk stories in such a style, and what variations to consider

<!-- claude --resume 93d6de65-bec7-434e-84c2-5c0a53313a29 -->

# His words: Branch 2 work section, pictures bigger than their frames

Copied word for word from the chat "Portfolio: Branch 2 work section image expansion", his message of
5 Dec 2026, 18:25 UTC. It is the only message he typed in that chat before this file was written.

> So recently on my portfolio we like did a couple branches and we're like sporting a couple playout variations and stuff and I just had my other account add some information some code related to how that should be animated the thing that's missing there though is obviously the images are like bigger than the frame and mine might not necessarily be that so you may have to go in Figma and like use the AI to like expand the images a little bit just make sure they maintain their high like their quality level so however you want to best do that whether you want to like you know bring them in there because I know you like upskill sometimes or whatever anyway and you did that on Figma before so I'm trying to figure out the best way to have you set it up so it could do that you will that methodology work for you? /unlazy  I'd only want this for the version without the strokes I can't remember if that's branch one or two for the work section, I mean, specifically not the other sections Like, that's the section that this is supposed to be, you know, we're supposed to be doing this with /unlazy

## Where the animation code is

The code his other account added is in ritacompany/swipe on main, `code/parallax-images.md` (commit
adafd78, saved 5 Dec 2026 at 18:23 UTC): the details.so Vault "Parallax Images" effect, where each
picture slides down inside a fixed frame as the page scrolls. It needs GSAP with ScrollTrigger. It is
not in the portfolio repo or in Figma comments, which is why this chat did not find it.

# Last Mile | How Seven AI Tools and Assistants Shaves 20 Minutes Off My Commute

## Introduction

Since moving to New York City, I've been lucky with my apartments - most have been within sniffing distance (for better and worse) of a subway station. But not everyone can afford the luxury of feeling subway cars rattle below or above your city shoebox. According to the Regional Plan Association, less than two-thirds of New Yorkers live within walking distance -- a one-third mile or more distance -- from a subway station.[^1] I have taken many trips where 25 of the 30 minutes of the trip were spent walking to and from a subway station. Yes, there are buses that connect to subway stations and transit hubs, but traffic congestion continues to make the city's bus infrastructure unreliable. On an MTA bus, more than 30% of customers have trips that run more than five minutes more than planned.[^2] In my experience, especially during rush hour, I can walk faster than a bus. 

Luckily, I have a Citi Bike membership. New York has North America's largest bike lane network (1,550 lane miles!) and a robust bike share system in Citi Bike. There were 44.3 million Citi Bike trips in 2024[^3] alone -- New York is a biker's city. I've found that riding a Citi Bike across the Williamsburg Bridge from my apartment in Williamsburg to my school in Greenwich Village is just as fast as:
- Walking 15 minutes to the Bedford Avenue Station
- Riding 5 minutes on the L train to Union Square
- Walking 15 minutes down Broadway to school

Now, I bike 5 minutes to the subway station and bike 5 minutes from Union Square to school - I save 20 minutes one-way! Google Maps and other navigation apps don't allow for mixed mode navigation - and especially not with bike sharing systems. If I wanted to find other bike-share-enabled (BSE) transit routes, I would have to do the work myself to see which bike stations are near the subway stations and end destination. 

That's why I wanted to create a web app that helps bridges the last mile between the subway system and my destination -- that's why I built Last Mile. 

## "Please Fix This Error"

However, I have no coding experience. I'm a recovering management consultant that has only considered if-then-else loops in Excel. But, after watching Andrej Karpathy's "How I Use LLMs" video,[^4] I was inspired to try vibe coding my first app. In full honestly -- I have some coding experience, but not in the traditional sense. I recently took a data science class (in an MBA program, so take it with a grain/mountain of salt) that embraced using natural language to code Python queries. It was up to us to be smart about data cleaning, model selection, and model assessment; but we were liberated from syntax and allowed our thoughts to dictate how we would model and code. 

I started researching on Perplexity, ChatGPT's Deep Research, and Gemini's Deep Research on how to frame the web app I wanted to make. I asked all three tools to generate PRDs, roadmaps, and README.md's; I asked all three to consider the app's scaffolding; I asked all three to answer my development RFP. It was clear that I needed API plug-ins and that I need to be cognizant of API call costs, error management, state management -- totally ignoring the details, I wanted to play around with the design and feel of the app. Foolishly, I pivoted to my frontend experts. 

I have five or six abandoned Github repositories that tools like Bolt, Replit, and Lovable vainly tried to make and repair for me. I was extremely unclear and unfair in my prompts and expectations. Perhaps I was too much of a techno-optimist and AGI Koolaid-drinker, asking these tools to interpret my vague wants into real UI; I expected pure fidelity between my prompts (e.g., "fix the API error") and the inevitable rabbit-holing that led to the abandonment of repo after repo. 

But, as a former U.S. president once said, "Fool me -- you can't get fooled again."[^5] After being fooled by my own hubris, there were some takeaways after cajoling my court of AI tools that allowed me to make some progress. 

## The Taming of the Lint

### First Takeaway: Slow is fast; fast is slow

I didn't take the time to think through the details of how the app should conduct route planning. It's easy to say that this app will replace long stints of walking with a Citi Bike trip, but without clarity, current generative AI models will stochastically fill in the gaps in your thinking. It felt like I was talking past my colleagues ChatGPT, Claude, and Copilot -- it was because I didn't know (to borrow a consulting cliche) what constituted success. Admittedly, I was offloading the cognitive load of considering my own user journey. With the ability to generate a new button, a new screen, and a new hover animation in just one prompt, I was enamored with the illusory feeling of accomplishment. If I didn't know what I wanted the app to do, how could Claude or Gemini or Cursor know what I wanted?

### Second Takeaway: Get a second opinion

I am certainly not licensed to prognosticate on the value chain of AI, but I am comfortable admitting that different frontier models have yielded different results for me. What this means for investors is one thing; what this means for builders is that the model layer of the AI stack needs to continue to be differentiated. I hope that Claude continues to reason differently than ChatGPT, than Gemini, than Cursor running Haiku 4.5. I was copy and pasting the same prompt across all seven tools, even if the underlying model was the same, to triangulate best practices. Before asking Cursor to make any edits, I asked it to plan out its steps, so that I could consult the other AI tools if they agreed; this also gave me the chance to learn about the various components and functions that were at work in the app. I did not want to be sidelined by these AI tools, and playing them against each other allowed me to learn about the inner workings of this app. From handling APIs calls, to managing state across multiple routing calculations, to error messaging and building in logs, I am slowly starting to form my own opinions about the programming itself. 

## Conclusion

These tools certainly help first-rate developers become extremely productive, but I was surprised that these tools can take novices like me to a place where I can proudly show an MVP to the world. I won't be interviewing for developer positions anytime soon, but I see a near future where organizations -- whether startups, mature companies, or global enterprises -- will be looking for talent that is not afraid to learn something new and take swings at novel workflows with the help of generative AI. 

## References

[^1]: http://fourthplan.org/action/new-subways#:~:text=More%20than%20a%20third%20of%20all%20New%20Yorkers%20don%E2%80%99t%20live%20within%20walking%20distance%20of%20a%20subway%20or%20train%20station.%C2%A0

[^2]: https://www.mta.info/document/176416 

[^3]: https://www.nyc.gov/html/dot/downloads/pdf/bike-share-usage-data-report-q2-2025.pdf 

[^4]: https://youtu.be/EWvNQjAaOHw?si=wyBDChTu-N0K8mEX&t=4501 

[^5]: https://georgewbush-whitehouse.archives.gov/news/releases/2002/09/20020917-7.html#:~:text=There%27s%20an%20old%20saying%20in%20Tennessee%20%2D%2D%20I%20know%20it%27s%20in%20Texas%2C%20probably%20in%20Tennessee%20%2D%2D%20that%20says%2C%20fool%20me%20once%2C%20shame%20on%20%2D%2D%20shame%20on%20you.%20Fool%20me%20%2D%2D%20you%20can%27t%20get%20fooled%20again 
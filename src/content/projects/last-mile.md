# last mile | How Seven AI Tools and Assistants Shaves 15 Minutes Off My Commute

## Introduction

Since moving to New York City, I've been lucky with my apartments - most have been within sniffing distance (for better and worse) of a subway station. But not everyone can afford the luxury of feeling subway cars rattle below or above your city shoebox. According to the Regional Plan Association, less than two-thirds of New Yorkers live within walking distance -- a one-third mile or more distance -- from a subway station.<sup>1</sup> I have taken many trips where 25 of the 30 minutes of the trip were spent walking to and from a subway station. Yes, there are buses that connect to subway stations and transit hubs, but traffic congestion continues to make the city's bus infrastructure unreliable. On an MTA bus, more than 30% of customers have trips that run more than five minutes more than planned.<sup>2</sup> In my experience, especially during rush hour, I can walk faster than a bus. 

Luckily, I have a Citi Bike membership. New York has North America's largest bike lane network (1,550 lane miles!) and a robust bike share system in Citi Bike. There were 44.3 million Citi Bike trips in 2024<sup>3</sup> alone -- New York is a biker's city. I've found that riding a Citi Bike across the Williamsburg Bridge from my apartment in Williamsburg to my school in Greenwich Village is just as fast as:
- Walking 10 minutes to the Bedford Avenue Station
- Riding 5 minutes on the L train to Union Square
- Walking 10 minutes down Broadway to school



The problem: NYC transit often involves long walks between stations

The insight: Citi Bikes could save time, but calculating this manually is impractical

Your solution: A real-time app that shows exactly when biking beats walking

## The Technical Stack
Frontend: ReactJS and JavaScript

APIs: Google Maps (Directions, Distance Matrix, Geolocation) and Citi Bike Station Feed

Development approach: Multi-AI assistant workflow

## Building with AI Coding Assistants
Why you chose multiple tools instead of one

How each assistant excelled at different tasks (Lovable for UI, Bolt for rapid prototyping, Copilot for code completion, Perplexity for research)

The workflow: switching between tools strategically

Challenges of context-switching between different AI assistants

## Key Technical Challenges
Integrating real-time bike availability data

Calculating accurate time comparisons (walking vs. biking + docking)

Handling API rate limits and data freshness

Managing state across multiple routing calculations

Mobile responsiveness for on-the-go use

## Key Learnings
API integration patterns for location-based services

When AI assistants accelerate development vs. when they slow you down

The importance of clear prompting across different tools

Real-time data considerations and user experience trade-offs

The 80/20 rule: getting to MVP fast, then refining

## What Worked Well
Rapid prototyping with AI assistants

Leveraging existing APIs rather than building from scratch

Iterative testing with real NYC routes

## What You'd Do Differently
Earlier focus on error handling for API failures

Better planning for edge cases (no bikes available, station full)

Performance optimization from the start

## Conclusion
The future of building with AI assistants

Potential features to add

Encouragement for others to build practical, location-specific tools

## Call to Action
Try the app / GitHub link

Invite feedback and contributions

Connect with readers interested in transit tech

## References

[1] http://fourthplan.org/action/new-subways#:~:text=More%20than%20a%20third%20of%20all%20New%20Yorkers%20don%E2%80%99t%20live%20within%20walking%20distance%20of%20a%20subway%20or%20train%20station.%C2%A0

[2] https://www.mta.info/document/176416 

[3] https://www.nyc.gov/html/dot/downloads/pdf/bike-share-usage-data-report-q2-2025.pdf 
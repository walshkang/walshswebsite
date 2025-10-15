# last mile — case study

## Motivation
New Yorkers often lose time walking between subway stations and destinations. I wanted to test whether Citi Bike could efficiently replace those walking segments.

## Approach
- Pulled GBFS feeds for station status and availability
- Combined with Google Maps Directions API for transit legs
- Built an algorithm to swap walking legs with bike segments when time savings are clear

## Notes on UX
- Optimized for quick “at-a-glance” route comparison
- Showed docking availability at destination stations to avoid surprises

## Results
- In sample routes, bike-assisted options consistently saved minutes over walking

## What I'd improve next
- Live incident data for subway delays
- User preferences (e.g., max biking distance, weather awareness)

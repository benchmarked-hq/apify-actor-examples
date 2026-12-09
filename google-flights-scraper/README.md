# Google Flights Scraper & Fare Tracker (Date Ranges)

<p><a href="https://apify.com/benchmarked/google-flights-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-flights-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-flights-scraper-light.png" alt="Google Flights Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Get every itinerary Google Flights shows for a route and date: price, airlines, flight numbers, times, stops, layovers, aircraft, CO2 and a booking link, for $0.50 per 1,000 flights. That is half the $1.00 of the most used comparable scraper, with no start fee. Flights without a price, failed pages and wrong inputs are free.

**Run it on Apify: [benchmarked/google-flights-scraper](https://apify.com/benchmarked/google-flights-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{
  "origin": "AMS",
  "destination": "BCN",
  "departureDate": "2027-02-04",
  "dateRangeEnd": "2027-02-10",
  "dateRangeMode": "allFlights",
  "stops": "nonstop",
  "currency": "EUR"
}
```

Get your API token from Apify Console > Settings > API & Integrations, then:

```bash
export APIFY_TOKEN=<YOUR_API_TOKEN>
./run.sh                                   # curl
pip install apify-client && python run.py  # Python
npm install apify-client && node run.mjs   # JavaScript
```

Files: [`run.sh`](run.sh) · [`run.py`](run.py) · [`run.mjs`](run.mjs) · [`n8n-workflow.json`](n8n-workflow.json)

### In n8n, Make or Zapier

- **n8n:** Workflows > Import from file > [`n8n-workflow.json`](n8n-workflow.json). Open the "Run on Apify" node, create a "Header Auth" credential with name `Authorization` and value `Bearer <YOUR_API_TOKEN>`, then run it. Each result row comes out as one n8n item; change the input in the node's JSON body.
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~google-flights-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "flight",
  "rank": 1,
  "bestFlight": true,
  "price": 310,
  "airlines": [
    "Virgin Atlantic"
  ],
  "flightNumbers": [
    "VS26"
  ],
  "departure": "2027-01-20T08:00",
  "arrival": "2027-01-20T20:10",
  "from": "JFK",
  "to": "LHR",
  "arrivalDayOffset": 0,
  "durationMinutes": 430,
  "stops": 0,
  "layovers": [],
  "co2Grams": 444000,
  "co2TypicalGrams": 474000,
  "co2DiffPercent": -6,
  "selfTransfer": null,
  "legs": [
    {
      "from": "JFK",
      "fromName": "John F. Kennedy International Airport",
      "to": "LHR",
      "toName": "Heathrow Airport",
      "departure": "2027-01-20T08:00",
      "arrival": "2027-01-20T20:10",
      "durationMinutes": 430,
      "airlineCode": "VS",
      "flightNumber": "VS26",
      "airline": "Virgin Atlantic",
      "operatedBy": null,
      "aircraft": "Airbus A330-900neo",
      "legroom": "31 in"
    }
  ],
  "firstAirline": "Virgin Atlantic",
  "lastAirline": "Virgin Atlantic",
  "stopAirports": "",
  "layoverMinutesTotal": 0,
  "overnightLayover": false,
  "airportChange": false,
  "co2Kg": 444,
  "co2TypicalKg": 474,
  "carryOnIncluded": true,
  "priceCurrency": "USD",
  "aircraft": "Airbus A330-900neo",
  "segments": [
    {
      "from": "JFK",
      "fromName": "John F. Kennedy International Airport",
      "to": "LHR",
      "toName": "Heathrow Airport",
      "departure": "2027-01-20T08:00",
      "arrival": "2027-01-20T20:10",
      "durationMinutes": 430,
      "airlineCode": "VS",
      "flightNumber": "VS26",
      "airline": "Virgin Atlantic",
      "operatedBy": null,
      "aircraft": "Airbus A330-900neo",
      "legroom": "31 in",
      "legroomInches": 31,
      "wifi": "paid",
      "power": "plug_and_usb",
      "co2Grams": 443883
    }
  ],
  "priceType": "one_way",
  "currency": "USD",
  "priceLevel": "typical",
  "typicalPriceLow": 205,
  "typicalPriceHigh": 315,
  "bookingUrl": "https://www.google.com/travel/flights/booking?tfs=CBwQAho-EgoyMDI3LTAxLTIwIh4KA0pGSxIKMjAyNy0wMS0yMBoDTEhSKgJWUzICMjZqBwgBEgNKRktyBwgBEgNMSFJAAUgBcAGCAQsI____________AZgBAg&hl=en&curr=USD",
  "googleFlightsUrl": "https://www.google.com/travel/flights/search?tfs=CBwQAhoeEgoyMDI3LTAxLTIwagcIARIDSkZLcgcIARIDTEhSQAFIAXABmAEC&hl=en&gl=US&curr=USD",
  "departureDate": "2027-01-20",
  "returnDate": null,
  "search": {
    "origin": "JFK",
    "destination": "LHR",
    "departureDate": "2027-01-20",
    "returnDate": null,
    "tripType": "one_way",
    "cabinClass": "economy",
    "adults": 1,
    "children": 0,
    "infantsOnLap": 0,
    "infantsInSeat": 0,
    "stopsFilter": "any"
  },
  "searchIndex": 0,
  "scrapedAt": "2026-12-09T08:12:17.567789Z"
}
```

## Measured

| Tested | Inputs | Success | Time | Cost to you |
|---|---|---|---|---|
| 3 Dec 2026, Apify datacenter proxy, 256 MB | 100 mixed inputs: 84 route searches (one-way, round trip, 4 cabins, nonstop, families, 5 currencies), 5 date grids, 11 wrong inputs | 115 of 115 pages loaded (4 after a retry). 77 of 84 searches returned flights; the other 7 have none on Google either (e.g. premium economy on short routes). 25 of 25 date prices. Wrong inputs stopped with a message, free | 95 s (1,173 rows) | $0.50 per 1,000 flights |
| 4 Dec 2026, same setup | 19 searches: round trips, an 8-day nonstop date range, EUR, 5 filters | 19 of 19 answered, 346 priced flights + 8 date prices; every filter 100% matching | 24 s | $0.50 per 1,000 flights |

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.50 | none | new (test: 4 of 4 runs) |
| Most used alternative | $1.00 | none | 99.2% |
| 2nd most used alternative | $0.06 | $0.00005 | 89.1% |
| 3rd most used alternative | n/a (charges per page) | $0.00001 | 94.5% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Flight | $0.50 | One itinerary with a price |
| Date price | $0.50 | One day in the cheapest-date grid with a price |

Bronze, Silver and Gold plans pay less: on Gold both events are $0.35 per 1,000.

Free: flights Google lists without a price, flights your filters remove, searches with no flights, pages that failed to load, wrong inputs. Filters (cabin, stops, passengers, currency, airlines, price, duration, hours) do not change the price.

Price tracking adds no events and no extra cost: every flight checked is charged as a normal flight, returned or hidden as unchanged.

Example: 1,000 flights = $0.50.

## What it can't do

- About 8 to 30 itineraries per search (median 13; some routes 70): what Google's results page holds. The "View more flights" list is a request Google signs in the browser. Extra pages with stricter stop limits gave 0 new itineraries on 5 routes, so we did not add them.
- Round trips: each row is an outbound flight with Google's round-trip total. Return flights are not listed one by one.
- No multi-city trips.
- Parties with children or infants get fewer priced flights from Google. Premium economy on short routes often has flights with no price (free).
- Checked bags: Google's results list says nothing reliable about them, so there is no field. Carry-on is there.
- City names: only about 60 big cities are known by name. Anything else needs the IATA code.
- Prices are those of the US, English Google Flights site.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-flights-scraper](https://apify.com/benchmarked/google-flights-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)

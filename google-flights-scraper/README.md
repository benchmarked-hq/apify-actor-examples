# Google Flights Scraper & Fare Tracker (Date Ranges)

<p><a href="https://apify.com/benchmarked/google-flights-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-flights-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-flights-scraper-light.png" alt="Google Flights Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Every itinerary Google Flights shows for a route and date, with price, airlines, flight numbers, times, stops, layovers, aircraft, CO2 and a booking link, for travel agencies, deal sites and fare watchers: $0.50 per 1,000 flights, against $1.00 for the most used alternative, with no start fee. Flights without a price and error rows are free when the run also returns data; a run that finds nothing at all because of the input returns one summary row charged as one flight.

[![Google Flights Scraper & Fare Tracker (Date Ranges): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-flights.png?signature=1gBqWkawjDNtowN6B5N6W&v=3)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/google-flights-scraper](https://apify.com/benchmarked/google-flights-scraper)**

## Quick start

Input ([`input.json`](input.json)):

```json
{}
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
  "origin": "JFK",
  "destination": "LHR",
  "tripType": "one_way",
  "cabinClass": "economy",
  "rank": 1,
  "bestFlight": true,
  "price": 315,
  "airlines": [
    "American"
  ],
  "flightNumbers": [
    "AA100"
  ],
  "departure": "2027-01-14T18:25",
  "arrival": "2027-01-15T06:20",
  "from": "JFK",
  "to": "LHR",
  "arrivalDayOffset": 1,
  "durationMinutes": 415,
  "stops": 0,
  "layovers": [],
  "co2Grams": 486000,
  "co2TypicalGrams": 475000,
  "co2DiffPercent": 2,
  "selfTransfer": null,
  "legs": [
    {
      "from": "JFK",
      "fromName": "John F. Kennedy International Airport",
      "to": "LHR",
      "toName": "Heathrow Airport",
      "departure": "2027-01-14T18:25",
      "arrival": "2027-01-15T06:20",
      "durationMinutes": 415,
      "airlineCode": "AA",
      "flightNumber": "AA100",
      "airline": "American",
      "operatedBy": null,
      "aircraft": "Boeing 777",
      "legroom": "31 in"
    }
  ],
  "firstAirline": "American",
  "lastAirline": "American",
  "stopAirports": "",
  "layoverMinutesTotal": 0,
  "overnightLayover": false,
  "airportChange": false,
  "co2Kg": 486,
  "co2TypicalKg": 475,
  "carryOnIncluded": true,
  "priceCurrency": "USD",
  "aircraft": "Boeing 777",
  "segments": [
    {
      "from": "JFK",
      "fromName": "John F. Kennedy International Airport",
      "to": "LHR",
      "toName": "Heathrow Airport",
      "departure": "2027-01-14T18:25",
      "arrival": "2027-01-15T06:20",
      "durationMinutes": 415,
      "airlineCode": "AA",
      "flightNumber": "AA100",
      "airline": "American",
      "operatedBy": null,
      "aircraft": "Boeing 777",
      "legroom": "31 in",
      "legroomInches": 31,
      "wifi": "paid",
      "power": "plug_and_usb",
      "co2Grams": 486163
    }
  ],
  "priceType": "one_way",
  "currency": "USD",
  "priceLevel": "typical",
  "typicalPriceLow": 205,
  "typicalPriceHigh": 315,
  "bookingUrl": "https://www.google.com/travel/flights/booking?tfs=CBwQAho_EgoyMDI3LTAxLTE0Ih8KA0pGSxIKMjAyNy0wMS0xNBoDTEhSKgJBQTIDMTAwagcIARIDSkZLcgcIARIDTEhSQAFIAXABggELCP___________wGYAQI&hl=en&curr=USD",
  "googleFlightsUrl": "https://www.google.com/travel/flights/search?tfs=CBwQAhoeEgoyMDI3LTAxLTE0agcIARIDSkZLcgcIARIDTEhSQAFIAXABmAEC&hl=en&gl=US&curr=USD",
  "departureDate": "2027-01-14",
  "returnDate": null,
  "search": {
    "origin": "JFK",
    "destination": "LHR",
    "departureDate": "2027-01-14",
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
  "scrapedAt": "2026-12-15T19:16:05.371833Z"
}
```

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

Free: flights Google lists without a price, flights your filters remove, and error rows for searches with no flights, pages that failed to load and wrong inputs when the run also returns data. A run that finds nothing at all because of the input returns one summary row with the reason, charged as one flight ($0.0005). A run blocked on our side (pages that do not load) costs $0. Filters (cabin, stops, passengers, currency, airlines, price, duration, hours) do not change the price.

Price tracking adds no events and no extra cost: every flight checked is charged as a normal flight, returned or hidden as unchanged.

Example: 1,000 flights = $0.50.

## What it can't do

- About 8 to 30 itineraries per search (median 13; some routes 70): what Google's results page holds.- Round trips: each row is an outbound flight with Google's round-trip total. Return flights are not listed one by one.
- No multi-city trips.
- Parties with children or infants get fewer priced flights from Google. Premium economy on short routes often has flights with no price (free).
- Checked bags: Google's results list says nothing reliable about them, so there is no field. Carry-on is there.
- City names: only about 60 big cities are known by name. Anything else needs the IATA code.
- Prices are those of the US, English Google Flights site.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/google-flights-scraper](https://apify.com/benchmarked/google-flights-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)

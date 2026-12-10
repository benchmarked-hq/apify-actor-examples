# Google Flights Scraper & Fare Tracker (Date Ranges)

<p><a href="https://apify.com/benchmarked/google-flights-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-flights-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-google-flights-scraper-light.png" alt="Google Flights Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Every itinerary Google Flights shows for a route and date, with price, airlines, flight numbers, times, stops, layovers, aircraft, CO2 and a booking link, for travel agencies, deal sites and fare watchers: $0.50 per 1,000 flights, against $1.00 for the most used alternative, with no start fee. Flights without a price, failed pages and wrong inputs are free.

[![Google Flights Scraper & Fare Tracker (Date Ranges): graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-google-flights.png?signature=1gBqWkawjDNtowN6B5N6W&v=2)](https://github.com/benchmarked-hq/scrapeoff)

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
  "origin": "LHR,LGW,STN,LTN,LCY,SEN",
  "destination": "AMS",
  "tripType": "one_way",
  "cabinClass": "economy",
  "rank": 1,
  "bestFlight": true,
  "price": 41,
  "airlines": [
    "easyJet"
  ],
  "flightNumbers": [
    "U25707"
  ],
  "departure": "2027-01-09T07:50",
  "arrival": "2027-01-09T09:50",
  "from": "SEN",
  "to": "AMS",
  "arrivalDayOffset": 0,
  "durationMinutes": 60,
  "stops": 0,
  "layovers": [],
  "co2Grams": 56000,
  "co2TypicalGrams": 63000,
  "co2DiffPercent": -11,
  "selfTransfer": null,
  "legs": [
    {
      "from": "SEN",
      "fromName": "London Southend Airport",
      "to": "AMS",
      "toName": "Amsterdam Airport Schiphol",
      "departure": "2027-01-09T07:50",
      "arrival": "2027-01-09T09:50",
      "durationMinutes": 60,
      "airlineCode": "U2",
      "flightNumber": "U25707",
      "airline": "easyJet",
      "operatedBy": null,
      "aircraft": "Airbus A320",
      "legroom": null
    }
  ],
  "firstAirline": "easyJet",
  "lastAirline": "easyJet",
  "stopAirports": "",
  "layoverMinutesTotal": 0,
  "overnightLayover": false,
  "airportChange": false,
  "co2Kg": 56,
  "co2TypicalKg": 63,
  "carryOnIncluded": false,
  "priceCurrency": "USD",
  "aircraft": "Airbus A320",
  "segments": [
    {
      "from": "SEN",
      "fromName": "London Southend Airport",
      "to": "AMS",
      "toName": "Amsterdam Airport Schiphol",
      "departure": "2027-01-09T07:50",
      "arrival": "2027-01-09T09:50",
      "durationMinutes": 60,
      "airlineCode": "U2",
      "flightNumber": "U25707",
      "airline": "easyJet",
      "operatedBy": null,
      "aircraft": "Airbus A320",
      "legroom": null,
      "legroomInches": null,
      "wifi": null,
      "power": null,
      "co2Grams": 56272
    }
  ],
  "priceType": "one_way",
  "currency": "USD",
  "priceLevel": "typical",
  "typicalPriceLow": 25,
  "typicalPriceHigh": 55,
  "bookingUrl": "https://www.google.com/travel/flights/booking?tfs=CBwQAhpAEgoyMDI3LTAxLTA5IiAKA1NFThIKMjAyNy0wMS0wORoDQU1TKgJVMjIENTcwN2oHCAESA1NFTnIHCAESA0FNU0ABSAFwAYIBCwj___________8BmAEC&hl=en&curr=USD",
  "googleFlightsUrl": "https://www.google.com/travel/flights/search?tfs=CBwQAhpLEgoyMDI3LTAxLTA5agcIARIDTEhSagcIARIDTEdXagcIARIDU1ROagcIARIDTFROagcIARIDTENZagcIARIDU0VOcgcIARIDQU1TQAFIAXABmAEC&hl=en&gl=US&curr=USD",
  "departureDate": "2027-01-09",
  "returnDate": null,
  "search": {
    "origin": "LHR,LGW,STN,LTN,LCY,SEN",
    "destination": "AMS",
    "departureDate": "2027-01-09",
    "returnDate": null,
    "tripType": "one_way",
    "cabinClass": "economy",
    "adults": 1,
    "children": 0,
    "infantsOnLap": 0,
    "infantsInSeat": 0,
    "stopsFilter": "any"
  },
  "searchIndex": 4,
  "scrapedAt": "2026-12-10T17:51:27.545570Z"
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

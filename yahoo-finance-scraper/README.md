# Yahoo Finance Scraper: Quotes, History, News

<p><a href="https://apify.com/benchmarked/yahoo-finance-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-yahoo-finance-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-yahoo-finance-scraper-light.png" alt="Yahoo Finance Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Live quotes, daily or intraday price history and company profiles with key statistics from Yahoo Finance, for stocks, ETFs, funds, crypto, currencies, indices and futures, for investors, analysts and spreadsheet builders: $0.40 per 1,000 quotes and $0.15 per 1,000 history rows, against $1.00 per row for the most used alternative, with no start fee.

[![Yahoo Finance Scraper: Quotes, History, News: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-yahoo-finance.png?signature=sCjPAcnKJhaEPvgpBQzr&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/yahoo-finance-scraper](https://apify.com/benchmarked/yahoo-finance-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~yahoo-finance-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "ticker": "AAPL",
  "mode": "quote",
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "type": "EQUITY",
  "price": 329.725,
  "change": -2.9450073,
  "changePercent": -0.88527715,
  "previousClose": 332.67,
  "open": 332.21,
  "dayLow": 328.12,
  "dayHigh": 333.37,
  "volume": 19481917,
  "avgVolume3Month": 42717063,
  "marketCap": 4791623745536,
  "peRatio": 36.71771,
  "forwardPE": 31.185745,
  "eps": 8.98,
  "epsForward": 10.57294,
  "fiftyTwoWeekLow": 243.42,
  "fiftyTwoWeekHigh": 360.83,
  "fiftyTwoWeekRange": "243.42 - 360.83",
  "fiftyTwoWeekChangePercent": 21.14271,
  "dividendRate": 1.08,
  "dividendYieldPercent": 0.32,
  "dividendDate": "2026-11-16",
  "earningsDate": "2026-11-02T21:00:00Z",
  "bid": 326.02,
  "ask": 334.97,
  "fiftyDayAverage": 345.9498,
  "twoHundredDayAverage": 309.3014,
  "priceToBook": 42.749256,
  "bookValue": 7.713,
  "sharesOutstanding": 14532182000,
  "circulatingSupply": null,
  "analystRating": "2.2 - Buy",
  "preMarketPrice": null,
  "postMarketPrice": null,
  "currency": "USD",
  "exchange": "NasdaqGS",
  "exchangeCode": "NMS",
  "marketState": "REGULAR",
  "marketTime": "2026-12-15T19:18:10Z",
  "delayMinutes": 15,
  "url": "https://finance.yahoo.com/quote/AAPL/",
  "longName": "Apple Inc.",
  "shortName": "Apple Inc.",
  "dayRange": "328.12 - 333.37",
  "avgVolume10Day": 36535850,
  "bidSize": 4,
  "askSize": 4,
  "fiftyTwoWeekLowChange": 86.30501,
  "fiftyTwoWeekLowChangePercent": 35.4552,
  "fiftyTwoWeekHighChange": -31.10498,
  "fiftyTwoWeekHighChangePercent": -8.6204,
  "fiftyDayAverageChange": -16.224792,
  "fiftyDayAverageChangePercent": -4.6899,
  "twoHundredDayAverageChange": 20.423615,
  "twoHundredDayAverageChangePercent": 6.6031,
  "epsCurrentYear": 9.41415,
  "peCurrentYear": 35.024403,
  "trailingDividendRate": 1.06,
  "trailingDividendYieldPercent": 0.3186,
  "earningsCallTime": "2026-11-02T22:00:00Z",
  "earningsDateIsEstimate": true,
  "impliedSharesOutstanding": 14532182000,
  "financialCurrency": "USD",
  "preMarketChange": null,
  "preMarketChangePercent": null,
  "preMarketTime": null,
  "postMarketChange": null,
  "postMarketChangePercent": null,
  "postMarketTime": null,
  "exchangeTimezone": "America/New_York",
  "exchangeTimezoneShort": "EST",
  "market": "us_market",
  "quoteSource": "Nasdaq Real Time Price",
  "firstTradeDate": "1980-12-12",
  "netAssets": null,
  "netExpenseRatio": null,
  "ytdReturn": null,
  "trailingThreeMonthReturns": null,
  "maxSupply": null,
  "totalSupply": null,
  "volume24Hr": null,
  "volumeAllCurrencies": null,
  "fromCurrency": null,
  "toCurrency": null,
  "lastMarket": null,
  "logoUrl": null
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.40 quotes, $0.15 history rows | $0 | new (test: 182 of 182 tickers) |
| Most used alternative | $1.00 | $0.001 | 97.2% |
| 2nd most used alternative | $1.00 | $0.00005 | 91.1% |
| 3rd most used alternative | $0.50 | $0.00005 | 99.1% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Free plan | Gold |
|---|---|---|
| Quote (one ticker) | 0.40 $ per 1,000 (0.0004 $ each) | 0.25 $ per 1,000 |
| History row (one date or bar) | 0.15 $ per 1,000 | 0.10 $ per 1,000 |
| Profile + fundamentals (one ticker) | 0.45 $ per 1,000 | 0.30 $ per 1,000 |

Bronze and Silver pay between the two. No start fee. Free: error rows when the run also returns data, runs blocked on our side, duplicate tickers, all options. A run that finds nothing at all because of the input (unknown or delisted tickers, periods with no data) returns one `type: "empty"` summary row, charged as one quote ($0.0004). Example: 5 years of daily prices for 20 stocks = about 25,000 rows = 3.75 $; 1,000 quotes = 0.40 $.

## What it can't do

- Yahoo keeps 1-minute bars for the last 7 days only, other minute bars for 60 days, hourly bars for 730 days.
- `close` is split-adjusted (as on Yahoo); `adjClose` is adjusted for splits and dividends. Intraday rows have no `adjClose`.
- On a market's current day Yahoo can show a daily row with no close yet (seen once, Tokyo).
- Fields depend on the asset: analyst targets and margins exist for stocks only (100% of 148 stocks, 0% elsewhere). Pre-market fields fill only 4:00 to 9:30 New York time.
- News comes from Yahoo's search (publisher, thumbnail, tickers) or, when that is empty, the ticker's RSS feed (summary, no publisher).
- Renamed or delisted tickers (SQ, TWTR in our test) are error rows with suggestions; renames are not followed.
- No options chains or yearly financial statements. Prices carry Yahoo's delay (see `delayMinutes`).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/yahoo-finance-scraper](https://apify.com/benchmarked/yahoo-finance-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)

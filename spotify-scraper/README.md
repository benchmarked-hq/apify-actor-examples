# Spotify Scraper: Play Counts, Monthly Listeners, ISRC

<p><a href="https://apify.com/benchmarked/spotify-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-spotify-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-spotify-scraper-light.png" alt="Spotify Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Spotify playlists, artists, albums, podcasts and search results with play counts, monthly listeners, BPM and key, for music marketers, labels and podcast researchers: $0.80 per 1,000 rows ($1.50 per 1,000 artists), against $4.00 per 1,000 for the most used comparable alternative, with no start fee.

[![Spotify Scraper: Play Counts, Monthly Listeners, ISRC: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-spotify.png?signature=unFeua3DNDfO7tHecmam&v=2)](https://github.com/benchmarked-hq/scrapeoff)

**Run it on Apify: [benchmarked/spotify-scraper](https://apify.com/benchmarked/spotify-scraper)**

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
- **Make:** add an HTTP "Make a request" module: method POST, URL `https://api.apify.com/v2/acts/benchmarked~spotify-scraper/run-sync-get-dataset-items`, header `Authorization: Bearer <YOUR_API_TOKEN>`, body type raw, content type JSON, request content = [`input.json`](input.json), parse response = yes. Or use the official Apify app in Make and pick this actor.
- **Zapier:** the official Apify app, action "Run Actor", then this actor.
Runs through the sync endpoint wait up to 5 minutes; for bigger runs start the run and read the dataset when it finishes.

## Sample output

One row from a real run. More rows: [`sample-output.json`](sample-output.json). Long texts are cut, lists stop at 3 items and names, emails and phone numbers are hidden in the sample only.

```json
{
  "type": "track",
  "source": "search: Bohemian Rhapsody Queen",
  "position": 1,
  "trackName": "Bohemian Rhapsody",
  "artists": "Queen",
  "albumName": "A Night At The Opera",
  "releaseDate": "1975-11-21",
  "duration": "5:54",
  "durationMs": 354321,
  "playcount": 3358971134,
  "popularity": 89,
  "isrc": "GBUM71029604",
  "explicit": false,
  "addedAt": null,
  "addedBy": null,
  "trackNumber": 11,
  "bpm": null,
  "musicalKey": null,
  "camelotKey": null,
  "playable": true,
  "trackId": "2JiDi0qAXsPwhPqA2qaKGt",
  "trackUrl": "https://open.spotify.com/track/2JiDi0qAXsPwhPqA2qaKGt",
  "artistIds": [
    "1dfeR4HaWDbWqFHLkxsg1d"
  ],
  "albumId": "1TkbyIkf6GSrO5e7gWS4AM",
  "albumUrl": "https://open.spotify.com/album/1TkbyIkf6GSrO5e7gWS4AM",
  "coverUrl": "https://i.scdn.co/image/ab67616d0000b273fdab4a163ab9f6db72c952ee",
  "trackUri": "spotify:track:2JiDi0qAXsPwhPqA2qaKGt",
  "shareUrl": "https://open.spotify.com/track/2JiDi0qAXsPwhPqA2qaKGt?si=dBVXCdxYTPe8XDbPB7SPqA",
  "artistList": [
    {
      "name": "Queen",
      "id": "1dfeR4HaWDbWqFHLkxsg1d",
      "url": "https://open.spotify.com/artist/1dfeR4HaWDbWqFHLkxsg1d"
    }
  ],
  "albumType": "ALBUM",
  "albumLabel": "Columbia",
  "albumCopyright": "(P) 1975 Queen Productions Ltd. (ROW)/Hollywood Records, Inc. (USA & Can)",
  "releaseDatePrecision": "DAY",
  "albumTotalTracks": 12,
  "languages": [
    "en"
  ],
  "coverImages": [
    {
      "url": "https://i.scdn.co/image/ab67616d0000b273fdab4a163ab9f6db72c952ee",
      "width": 640,
      "height": 640
    },
    {
      "url": "https://i.scdn.co/image/ab67616d00001e02fdab4a163ab9f6db72c952ee",
      "width": 300,
      "height": 300
    },
    {
      "url": "https://i.scdn.co/image/ab67616d00004851fdab4a163ab9f6db72c952ee",
      "width": 64,
      "height": 64
    }
  ]
}
```

## How it compares

| Actor | Price per 1,000 (Free plan) | Start fee | Runs succeeded (30 days) |
|---|---|---|---|
| This actor | $0.80 | none | new (test: 24 of 24 runs) |
| Most used alternative | $4.00 | none | 99.9% |
| 2nd most used alternative | $3.05 | $0.005 | 99.8% |
| 3rd most used alternative | $1.00 | none | 99.8% |

Source: public Apify Store prices and run statistics, read 3 Dec 2026. Prices on the Free plan; paid plans are cheaper for everyone.

## Pricing

| Event | Price per 1,000 (Free plan) | When |
|---|---|---|
| Result | $0.80 | Each track, episode, or album/playlist/podcast search result saved |
| Artist | $1.50 | Each artist row saved |

Bronze, Silver and Gold plans pay less: on Gold a result is $0.50 per 1,000 and an artist $1.00.

Free: the run start, wrong links, private or missing playlists, artists or podcasts, searches with no results, and every error row. Set a maximum cost per run in Apify and the scraper stops at that amount.

Example: a 50-track playlist plus one artist = 50 x $0.0008 + $0.0015 = $0.0415.

## What it can't do

- **Genres are empty.** Spotify no longer gives them for artists; the field stays for older integrations.
- **No preview link for music tracks.** Spotify removed track previews; podcast episodes still have one.
- **Search: Spotify shows at most 1,000 positions per term, with many repeats** ("jazz": 559 unique tracks). For tracks and albums the scraper then repeats the term per release year to reach Max results; for artists, playlists and podcasts use several terms. `market` no longer changes results.
- **Private playlists, your library and "Made for you" mixes** need a login: not supported.
- **No audio or video downloads, no lyrics.** This is a data scraper: podcast episodes come as metadata rows (name, publisher, description, duration, date) plus the public 30-second preview link when Spotify has one. Full episodes are not downloaded.
- `albumCopyright` is filled for album, track-URL and search rows, not for playlist tracks (the playlist response does not carry it).
- A bigger change of Spotify's web player needs a fix by hand (rotated query codes are read by itself).

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/spotify-scraper](https://apify.com/benchmarked/spotify-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)

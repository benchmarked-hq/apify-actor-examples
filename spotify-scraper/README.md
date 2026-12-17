# Spotify Scraper: Play Counts, Monthly Listeners, ISRC

<p><a href="https://apify.com/benchmarked/spotify-scraper"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-spotify-scraper-dark.png"><img src="https://raw.githubusercontent.com/benchmarked-hq/apify-actor-examples/main/assets/card-spotify-scraper-light.png" alt="Spotify Scraper on Apify: price against the most used alternative" width="920"></picture></a></p>

Spotify playlists, artists, albums, podcasts and search results with play counts, monthly listeners, BPM and key, for music marketers, labels and podcast researchers: $0.80 per 1,000 rows ($1.50 per 1,000 artists), against $4.00 per 1,000 for the most used comparable alternative, with no start fee.

[![Spotify Scraper: Play Counts, Monthly Listeners, ISRC: graded by scrapeoff, every response checked by falseok](https://api.apify.com/v2/key-value-stores/1apDggvxZL6ooYGNu/records/grade-spotify.png?signature=unFeua3DNDfO7tHecmam&v=5)](https://github.com/benchmarked-hq/scrapeoff)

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
  "source": "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
  "position": 1,
  "trackName": "VOGUE (feat. Tame Impala & FKA Twigs)",
  "artists": "Don Toliver, Tame Impala, FKA twigs",
  "albumName": "NITROUS",
  "releaseDate": "2026-12-04",
  "duration": "3:08",
  "durationMs": 187906,
  "playcount": 34806554,
  "popularity": 89,
  "isrc": "USAT22608971",
  "explicit": true,
  "addedAt": "2026-12-04T05:01:26.637Z",
  "addedBy": null,
  "trackNumber": 2,
  "discNumber": 1,
  "bpm": 129,
  "musicalKey": "G# minor",
  "camelotKey": "1A",
  "playable": true,
  "trackId": "0KZi2EIPlUGzm75Mcp9MGo",
  "trackUrl": "https://open.spotify.com/track/0KZi2EIPlUGzm75Mcp9MGo",
  "artistIds": [
    "4Gso3d4CscCijv0lmajZWs",
    "5INjqkS1o8h1imAzPqGZBb",
    "6nB0iY1cjSY1KyhYyuIIKH"
  ],
  "albumId": "7x7rZk8fM299wJZSD7yy3n",
  "albumUrl": "https://open.spotify.com/album/7x7rZk8fM299wJZSD7yy3n",
  "coverUrl": "https://i.scdn.co/image/ab67616d0000b2737daa0908e25a26eb577f6f26",
  "trackUri": "spotify:track:0KZi2EIPlUGzm75Mcp9MGo",
  "shareUrl": null,
  "artistList": [
    {
      "name": "Don Toliver",
      "id": "4Gso3d4CscCijv0lmajZWs",
      "url": "https://open.spotify.com/artist/4Gso3d4CscCijv0lmajZWs"
    },
    {
      "name": "Tame Impala",
      "id": "5INjqkS1o8h1imAzPqGZBb",
      "url": "https://open.spotify.com/artist/5INjqkS1o8h1imAzPqGZBb"
    },
    {
      "name": "FKA twigs",
      "id": "6nB0iY1cjSY1KyhYyuIIKH",
      "url": "https://open.spotify.com/artist/6nB0iY1cjSY1KyhYyuIIKH"
    }
  ],
  "albumType": "ALBUM",
  "albumLabel": "CactusJack/Donnway/ATL",
  "albumCopyright": null,
  "releaseDatePrecision": "DAY",
  "albumTotalTracks": null,
  "languages": [
    "en"
  ],
  "coverImages": [
    {
      "url": "https://i.scdn.co/image/ab67616d0000b2737daa0908e25a26eb577f6f26",
      "width": 640,
      "height": 640
    },
    {
      "url": "https://i.scdn.co/image/ab67616d00001e027daa0908e25a26eb577f6f26",
      "width": 300,
      "height": 300
    },
    {
      "url": "https://i.scdn.co/image/ab67616d000048517daa0908e25a26eb577f6f26",
      "width": 64,
      "height": 64
    }
  ],
  "playlistName": "Today’s Top Hits",
  "playlistId": "37i9dQZF1DXcBWIGoYBM5M",
  "playlistOwner": "Spotify",
  "playlistFollowers": 33411051,
  "playlistTracks": 50,
  "playlistOwnerId": "spotify",
  "playlistDescription": "The hottest 50. Cover: Don Toliver",
  "playlistUrl": "https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M",
  "playlistImageUrl": "https://i.scdn.co/image/ab67706f0000000221a4937872f1dc81e2f37cd1"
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

Free: the run start, error rows when the run also returns data (wrong links, private or missing playlists, artists or podcasts, searches with no results), and runs blocked on our side. A run that finds nothing at all because of the input returns one summary row (`type: "empty"`, with the reason), charged as one result ($0.0008 on the Free plan). Set a maximum cost per run in Apify and the scraper stops at that amount.

Example: a 50-track playlist plus one artist = 50 x $0.0008 + $0.0015 = $0.0415.

## What it can't do

- **Genres are empty.** Spotify no longer gives them for artists; the field stays for older integrations.
- **No preview link for music tracks.** Spotify removed track previews; podcast episodes still have one.
- **Search: Spotify shows at most 1,000 positions per term, with many repeats** ("jazz": 559 unique tracks). For tracks and albums the scraper then repeats the term per release year to reach Max results; for artists, playlists and podcasts use several terms. `market` no longer changes results.
- **Private playlists, your library and "Made for you" mixes** need a login: not supported.
- **No audio or video downloads, no lyrics.** This is a data scraper: podcast episodes come as metadata rows (name, publisher, description, duration, date) plus the public 30-second preview link when Spotify has one. Full episodes are not downloaded.
- `albumCopyright` is filled for album, track-URL and search rows, not for playlist tracks (the playlist response does not carry it).
- A bigger change on Spotify's side may need a fix by hand.

---
Full documentation, all input options and the changelog: [https://apify.com/benchmarked/spotify-scraper](https://apify.com/benchmarked/spotify-scraper) · How we measure: [github.com/benchmarked-hq](https://github.com/benchmarked-hq)

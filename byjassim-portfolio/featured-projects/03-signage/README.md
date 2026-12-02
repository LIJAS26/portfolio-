# MITE Signage Pro
> **Category:** CONNECTED | **Type:** ANDROID TV / TIZEN
> **Showcased on:** [byjassim.in/projects/signage](https://byjassim.in/projects/signage)

## Overview
I built MITE Signage Pro to turn Android TVs and Samsung Tizen screens into digital signage players. Businesses can publish images and videos from Signage Studio, and the player takes care of showing the right content on screen.

## Key Features
- Play image and video playlists in portrait or landscape, with layouts and transitions.
- Download content for local playback and support HLS for streamed video.
- Pair a screen through a QR code in Signage Studio and navigate with a TV remote.
- Use internal or external storage and show progress when new content is syncing.

## Architecture & Implementation Details
### Keeping playback going
A screen should stay useful when the connection drops. I used Hive to keep playlist data locally and cached media on the device for offline playback. Separate player adapters handle Android and Tizen video playback, including HLS streams, without forcing both platforms through the same player.

### Keeping content up to date
I connected push-triggered updates with server-scheduled fetches, plus polling for devices where push delivery is unavailable. Provider manages playback and download state, while storage checks, device registration, and remote configuration support day-to-day operation across screens.

## Technology Stack
- `Flutter`
- `Dart`
- `Flutter-Tizen`
- `Provider / ChangeNotifier`
- `Hive`
- `REST APIs`
- `Firebase`
- `Better Player`
- `HLS`
- `Local Media Caching`

## Project Structure
```text
03-signage/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

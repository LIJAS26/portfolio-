# MentorMeter
> **Category:** MOBILE | **Type:** MENTOR MANAGEMENT
> **Showcased on:** [byjassim.in/projects/mentor](https://byjassim.in/projects/mentor)

## Overview
I built MentorMeter to help mentors keep track of their work without managing separate notes and spreadsheets. It brings session planning, student reviews, scores, and earnings summaries into one place.

## Key Features
- Schedule sessions with meeting links and track upcoming, past, and completed work.
- Record student reviews, topics, dates, and scores, then search or edit them later.
- Complete a session and create its review in one flow.
- See daily and monthly earnings estimates and export review reports as PDFs.

## Architecture & Implementation Details
### Connecting sessions and reviews
I connected the Flutter app to the same REST API as the MentorMeter website, covering accounts, schedules, and reviews. Provider keeps the screens in sync, and the shared HTTP client handles sign-in, token refresh, and expired sessions. Search, sorting, and date filters help mentors find earlier work.

### Making the numbers useful
Mentors can set their own rate per review and see earnings calculated from their completed reviews. I save that rate locally and use it for daily and monthly summaries. PDF exports make it easier to keep or share a record of the reviews, scores, and earnings calculations.

## Technology Stack
- `Flutter`
- `Dart`
- `Provider / ChangeNotifier`
- `HTTP / REST APIs`
- `SharedPreferences`
- `PDF`
- `Material 3`

## Project Structure
```text
04-mentor/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

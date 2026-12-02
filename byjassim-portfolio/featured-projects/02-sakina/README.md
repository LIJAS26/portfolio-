# Sakina
> **Category:** MOBILE | **Type:** PRAYER & QURAN
> **Showcased on:** [byjassim.in/projects/sakina](https://byjassim.in/projects/sakina)

## Overview
I built Sakina as a simple companion for daily prayers. It brings location-based prayer times, Adhan reminders, Qibla direction, and Quran reading together in an interface that feels at home on Android and iOS.

## Key Features
- See today’s prayer times and a live countdown to the next prayer.
- Find Qibla direction using your location and the device compass.
- Browse surahs and read the Quran within the app.
- Control Adhan sound, vibration, and individual prayer reminders.

## Architecture & Implementation Details
### Making it useful every day
I calculate prayer times on the device from the user’s coordinates, using the Karachi method and Shafi settings. I connected local notifications and Android alarms for reminders, and combined location data with compass readings for Qibla direction. Sound and vibration preferences are saved between visits.

### Building the experience
I used Flutter with Provider and ChangeNotifier for the prayer and compass screens. Material 3 colours adapt to the device theme, while platform-aware navigation and controls give iOS its own feel. I kept prayer calculations, location, notifications, and preferences in separate services so each part is easier to maintain.

## Technology Stack
- `Flutter`
- `Dart`
- `Provider / ChangeNotifier`
- `Material 3`
- `Geolocator`
- `Flutter Compass`
- `Local Notifications`
- `Android Alarm Manager`
- `SharedPreferences`

## Project Structure
```text
02-sakina/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

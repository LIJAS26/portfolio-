# MITE Tickets2Me
> **Category:** MOBILE | **Type:** EVENT & MOVIE BOOKING
> **Showcased on:** [byjassim.in/projects/tickets](https://byjassim.in/projects/tickets)

## Overview
I worked on Tickets2Me to bring event and movie booking into one app. From finding a show to presenting a QR ticket at the entrance, I connected the steps into a complete booking experience for Android and iOS.

## Key Features
- Browse events, venues, and movie showtimes, filter results, and save favourites.
- Book general admission or choose seats, apply offers, and add food and beverages.
- Keep QR tickets, PDF receipts, booking history, and payment updates in one place.
- Resume saved bookings and check payment status after an interrupted checkout.

## Architecture & Implementation Details
### Getting checkout right
I integrated HDFC SmartGateway through HyperSDK for event bookings, PhonePe for event and movie payments, and N-Genius hosted checkout. I also worked on native N-Genius checkout through Kotlin and Swift bridges, with backend verification and recovery for interrupted payments. Handling cancellations and pending payments was as much a part of the work as a successful checkout.

### Under the hood
I used Provider and ChangeNotifier to manage booking and app state, Dio for REST APIs, and Hive for saved booking data. Firebase handles feature configuration, notifications, and crash reporting. The app also supports Google, Apple, and biometric sign-in, with automated tests and Bitbucket/Fastlane workflows supporting delivery.

## Technology Stack
- `Flutter`
- `Dart`
- `Provider / ChangeNotifier`
- `Dio`
- `Firebase`
- `Hive`
- `HyperSDK`
- `PhonePe`
- `N-Genius`
- `Kotlin / Swift`
- `Bitbucket / Fastlane`

## Project Structure
```text
01-tickets/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

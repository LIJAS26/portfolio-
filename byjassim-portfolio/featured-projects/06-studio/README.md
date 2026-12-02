# MITE Signage Studio
> **Category:** CONNECTED | **Type:** SIGNAGE MANAGEMENT
> **Showcased on:** [byjassim.in/projects/studio](https://byjassim.in/projects/studio)

## Overview
I built MITE Signage Studio as the mobile control centre for Signage Pro. It lets business owners connect screens, manage their media, and schedule what plays across their locations, without working directly on each TV.

## Key Features
- Register screens by QR code and organize devices into groups and locations.
- Upload images and videos, manage media, and create playback schedules.
- Build screen layouts with multiple content zones and choose transitions.
- Compare subscription plans, purchase add-ons, and view billing and order history.

## Architecture & Implementation Details
### Managing plans and payments
I integrated Stripe’s native PaymentSheet for subscription and add-on purchases. The app gets checkout details from the backend, opens Stripe, and verifies the payment before refreshing the plan. I also handled cancelled payments, pending activation, and verification retries, alongside billing details and checks for plan downgrades.

### Connecting the screens
I used Flutter with Provider and ChangeNotifier to manage devices, uploads, schedules, and subscriptions. REST APIs connect the app to the signage platform, and QR pairing links it to the player. Separate feature modules keep content management and billing manageable as the app grows.

## Technology Stack
- `Flutter`
- `Dart`
- `Provider / ChangeNotifier`
- `Dio / REST APIs`
- `Stripe PaymentSheet`
- `Firebase`
- `QR Scanning`
- `Flutter Secure Storage`
- `Image / Video Uploads`

## Project Structure
```text
06-studio/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

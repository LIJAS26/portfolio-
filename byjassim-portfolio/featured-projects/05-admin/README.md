# Tickets2Me Admin Hub
> **Category:** MOBILE | **Type:** EVENT OPERATIONS
> **Showcased on:** [byjassim.in/projects/admin](https://byjassim.in/projects/admin)

## Overview
I worked on Admin Hub to give Tickets2Me organizers a practical way to run their events from a phone or tablet. It brings bookings, collections, entry checks, and setup requests into one workspace.

## Key Features
- View event bookings, revenue charts, and collections by schedule.
- Search ticket, seat, and movie orders and filter them by payment status.
- Scan QR tickets and add-ons, with manual entry checks when staff need them.
- Export PDF and Excel reports and track event, venue, offer, and support requests.

## Architecture & Implementation Details
### Tools for the event team
I connected organizer dashboards to booking and collection APIs, then added report exports that can be printed, opened, or shared. QR validation and manual ticket consumption help staff handle entry, while food and beverage tools support add-on checks. Request tracking keeps setup and support work alongside the event data.

### How I put it together
I used Flutter, Provider, and ChangeNotifier, with separate modules for orders, reports, scanning, and requests. Dio handles API calls, while password, OTP, trusted-device, and biometric flows handle sign-in. Unit and widget tests, Bitbucket Pipelines, and Fastlane support testing and delivery.

## Technology Stack
- `Flutter`
- `Dart`
- `Provider / ChangeNotifier`
- `Dio`
- `Firebase Remote Config`
- `Flutter Secure Storage`
- `QR Scanning`
- `fl_chart`
- `PDF / Excel`
- `Bitbucket / Fastlane`

## Project Structure
```text
05-admin/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

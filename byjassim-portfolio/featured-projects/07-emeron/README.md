# Emeron POS
> **Category:** MOBILE | **Type:** POINT OF SALE
> **Showcased on:** [byjassim.in/projects/emeron](https://byjassim.in/projects/emeron)

## Overview
I built Emeron POS to help small businesses handle sales and keep their records together. It covers billing, stock, purchases, expenses, and customer balances, with local storage so everyday work can continue without a connection.

## Key Features
- Create sales with barcode lookup, discounts, taxes, and payment records.
- Manage products, stock, suppliers, purchases, expenses, and customer ledgers.
- Import products from Excel or CSV, print Bluetooth receipts, and create PDF invoices.
- Review sales and inventory reports and back up business data to Google Drive.

## Architecture & Implementation Details
### Working locally, backing up to Drive
I used Drift and SQLite to store business data on the device. Google sign-in connects the app to Drive, where I upload a database backup to the app’s private data folder. I added automatic and manual backup flows and a restore option when signing in, so users can recover their records on another installation.

### From the counter to the reports
Provider and ChangeNotifier keep sales, stock, and dashboards connected. I added ESC/POS Bluetooth printing, PDF invoices, and stock alerts for daily shop work. Firebase handles account and subscription data, with a browser-based Razorpay subscription checkout and a return link that refreshes the plan in the app.

## Technology Stack
- `Flutter`
- `Dart`
- `Provider / ChangeNotifier`
- `Drift / SQLite`
- `Google Drive API`
- `Google Sign-In`
- `Firebase / Firestore`
- `Bluetooth / ESC-POS`
- `PDF / Excel / CSV`
- `Razorpay Web Checkout`

## Project Structure
```text
07-emeron/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

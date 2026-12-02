# MITE VanSale App
> **Category:** MOBILE | **Type:** ROUTE SALES
> **Showcased on:** [byjassim.in/projects/vansale](https://byjassim.in/projects/vansale)

## Overview
I worked on MITE VanSale App for salespeople making deliveries along assigned routes. It gives them a view of warehouse stock and the goods loaded on their own vehicle, so they can make sales with the stock information they need while on the road.

## Key Features
- Check warehouse availability and the stock loaded on the assigned vehicle.
- Create sales while visiting customers along a sales route.
- Capture and save the salesperson’s location when a sale is made.
- Keep sales activity tied to each salesperson’s own route.

## Architecture & Implementation Details
### Built around the sales route
I kept warehouse stock and vehicle stock as distinct views because the goods available at the warehouse are not always what the salesperson has on board. Each sale also records its location, giving the business a record of where that route’s sales took place without asking staff to enter it separately.

## Technology Stack

## Project Structure
```text
10-vansale/
├── lib/
│   ├── main.dart
│   ├── models/
│   ├── services/
│   ├── providers/
│   └── views/
├── pubspec.yaml
└── README.md
```

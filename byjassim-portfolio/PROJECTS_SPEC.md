# Detailed Technical Specifications: 10 Featured Projects

This document provides in-depth technical breakdowns, architectures, and state management patterns for the 10 production projects featured on [byjassim.in](https://byjassim.in/).

---

## 1. MITE Tickets2Me
- **Domain:** Event & Movie Ticketing Platform (Consumer App)
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **Payment Gateways & Native Bridges:**
    - Integrated **HDFC SmartGateway** through Juspay's HyperSDK for low-latency checkout.
    - Integrated **PhonePe** UPI intent and SDK for Indian domestic payment flows.
    - Built platform channels (Kotlin for Android, Swift for iOS) for **N-Genius** native checkout.
    - Implemented a payment recovery worker that reconciles pending transactions when users return from third-party banking apps or experience network interruptions.
  - **State Management & Caching:**
    - `Provider` & `ChangeNotifier` manage the active seat selection map, cart timer, and ticket booking state.
    - `Hive` provides instantaneous local access to offline tickets, QR codes, and past order history.
    - `Dio` client configured with automated retry interceptors and token refresh handlers.
  - **Security & Delivery:**
    - Biometric authentication (Face ID / Fingerprint) and OAuth (Google / Apple Sign-In).
    - Bitbucket Pipelines & Fastlane continuous deployment.

---

## 2. Sakina
- **Domain:** Islamic Prayer Times, Qibla Direction & Quran Reader
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **On-Device Prayer Calculations:**
    - Calculates high-precision prayer times directly on the device using GPS coordinates (`geolocator`), astronomical solar equations (Karachi method), and juristic angle offsets (Shafi).
    - Eliminates network dependency so prayer times function completely offline.
  - **Sensor Fusion Compass:**
    - Real-time Qibla heading calculated via spherical trigonometry from the user's location to the Kaaba coordinates (21.4225° N, 39.8262° E).
    - Smoothed magnetic compass readings using low-pass filtering on magnetometer updates (`flutter_compass`).
  - **Background Notifications:**
    - Scheduled Adhan audio notifications using `flutter_local_notifications` paired with `android_alarm_manager_plus` for precision triggers on Android 12+ Doze mode.

---

## 3. MITE Signage Pro
- **Domain:** Digital Signage Player for Connected Screens
- **Platforms:** Android TV & Samsung Tizen
- **Architecture Highlights:**
  - **Cross-Platform TV Video Engine:**
    - Abstracted player adapter pattern separating Android TV (`BetterPlayer` / ExoPlayer) and Samsung Tizen (`tizen_interop` / AVPlay).
    - Smooth HLS live stream decoding and local fallback playback.
  - **Offline Media Synchronization:**
    - When internet drops, screens continue uninterrupted playback from cached assets stored in `Hive` and local persistent storage.
    - Background sync engine tracks chunk download progress for 4K video files and high-res image playlists.
  - **Device Lifecycle & Pairing:**
    - Generates on-screen pairing QR codes to easily connect new screens with MITE Signage Studio.
    - Full D-pad keyboard remote navigation for headless TV displays.

---

## 4. MentorMeter
- **Domain:** Mentor Session Tracking & Growth Analytics
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **Session Lifecycle & Synchronization:**
    - Real-time synchronization with MentorMeter REST backend via JWT authenticated endpoints.
    - Dual calendar and list views of past, current, and upcoming mentoring sessions with direct deep-linking to meeting platforms (Zoom, Google Meet).
  - **Evaluation & Grading Rubrics:**
    - Multi-criteria student scoring forms with real-time score summation and input validation.
  - **Financial Calculator & PDF Generation:**
    - Dynamic mentor rate calculation configured per session type.
    - PDF invoice and evaluation summary generation directly on mobile using `pdf` package.

---

## 5. Tickets2Me Admin Hub
- **Domain:** Event Organizer & Gate Validation Scanner
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **High-Throughput QR Scanning:**
    - Camera-based barcode scanner designed for rapid continuous ticket checks at venue turnstiles.
    - Visual and haptic feedback (vibrations, color-coded badges) for valid, duplicate, or invalid admissions.
  - **Offline Gate Resilience:**
    - Pre-caches encrypted attendee rosters locally to ensure check-in proceeds even in cellular blackouts or crowded stadiums.
    - Background differential sync pushes checked-in passes back to the central server when connectivity resumes.
  - **Gate Analytics:**
    - Real-time turnstile entry rate charts using `fl_chart`.

---

## 6. MITE Signage Studio
- **Domain:** Signage Content Management & Cloud Publisher
- **Platforms:** Android, iOS & Web
- **Architecture Highlights:**
  - **Fleet Management:**
    - Displays active screen fleets, live preview states, and online/offline status monitors.
  - **Multi-Zone Screen Compositor:**
    - Layout tools to arrange display regions (main video, side banners, ticker text) and configure transition animations.
  - **Monetization & Billing:**
    - Embedded Stripe `PaymentSheet` for SaaS tier upgrades, recurring subscription management, and add-on storage packs.

---

## 7. Emeron POS
- **Domain:** Offline-First Retail Point of Sale Terminal
- **Platforms:** Android & iOS (Tablets and Handhelds)
- **Architecture Highlights:**
  - **Local-First Database Architecture:**
    - Built on `Drift` (type-safe SQLite abstraction) ensuring the register is always operational without internet access.
  - **Hardware Integrations:**
    - Bluetooth ESC/POS thermal receipt printer driver supporting custom layouts, logo printing, and paper cutter commands.
    - Barcode scanner camera integration for rapid SKU lookups.
  - **Cloud Backup:**
    - Integration with Google Drive REST API to back up the encrypted SQLite database to the user's private Google Drive application folder.

---

## 8. MITE Biztrack Pro
- **Domain:** Executive Business Performance & Financial Metrics
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **Interactive Visual Reporting:**
    - Financial charts built with `fl_chart` for visualizing daily turnover, operating margins, and profit trends.
  - **Ledger Categorization:**
    - Expense management module with receipt image compression and vendor categorization.

---

## 9. MITE SalonProSuite
- **Domain:** Salon Operations, Chair Scheduling & Stylist Commissions
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **Two-Sided Workflow:**
    - Salon Floor view for stylists to log services provided to customers.
    - Owner Admin view for calculating stylist commission rates and monitoring register balance.
  - **Daily Closing Flow:**
    - End-of-day register reconciliation matching cash on hand with recorded card, UPI, and credit transactions.

---

## 10. MITE VanSale App
- **Domain:** Route Sales & Field Distribution
- **Platforms:** Android & iOS
- **Architecture Highlights:**
  - **Dual Stock Tracking:**
    - Segregates central warehouse inventory from the stock physically loaded onto the delivery van.
  - **Geo-Stamped Field Invoicing:**
    - Stamps GPS latitude and longitude onto each customer delivery slip at the exact moment of sale.
    - Generates on-the-spot mobile invoices and prints thermal receipts via mobile belt printers.

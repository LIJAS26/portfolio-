import { Project } from "../types";

export const projects: Project[] = [
  {
    "id": "tickets",
    "name": "MITE Tickets2Me",
    "category": "mobile",
    "type": "EVENT & MOVIE BOOKING",
    "bg": "#dce1d1",
    "subtitle": "Find a show, choose a seat, and keep your ticket handy.",
    "intro": "I worked on Tickets2Me to bring event and movie booking into one app. From finding a show to presenting a QR ticket at the entrance, I connected the steps into a complete booking experience for Android and iOS.",
    "features": [
      "Browse events, venues, and movie showtimes, filter results, and save favourites.",
      "Book general admission or choose seats, apply offers, and add food and beverages.",
      "Keep QR tickets, PDF receipts, booking history, and payment updates in one place.",
      "Resume saved bookings and check payment status after an interrupted checkout."
    ],
    "details": [
      {
        "title": "Getting checkout right",
        "description": "I integrated HDFC SmartGateway through HyperSDK for event bookings, PhonePe for event and movie payments, and N-Genius hosted checkout. I also worked on native N-Genius checkout through Kotlin and Swift bridges, with backend verification and recovery for interrupted payments. Handling cancellations and pending payments was as much a part of the work as a successful checkout."
      },
      {
        "title": "Under the hood",
        "description": "I used Provider and ChangeNotifier to manage booking and app state, Dio for REST APIs, and Hive for saved booking data. Firebase handles feature configuration, notifications, and crash reporting. The app also supports Google, Apple, and biometric sign-in, with automated tests and Bitbucket/Fastlane workflows supporting delivery."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Provider / ChangeNotifier",
      "Dio",
      "Firebase",
      "Hive",
      "HyperSDK",
      "PhonePe",
      "N-Genius",
      "Kotlin / Swift",
      "Bitbucket / Fastlane"
    ],
    "art": "tickets"
  },
  {
    "id": "sakina",
    "name": "Sakina",
    "category": "mobile",
    "type": "PRAYER & QURAN",
    "bg": "#e9e3d7",
    "subtitle": "Prayer times, a Qibla compass, and a quiet place to read.",
    "intro": "I built Sakina as a simple companion for daily prayers. It brings location-based prayer times, Adhan reminders, Qibla direction, and Quran reading together in an interface that feels at home on Android and iOS.",
    "features": [
      "See today\u2019s prayer times and a live countdown to the next prayer.",
      "Find Qibla direction using your location and the device compass.",
      "Browse surahs and read the Quran within the app.",
      "Control Adhan sound, vibration, and individual prayer reminders."
    ],
    "details": [
      {
        "title": "Making it useful every day",
        "description": "I calculate prayer times on the device from the user\u2019s coordinates, using the Karachi method and Shafi settings. I connected local notifications and Android alarms for reminders, and combined location data with compass readings for Qibla direction. Sound and vibration preferences are saved between visits."
      },
      {
        "title": "Building the experience",
        "description": "I used Flutter with Provider and ChangeNotifier for the prayer and compass screens. Material 3 colours adapt to the device theme, while platform-aware navigation and controls give iOS its own feel. I kept prayer calculations, location, notifications, and preferences in separate services so each part is easier to maintain."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Provider / ChangeNotifier",
      "Material 3",
      "Geolocator",
      "Flutter Compass",
      "Local Notifications",
      "Android Alarm Manager",
      "SharedPreferences"
    ],
    "art": "prayer"
  },
  {
    "id": "signage",
    "name": "MITE Signage Pro",
    "category": "connected",
    "type": "ANDROID TV / TIZEN",
    "bg": "#dfe3ca",
    "subtitle": "Scheduled content for screens that need to keep playing.",
    "intro": "I built MITE Signage Pro to turn Android TVs and Samsung Tizen screens into digital signage players. Businesses can publish images and videos from Signage Studio, and the player takes care of showing the right content on screen.",
    "features": [
      "Play image and video playlists in portrait or landscape, with layouts and transitions.",
      "Download content for local playback and support HLS for streamed video.",
      "Pair a screen through a QR code in Signage Studio and navigate with a TV remote.",
      "Use internal or external storage and show progress when new content is syncing."
    ],
    "details": [
      {
        "title": "Keeping playback going",
        "description": "A screen should stay useful when the connection drops. I used Hive to keep playlist data locally and cached media on the device for offline playback. Separate player adapters handle Android and Tizen video playback, including HLS streams, without forcing both platforms through the same player."
      },
      {
        "title": "Keeping content up to date",
        "description": "I connected push-triggered updates with server-scheduled fetches, plus polling for devices where push delivery is unavailable. Provider manages playback and download state, while storage checks, device registration, and remote configuration support day-to-day operation across screens."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Flutter-Tizen",
      "Provider / ChangeNotifier",
      "Hive",
      "REST APIs",
      "Firebase",
      "Better Player",
      "HLS",
      "Local Media Caching"
    ],
    "art": "tv"
  },
  {
    "id": "mentor",
    "name": "MentorMeter",
    "category": "mobile",
    "type": "MENTOR MANAGEMENT",
    "bg": "#dfe0eb",
    "subtitle": "A clearer view of sessions, student reviews, and earnings.",
    "intro": "I built MentorMeter to help mentors keep track of their work without managing separate notes and spreadsheets. It brings session planning, student reviews, scores, and earnings summaries into one place.",
    "features": [
      "Schedule sessions with meeting links and track upcoming, past, and completed work.",
      "Record student reviews, topics, dates, and scores, then search or edit them later.",
      "Complete a session and create its review in one flow.",
      "See daily and monthly earnings estimates and export review reports as PDFs."
    ],
    "details": [
      {
        "title": "Connecting sessions and reviews",
        "description": "I connected the Flutter app to the same REST API as the MentorMeter website, covering accounts, schedules, and reviews. Provider keeps the screens in sync, and the shared HTTP client handles sign-in, token refresh, and expired sessions. Search, sorting, and date filters help mentors find earlier work."
      },
      {
        "title": "Making the numbers useful",
        "description": "Mentors can set their own rate per review and see earnings calculated from their completed reviews. I save that rate locally and use it for daily and monthly summaries. PDF exports make it easier to keep or share a record of the reviews, scores, and earnings calculations."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Provider / ChangeNotifier",
      "HTTP / REST APIs",
      "SharedPreferences",
      "PDF",
      "Material 3"
    ],
    "art": "mentor"
  },
  {
    "id": "admin",
    "name": "Tickets2Me Admin Hub",
    "category": "mobile",
    "type": "EVENT OPERATIONS",
    "bg": "#e6dcd3",
    "subtitle": "The organizer\u2019s view, from bookings to entry at the door.",
    "intro": "I worked on Admin Hub to give Tickets2Me organizers a practical way to run their events from a phone or tablet. It brings bookings, collections, entry checks, and setup requests into one workspace.",
    "features": [
      "View event bookings, revenue charts, and collections by schedule.",
      "Search ticket, seat, and movie orders and filter them by payment status.",
      "Scan QR tickets and add-ons, with manual entry checks when staff need them.",
      "Export PDF and Excel reports and track event, venue, offer, and support requests."
    ],
    "details": [
      {
        "title": "Tools for the event team",
        "description": "I connected organizer dashboards to booking and collection APIs, then added report exports that can be printed, opened, or shared. QR validation and manual ticket consumption help staff handle entry, while food and beverage tools support add-on checks. Request tracking keeps setup and support work alongside the event data."
      },
      {
        "title": "How I put it together",
        "description": "I used Flutter, Provider, and ChangeNotifier, with separate modules for orders, reports, scanning, and requests. Dio handles API calls, while password, OTP, trusted-device, and biometric flows handle sign-in. Unit and widget tests, Bitbucket Pipelines, and Fastlane support testing and delivery."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Provider / ChangeNotifier",
      "Dio",
      "Firebase Remote Config",
      "Flutter Secure Storage",
      "QR Scanning",
      "fl_chart",
      "PDF / Excel",
      "Bitbucket / Fastlane"
    ],
    "art": "admin"
  },
  {
    "id": "studio",
    "name": "MITE Signage Studio",
    "category": "connected",
    "type": "SIGNAGE MANAGEMENT",
    "bg": "#d7e2df",
    "subtitle": "Manage screens, publish content, and choose a plan.",
    "intro": "I built MITE Signage Studio as the mobile control centre for Signage Pro. It lets business owners connect screens, manage their media, and schedule what plays across their locations, without working directly on each TV.",
    "features": [
      "Register screens by QR code and organize devices into groups and locations.",
      "Upload images and videos, manage media, and create playback schedules.",
      "Build screen layouts with multiple content zones and choose transitions.",
      "Compare subscription plans, purchase add-ons, and view billing and order history."
    ],
    "details": [
      {
        "title": "Managing plans and payments",
        "description": "I integrated Stripe\u2019s native PaymentSheet for subscription and add-on purchases. The app gets checkout details from the backend, opens Stripe, and verifies the payment before refreshing the plan. I also handled cancelled payments, pending activation, and verification retries, alongside billing details and checks for plan downgrades."
      },
      {
        "title": "Connecting the screens",
        "description": "I used Flutter with Provider and ChangeNotifier to manage devices, uploads, schedules, and subscriptions. REST APIs connect the app to the signage platform, and QR pairing links it to the player. Separate feature modules keep content management and billing manageable as the app grows."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Provider / ChangeNotifier",
      "Dio / REST APIs",
      "Stripe PaymentSheet",
      "Firebase",
      "QR Scanning",
      "Flutter Secure Storage",
      "Image / Video Uploads"
    ],
    "art": "studio"
  },
  {
    "id": "emeron",
    "name": "Emeron POS",
    "category": "mobile",
    "type": "POINT OF SALE",
    "bg": "#e8ded0",
    "subtitle": "Everyday billing, stock, and business records in one place.",
    "intro": "I built Emeron POS to help small businesses handle sales and keep their records together. It covers billing, stock, purchases, expenses, and customer balances, with local storage so everyday work can continue without a connection.",
    "features": [
      "Create sales with barcode lookup, discounts, taxes, and payment records.",
      "Manage products, stock, suppliers, purchases, expenses, and customer ledgers.",
      "Import products from Excel or CSV, print Bluetooth receipts, and create PDF invoices.",
      "Review sales and inventory reports and back up business data to Google Drive."
    ],
    "details": [
      {
        "title": "Working locally, backing up to Drive",
        "description": "I used Drift and SQLite to store business data on the device. Google sign-in connects the app to Drive, where I upload a database backup to the app\u2019s private data folder. I added automatic and manual backup flows and a restore option when signing in, so users can recover their records on another installation."
      },
      {
        "title": "From the counter to the reports",
        "description": "Provider and ChangeNotifier keep sales, stock, and dashboards connected. I added ESC/POS Bluetooth printing, PDF invoices, and stock alerts for daily shop work. Firebase handles account and subscription data, with a browser-based Razorpay subscription checkout and a return link that refreshes the plan in the app."
      }
    ],
    "tech": [
      "Flutter",
      "Dart",
      "Provider / ChangeNotifier",
      "Drift / SQLite",
      "Google Drive API",
      "Google Sign-In",
      "Firebase / Firestore",
      "Bluetooth / ESC-POS",
      "PDF / Excel / CSV",
      "Razorpay Web Checkout"
    ],
    "art": "pos"
  },
  {
    "id": "biztrack",
    "name": "MITE Biztrack Pro",
    "category": "mobile",
    "type": "BUSINESS TRACKING",
    "bg": "#dce5db",
    "subtitle": "A daily view of what the business earns and spends.",
    "intro": "I worked on MITE Biztrack Pro to give business owners a clear view of their sales and expenses. The dashboard brings the main figures together, with separate reports for owners who need to look more closely at each part of the business.",
    "features": [
      "Track business sales and expenses from a central dashboard.",
      "Review sales and spending separately through dedicated reports.",
      "Move from the overall business picture into the figures behind it."
    ],
    "details": [
      {
        "title": "Helping owners see the whole picture",
        "description": "I focused on making business data easy to follow. Owners can start with the dashboard, then open the relevant report to understand sales or expenses in more detail. Keeping those views together gives them a practical starting point for everyday business decisions."
      }
    ],
    "tech": [],
    "art": "business"
  },
  {
    "id": "salon",
    "name": "MITE SalonProSuite",
    "category": "mobile",
    "type": "SALON MANAGEMENT",
    "bg": "#e9dfe5",
    "subtitle": "Sales and services for the team. A clear view for the owner.",
    "intro": "I worked on MITE SalonProSuite to connect the salon team\u2019s daily work with the owner\u2019s business view. Employees can record sales and services, while administrators can follow the salon\u2019s figures and complete the daily summary from the same app.",
    "features": [
      "Let employees create sales and add services as they work.",
      "Complete day closing to bring the day\u2019s activity together.",
      "Give administrators a dashboard of salon business data.",
      "Review and close the daily summary from the admin side."
    ],
    "details": [
      {
        "title": "Connecting the floor and the office",
        "description": "I shaped the app around two everyday needs: recording work at the salon and reviewing it as a business. Staff have a place to enter sales and services, and owners can use the dashboard and daily closing flow to keep track of how the salon is doing."
      }
    ],
    "tech": [],
    "art": "salon"
  },
  {
    "id": "vansale",
    "name": "MITE VanSale App",
    "category": "mobile",
    "type": "ROUTE SALES",
    "bg": "#dbe3eb",
    "subtitle": "Know what\u2019s loaded. Make the sale. Keep the route record.",
    "intro": "I worked on MITE VanSale App for salespeople making deliveries along assigned routes. It gives them a view of warehouse stock and the goods loaded on their own vehicle, so they can make sales with the stock information they need while on the road.",
    "features": [
      "Check warehouse availability and the stock loaded on the assigned vehicle.",
      "Create sales while visiting customers along a sales route.",
      "Capture and save the salesperson\u2019s location when a sale is made.",
      "Keep sales activity tied to each salesperson\u2019s own route."
    ],
    "details": [
      {
        "title": "Built around the sales route",
        "description": "I kept warehouse stock and vehicle stock as distinct views because the goods available at the warehouse are not always what the salesperson has on board. Each sale also records its location, giving the business a record of where that route\u2019s sales took place without asking staff to enter it separately."
      }
    ],
    "tech": [],
    "art": "van"
  }
];

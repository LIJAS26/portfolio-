# Jassim PT Portfolio & Featured Projects Showcase

This workspace contains the complete recreation of **[byjassim.in](https://byjassim.in/)** — the portfolio and mobile application engineering showcase of **Jassim Abdul Razak PT** (Flutter Developer & Senior Mobile Lead).

---

## 🚀 Quick Start (Run the Portfolio Web App)

The portfolio web app is completely self-contained and ready to run locally:

```bash
# Navigate to project folder
cd "C:\Users\abdul\.gemini\antigravity\scratch\byjassim-portfolio"

# Start the local server
npm start
# or: node server.js
```

Open your browser and navigate to:
👉 **`http://localhost:3000`**

### What’s Included in the Web Application:
- **Interactive 3D Lanyard ID Card:** Physics-driven interactive hanging ID card with interactive dragging and card flip.
- **Filterable Showcase of 10 Featured Production Apps:** Filtering by *All projects*, *Mobile apps*, and *Connected screens*.
- **Interactive iPhone Mockups:** Real device frames rendering high-resolution production screenshots with navigation controls.
- **Case Study Detail Pages:** Individual case studies accessible via `/projects/:id` (e.g. `/projects/tickets`, `/projects/sakina`, `/projects/signage`).
- **Interactive Assistant Companion Bot:** Floating chatbot assistant ("Hai! I can help you explore Jassim's projects...").
- **Technical Skills Explorer:** Interactive interactive tooltips explaining how Jassim uses Flutter, Dart, BLoC, Provider, GetX, REST APIs, GraphQL, Dio, Firebase, Hive, etc.
- **Professional Experience & Timeline:** Details on roles at MITE Technology and Bridgeon Solutions.
- **Academic Credentials:** Interactive tabbed education record.
- **Dark / Light Mode Support:** Dynamic theme switcher with persistent user preferences.

---

## 📱 The 10 Featured Projects

All 10 applications showcased on `byjassim.in` have dedicated architecture blueprints and Flutter implementations in the `featured-projects/` folder:

| # | Project Name | Category | Domain | Key Architecture & Tech |
|---|--------------|----------|--------|-------------------------|
| **01** | **[MITE Tickets2Me](featured-projects/01-tickets/)** | Mobile (iOS/Android) | Event & Movie Booking | HDFC SmartGateway (HyperSDK), PhonePe, N-Genius native bridges (Kotlin/Swift), Provider, Dio, Hive, QR Tickets |
| **02** | **[Sakina](featured-projects/02-sakina/)** | Mobile (iOS/Android) | Islamic Daily Companion | Solar prayer time calculation (Karachi/Shafi), sensor-fused Qibla compass, local background notifications & alarms |
| **03** | **[MITE Signage Pro](featured-projects/03-signage/)** | Connected Screens | TV Digital Signage Player | Flutter-Tizen, Android TV ExoPlayer adapter, Hive offline cache, HLS video streams, QR pairing |
| **04** | **[MentorMeter](featured-projects/04-mentor/)** | Mobile | Mentorship Management | Session scheduler, student scoring & evaluation rubric, dynamic earnings calculation, PDF export |
| **05** | **[Tickets2Me Admin Hub](featured-projects/05-admin/)** | Mobile | Event Gate Operations | High-speed QR scanner, offline ticket validation cache, gate admission graphs, anti-passback logic |
| **06** | **[MITE Signage Studio](featured-projects/06-studio/)** | Connected Screens / Mobile | Digital Signage CMS | Multi-zone layout builder, playlist scheduling, Stripe PaymentSheet subscription integration |
| **07** | **[Emeron POS](featured-projects/07-emeron/)** | Mobile / Tablet | Offline-First Retail POS | Drift/SQLite local database, Bluetooth thermal receipt printer (ESC/POS), Google Drive auto-backup |
| **08** | **[MITE Biztrack Pro](featured-projects/08-biztrack/)** | Mobile | Financial Analytics | Executive dashboard, revenue/expense trends with `fl_chart`, vendor ledger, PDF report generation |
| **09** | **[MITE SalonProSuite](featured-projects/09-salon/)** | Mobile | Salon Management | Stylist job cards, dynamic service commission tiers, appointment book, end-of-day register reconciliation |
| **10** | **[MITE VanSale App](featured-projects/10-vansale/)** | Mobile | Field Route Sales | Central warehouse vs vehicle truck stock tracking, GPS geo-tagged invoice generation, on-the-spot printing |

---

## 📁 Repository Directory Structure

```text
byjassim-portfolio/
├── featured-projects/                    # Individual Flutter project codebases & specs
│   ├── 01-tickets/                       # MITE Tickets2Me
│   ├── 02-sakina/                        # Sakina Prayer & Quran
│   ├── 03-signage/                       # MITE Signage Pro (Android TV & Tizen)
│   ├── 04-mentor/                        # MentorMeter
│   ├── 05-admin/                         # Tickets2Me Admin Hub
│   ├── 06-studio/                        # MITE Signage Studio
│   ├── 07-emeron/                        # Emeron POS
│   ├── 08-biztrack/                      # MITE Biztrack Pro
│   ├── 09-salon/                         # MITE SalonProSuite
│   └── 10-vansale/                       # MITE VanSale App
├── public/                               # Static assets, fonts, illustrations & bundles
│   ├── assets/
│   │   ├── companies/                    # Company logos (MITE Technology, Bridgeon)
│   │   ├── portrait.webp                 # Portrait photo
│   │   ├── mini-jassim.webp              # Assistant avatar
│   │   ├── jassim-pt-cv.pdf              # Full CV
│   │   ├── BadgeScene-CP9K3rKW.js        # 3D Three.js physics lanyard scene
│   │   ├── physics-DW2HfIcf.js           # Physics engine
│   │   ├── index-DuxRnPoF.js             # Client SPA application bundle
│   │   └── index-R4jS_rnd.css            # Design system stylesheet
│   ├── favicon.svg                       # Jassim PT favicon
│   └── index.html                        # Application entry point
├── src/                                  # Clean TypeScript source data & models
│   ├── data/
│   │   ├── projects.ts                   # Complete 10 projects data models
│   │   ├── experience.ts                 # Professional history
│   │   ├── education.ts                  # Academic qualifications
│   │   ├── skills.ts                     # Technical expertise dictionary
│   │   └── screenshots.ts                # Production screenshot mappings
│   └── types/
│       └── index.ts                      # TypeScript definitions
├── package.json                          # Node scripts and metadata
├── server.js                             # Zero-dependency SPA HTTP server
└── README.md                             # Project documentation
```

---

## 👨‍💻 About Jassim Abdul Razak PT
- **Role:** Flutter Developer & Senior Mobile Lead
- **Location:** Malappuram, Kerala, India
- **Email:** `letters2jassim@gmail.com`
- **GitHub:** [github.com/jassimpt](https://github.com/jassimpt)
- **LinkedIn:** [linkedin.com/in/jassimpt](https://www.linkedin.com/in/jassimpt/)
- **Portfolio:** [byjassim.in](https://byjassim.in/)

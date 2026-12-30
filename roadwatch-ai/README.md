# RoadWatch AI

A learning/demo implementation inspired by the uploaded project prototype. It includes dashboard, public damage reporting, report tracking, report register, road history and a Leaflet map.

## Requirements
- Node.js 18+
- MongoDB Community Server running locally, or a MongoDB Atlas connection string

## Setup
1. Extract the project ZIP and open the `roadwatch-ai` folder in VS Code.
2. Open a terminal in this folder and run:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env`. Keep the local URI or replace `MONGODB_URI` with your own MongoDB connection string.
4. Start MongoDB.
5. Run:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000`.

## Demo
Open **Guided Demo** and click **Create demo records**. These are synthetic records, not real complaints.

## Main files
- `server.js` — Express server and MongoDB connection
- `models/Report.js` — complaint schema
- `routes/reports.js` — report API
- `public/*.html` — separate pages
- `public/css/style.css` — shared styling
- `public/js/*.js` — page-specific JavaScript

## Notes
- Map markers require latitude and longitude. The map uses OpenStreetMap tiles via Leaflet.
- This is a local prototype, not a production public-service platform. Authentication, role-based access, image uploads, moderation, secure admin workflows and verified repair evidence should be added before real deployment.
- The road-health score is a simple demonstration indicator, not a civil-engineering assessment.

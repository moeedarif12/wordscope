
# WordScope – Intelligent Article Keyword Analyzer

WordScope is a professional web application that allows users to upload CSV files containing articles, extracts meaningful keywords using local NLP techniques, and visualizes them using an interactive Word Cloud.

## Features

- **CSV Upload:** Drag-and-drop or browse to upload CSV files containing articles.
- **Local NLP Keyword Extraction:** Processes article content entirely in the browser to extract keywords, calculate frequencies, and filter out stop words.
- **Interactive Word Cloud:** Visualizes keyword frequencies in a beautiful, interactive word cloud. Click any keyword to view associated articles.
- **Article Library & Search:** Browse uploaded articles, search by text, and filter by selected keywords.
- **Overview Dashboard:** Provides key statistics and a quick preview of recent articles and top keywords.
- **Responsive Professional UI:** Clean, modern dark navy/indigo theme using Tailwind CSS and Lucide icons.

## Technology Stack

- **Frontend:** React, Vite
- **Styling:** Tailwind CSS (v4)
- **Icons:** Lucide React
- **CSV Parsing:** PapaParse
- **Word Cloud:** react-wordcloud (D3)
- **State Management:** React Context API
- **Deployment / Hosting:** Firebase Hosting (Targeted)

## Getting Started Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Firebase Deployment Instructions

This application is ready to be deployed to Firebase Hosting. Since Firebase CLI authentication is currently required but not configured, follow these exact steps to complete deployment:

1. **Login to Firebase:**
   ```bash
   npx firebase-tools@latest login
   ```
   *(If you are on a remote server, use `npx firebase-tools@latest login --no-localhost` and follow the URL instructions).*

2. **Initialize Firebase Hosting:**
   ```bash
   npx firebase-tools@latest init hosting
   ```
   - Select "Use an existing project" or "Create a new project".
   - Set the public directory to: `dist`
   - Configure as a single-page app (rewrite all urls to `/index.html`): `Yes`
   - Set up automatic builds and deploys with GitHub: `No`

3. **Deploy the application:**
   Make sure you have built the application (`npm run build`) before deploying.
   ```bash
   npx firebase-tools@latest deploy --only hosting
   ```

Your app will be deployed and a public Firebase URL will be provided!
=======
# wordscope
>>>>>>> 4ae76e2b76512bcecdd93b89207b3501b9348d97

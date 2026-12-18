# Survey Campaign Builder
Configure a survey campaign with a live mobile preview.

## Setup
Requires Node.js 20 or newer.

    npm install
    npm run dev

## Tech stack
React, JavaScript, CSS, Vite, lottie-react

## Folder structure
    src/
      App.jsx       layout, tabs, shared state
      Content.jsx   content tab
      Fields.jsx    reusable controls
      Preview.jsx   mobile preview
      defaults.js   initial state
      index.css     app styles

## Assumptions
- Redirect options are "URL" and "Close survey" (the second item is blank in the brief).
- Lottie files are uploaded as JSON.
- Data lives in memory and resets on refresh.

## Deployment link
ADD_YOUR_VERCEL_LINK

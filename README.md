# Survey Campaign Builder

A simple survey campaign builder with Content and Styling tabs and a live mobile preview that updates instantly.

## Setup

Requires Node.js 20 or newer.

```
npm install
npm run dev
```

Open https://appversal-lac.vercel.app/ in your browser.

## Tech stack

React, JavaScript (JSX), Vite, plain CSS, lottie-react

## Folder structure

```
src/
  App.jsx       # app shell, tabs, shared state
  Content.jsx   # content tab
  Fields.jsx    # reusable controls
  Preview.jsx   # live mobile preview
  defaults.js   # initial state and default styles
  index.css     # styles
```

## Features

- Set the number of survey pages, and question sections are created or removed.
- Each question has a title, subtitle, add and delete options (minimum 2), an additional comments toggle, simple logic and a submit button text.
- Optional thank-you page with media upload (PNG, JPG, JPEG, GIF, Lottie JSON), title, subtitle and CTA button.
- Styling for colors, corners, delay, backdrop, text, options, comment box, buttons and cross button.
- Live preview updates on every change, with no save button needed.

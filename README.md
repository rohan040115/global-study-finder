# Global Study Finder

Global Study Finder is a small Expo app for browsing study abroad programs and opening a detail page for each program.

## Features

- Browse a list of international study programs
- Open a detail screen for each program
- Reusable card and info chip components
- Responsive layout adjustments for different screen sizes
- Static program data stored locally in the project

## Tech Stack

- React Native
- Expo
- Expo Router
- JavaScript

## Project Structure

```text
app/
  _layout.js      App navigation layout
  index.js        Home screen
  [slug].js       Program detail screen

src/
  components/     Shared UI components
  data/program.js Program data source
```

## Prerequisites

Before running the project, make sure you have:

- Node.js installed
- npm installed
- Expo Go on your phone, or an Android/iOS emulator

## Setup Instructions

1. Clone the repository:

```bash
git clone <your-repo-url>
cd global-study-finder
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

## Running the App

After starting the Expo server, you can run the app in any of these ways:

- Press `a` to open Android
- Press `i` to open iOS
- Press `w` to open the web version
- Scan the QR code in the terminal using Expo Go

You can also use the direct scripts:

```bash
npm run android
npm run ios
npm run web
```

## Linting

Run the linter with:

```bash
npm run lint
```

## Notes

- Program data is currently static and stored in [src/data/program.js](/e:/global-study-finder/src/data/program.js)
- Navigation is handled with Expo Router
- The app uses a simple stack layout defined in [app/_layout.js](/e:/global-study-finder/app/_layout.js)

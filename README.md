# beacon

beacon is a campus location finder built with React that helps students discover useful places around campus. Users can browse locations, filter them by tags, and view whether a location is currently open.

The project focuses on making it easier to find campus spaces based on student needs, such as studying, printing, dining, and accessing essential services.

## Features

- Browse campus locations through reusable location cards
- Filter locations using tags
- Select multiple tags to narrow down results
- Display location categories through badges
- Show current open or closed status
- Automatically update time-based information
- Responsive interface built with Chakra UI

## Tech Stack

- React
- JavaScript
- Chakra UI
- Vite
- CSS

## Project Structure

```text
src/
├── components/
│   ├── NavBar.jsx
│   ├── PlaceCard.jsx
│   └── TagFilter.jsx
│
├── data/
│   └── places.js
│
├── utils/
│   └── openStatus.js
│
├── App.jsx
└── main.jsx
```

## How It Works

### Tag Filtering

beacon collects all available location tags from the dataset and removes duplicates to create the filter options.

When a user selects a tag, the selected filters are stored in React state. The application then filters available locations and only displays places that match the selected criteria.

### Open Status Updates

Each location contains weekly operating hours. The application calculates whether a location is currently open based on the current date and time.

A timer updates the application every minute so time-sensitive information stays current.

## Running Locally

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project directory:

```bash
cd beacon
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Future Improvements

Potential improvements include:

- Connecting locations to a live campus database
- Adding search functionality
- Adding map integration
- Creating detailed location pages
- Allowing users to submit new locations
- Adding personalized recommendations

## Motivation

Students often need to quickly find spaces that fit specific needs, whether that means a quiet study area, a place to print documents, or a location that is currently open.

beacon aims to provide a simple and centralized way to discover useful campus locations.
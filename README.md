# beacon

beacon is a full-stack campus location discovery platform that helps students find useful places around campus. Users can browse locations, filter by tags, and view current operating status based on location hours.

The project focuses on making campus resources easier to discover by organizing places around student needs such as studying, printing, dining, and essential services.

## Features

- Browse campus locations through reusable React components
- Filter locations by category and multiple tags
- Display location categories through badges
- View current open or closed status based on operating hours
- Automatically update time-based availability information
- Ask questions in plain English with Ask Beacon, answered from Beacon's own data
- Fetch location data from a backend API
- Store and manage location data with PostgreSQL

## Tech Stack

### Frontend
- React
- JavaScript
- Vite
- Chakra UI
- CSS

### Backend
- Node.js
- Express.js
- REST API
- Google Gemini API (function calling)

### Database
- PostgreSQL
- JSONB for flexible operating hour storage

## Project Structure

```text
beacon/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AskBeacon.jsx
│   │   │   ├── NavBar.jsx
│   │   │   ├── PlaceCard.jsx
│   │   │   └── TagFilter.jsx
│   │   │
│   │   ├── utils/
│   │   │   └── tagCategories.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── theme.js
│   │
│   └── package.json
│
├── shared/
│   └── openStatus.js
│
├── server/
│   ├── ask/
│   │   ├── loop.js
│   │   ├── tools.js
│   │   ├── createModel.js
│   │   ├── geminiModel.js
│   │   ├── mockModel.js
│   │   └── modelError.js
│   │
│   ├── db/
│   │   └── index.js
│   │
│   ├── routes/
│   │   ├── ask.js
│   │   └── places.js
│   │
│   ├── services/
│   │   └── places.js
│   │
│   ├── sql/
│   │   ├── schema.sql
│   │   └── seed.sql
│   │
│   ├── test/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## How It Works

### Frontend

The React frontend retrieves location data from the backend API and renders each location using reusable components.

Users can select multiple tags, which are stored in React state and used to filter available locations dynamically.

### Backend API

The Express backend provides REST API endpoints for accessing location data.

Example:

```text
GET /api/places
POST /api/ask
```

The backend separates application logic from database access by using Express routes and a PostgreSQL connection layer.

### Ask Beacon

`POST /api/ask` takes `{ "question": "..." }` and returns `{ "answer": "..." }`.

The server sends the question to Gemini along with three read-only tools: search by tag, find open places, and get a place's details. Gemini requests a tool, the server checks the arguments and runs the query, and the result goes back to Gemini until it can answer. The loop is in `server/ask/loop.js`.

Each question allows up to 5 tool calls, and each IP address can ask 5 questions per minute.

### Database

Location information is stored in PostgreSQL with fields for:

- Name
- Image
- Tags
- Weekly operating hours

Operating hours are stored as JSONB to preserve the nested structure needed for time-based availability calculations.

## Running Locally

### Clone the repository

```bash
git clone <repository-url>
```

Node.js 22 or newer is required.

### Install frontend dependencies

```bash
cd client
npm install
```

### Install backend dependencies

```bash
cd ../server
npm install
```

### Configure environment variables

Create a `.env` file inside the server directory:

```env
DB_USER=
DB_PASSWORD=
DB_HOST=
DB_PORT=
DB_NAME=

GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.5-flash-lite
ASK_MODE=mock
```

`ASK_MODE=mock` uses scripted replies instead of Gemini, so it needs no API key or quota. Remove that line to use Gemini.

### Initialize the database

Run the SQL files in order:

```text
sql/schema.sql
sql/seed.sql
```

This creates the database table and adds UC San Diego places with regular Fall 2026 quarter hours. Run `seed.sql` again at any time to update them. It matches places by name and leaves any others alone.

### Start the backend

```bash
npm run dev
```

### Start the frontend

In another terminal:

```bash
cd client
npm run dev
```

### Run the tests

```bash
cd server
npm test
```

The tests need no database, API key, or network access.

## Future Improvements

Potential improvements include:

- Adding search functionality
- Creating detailed location pages
- Adding map integration
- Allowing users to submit and manage locations
- Adding authentication and user personalization
- Deploying the application with a hosted database

## Motivation

Students often need to quickly find spaces that fit specific needs, whether that means a quiet study area, a place to print documents, or a location that is currently open.

beacon aims to provide a centralized way to discover campus resources while demonstrating a scalable full-stack application architecture.
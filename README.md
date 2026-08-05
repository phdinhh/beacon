# beacon

beacon is a full-stack campus location discovery platform that helps students find useful places around campus. Users can browse locations, filter by tags, and view current operating status based on location hours.

The project focuses on making campus resources easier to discover by organizing places around student needs such as studying, printing, dining, and essential services.

## Features

- Browse campus locations through reusable React components
- Filter locations using multiple tags
- Display location categories through badges
- View current open or closed status based on operating hours
- Automatically update time-based availability information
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

### Database
- PostgreSQL
- JSONB for flexible operating hour storage

## Project Structure

```text
beacon/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   ├── PlaceCard.jsx
│   │   │   └── TagFilter.jsx
│   │   │
│   │   ├── utils/
│   │   │   └── openStatus.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── server/
│   ├── db/
│   │   └── index.js
│   │
│   ├── routes/
│   │   └── places.js
│   │
│   ├── sql/
│   │   ├── schema.sql
│   │   └── seed.sql
│   │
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
```

The backend separates application logic from database access by using Express routes and a PostgreSQL connection layer.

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
```

### Initialize the database

Run the SQL files in order:

```text
sql/schema.sql
sql/seed.sql
```

This creates the database table and inserts sample location data.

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
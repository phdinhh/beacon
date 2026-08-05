CREATE TABLE IF NOT EXISTS places (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    image TEXT,
    tags TEXT[],
    hours JSONB
);
-- UC San Diego places with regular Fall 2026 quarter hours, checked December 2026.
-- Hours differ during finals, holidays, breaks and summer.
--
-- Sources:
--   Dining and markets   https://hdhdining.ucsd.edu/_files/fall-dining-hours-2026.pdf
--                        https://hdh-web.ucsd.edu/dining/apps/diningservices
--   Price Center, Student Center and Student Services Center
--                        https://universitycenters.ucsd.edu/dining-and-retail/
--   Study spaces         https://students.ucsd.edu/campus-services/technology/campus-study-locations.html
--                        https://students.ucsd.edu/campus-services/parking-transportation/commuter/lounges.html
--   Recreation           https://recstaff.ucsd.edu/_files/Fall 2026 Building Hours.pdf
--
-- Safe to run more than once: places are matched by name, so existing ones are
-- updated, new ones are added, and any others in the table are left alone.

BEGIN;

-- One row per place, with a short text form for each day's hours:
--   07:00-23:00   open and close (a close before the open means the next day)
--   24h           open all day
--   10:00-24h     opens at 10:00, then stays open into the next day
--   closed        closed all day
CREATE TEMP TABLE seed_places (
    name TEXT, tags TEXT[],
    mon TEXT, tue TEXT, wed TEXT, thu TEXT, fri TEXT, sat TEXT, sun TEXT
) ON COMMIT DROP;

INSERT INTO seed_places VALUES

-- Libraries
('Geisel Library (2nd Floor East)', ARRAY['study', 'printing', 'library', 'computers', 'outlets'], '24h', '24h', '24h', '24h', '00:00-18:00', '09:00-18:00', '10:00-24h'),
('Geisel Library', ARRAY['study', 'printing', 'library', 'computers', 'outlets', 'quiet', 'group study'], '07:30-00:00', '07:30-00:00', '07:30-00:00', '07:30-00:00', '07:30-18:00', '10:00-18:00', '10:00-00:00'),
('WongAvery Library', ARRAY['study', 'printing', 'library', 'computers', 'quiet', 'group study'], '10:00-20:00', '10:00-20:00', '10:00-20:00', '10:00-20:00', '09:00-17:00', 'closed', '12:00-20:00'),

-- Study spaces and lounges
('Beacon''s Study Space (Seventh College)', ARRAY['study'], '24h', '24h', '24h', '24h', '24h', '24h', '24h'),
('North Break Study Lounge (Seventh College)', ARRAY['study', 'lounge', 'quiet', 'group study'], '10:00-20:00', '10:00-20:00', '10:00-20:00', '10:00-20:00', '10:00-20:00', '10:00-20:00', '10:00-20:00'),
('Sixth College Commuter Center', ARRAY['study', 'lounge', 'commuter', 'computers', 'printing', 'kitchen'], '09:00-21:00', '09:00-21:00', '09:00-21:00', '09:00-21:00', '09:00-21:00', '09:00-21:00', '09:00-21:00'),
('Sankofa Hall Commuter Lounge (Eighth College)', ARRAY['study', 'lounge', 'commuter', 'outlets'], '08:00-22:00', '08:00-22:00', '08:00-22:00', '08:00-22:00', '08:00-22:00', '08:00-22:00', '08:00-22:00'),
('Survivance Hall Study Rooms (Eighth College)', ARRAY['study', 'group study'], '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00'),
('The Think Tank (Galbraith Hall)', ARRAY['study'], '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00'),
('Barnwood (Galbraith Hall)', ARRAY['study', 'quiet'], '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00'),
('Revelle Commuter Lounge (Blake Hall)', ARRAY['study', 'lounge', 'commuter', 'computers', 'printing', 'kitchen'], '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', 'closed', 'closed'),
('Revelle College Center (Blake Hall)', ARRAY['study', 'lounge'], '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-21:00', '12:00-16:00', '18:00-21:00'),
('El Portal Commuter Lounge (Muir College)', ARRAY['study', 'lounge', 'commuter', 'quiet'], '09:00-18:00', '09:00-18:00', '09:00-18:00', '09:00-18:00', '09:00-18:00', 'closed', 'closed'),
('Glacier Point Study Lounge (Muir College)', ARRAY['study', 'lounge'], '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00'),
('Angela''s Space (Marshall College)', ARRAY['study', 'lounge'], '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00'),
('Marshall Community Lounge', ARRAY['study', 'lounge', 'commuter'], '09:00-23:00', '09:00-23:00', '09:00-23:00', '09:00-23:00', '09:00-23:00', 'closed', 'closed'),
('ERC Commuter Lounge', ARRAY['study', 'lounge', 'commuter', 'computers', 'printing', 'kitchen'], '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', 'closed', 'closed'),
('Middle Earth (ERC)', ARRAY['study', 'lounge'], '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', '08:00-23:00', 'closed', 'closed'),
('Warren College Study Lounge', ARRAY['study', 'lounge', 'commuter'], '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', 'closed', 'closed'),
('JK Wood Lounge (Warren College)', ARRAY['study', 'lounge'], '24h', '24h', '24h', '24h', '24h', '24h', '24h'),
('RIMAC Annex Lounge', ARRAY['study', 'lounge'], '06:00-23:00', '06:00-23:00', '06:00-23:00', '06:00-23:00', '06:00-23:00', '08:00-23:00', '08:00-23:00'),

-- Residential dining
('64 Degrees', ARRAY['dining dollars', 'dining hall', 'burgers', 'mexican', 'sushi'], '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-21:00', '09:00-21:00', '09:00-21:00'),
('OceanView', ARRAY['dining dollars', 'dining hall', 'mediterranean', 'pizza', 'sandwiches', 'salads', 'coffee', 'dessert'], '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-15:00', 'closed', 'closed'),
('Cafe Ventanas', ARRAY['dining dollars', 'dining hall', 'african', 'caribbean', 'indian', 'coffee'], '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '09:00-21:00', '09:00-21:00'),
('Canyon Vista', ARRAY['dining dollars', 'dining hall', 'halal', 'coffee'], '07:00-21:00', '07:00-21:00', '07:00-21:00', '07:00-21:00', '07:00-21:00', '09:00-21:00', '09:00-21:00'),
('Restaurants at Sixth College', ARRAY['dining dollars', 'dining hall', 'vegetarian', 'noodles', 'poke', 'bbq'], '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', 'closed', 'closed'),
('Pines', ARRAY['dining dollars', 'dining hall', 'pizza', 'poke'], '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-21:00', '09:00-21:00', '09:00-23:00'),
('Foodworx', ARRAY['dining dollars', 'dining hall', 'pizza', 'sandwiches', 'salads', 'burgers', 'mexican'], '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', 'closed', 'closed'),
('Club Med', ARRAY['dining dollars', 'restaurant', 'breakfast', 'pizza', 'sandwiches', 'salads'], '07:00-14:30', '07:00-14:30', '07:00-14:30', '07:00-14:30', '07:00-14:30', 'closed', 'closed'),
('Bistro', ARRAY['dining dollars', 'restaurant', 'sushi', 'noodles', 'asian', 'vegetarian'], '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', 'closed', 'closed'),
('Cecil''s at the Faculty Club', ARRAY['dining dollars', 'cafe', 'coffee', 'bakery', 'pizza', 'sandwiches', 'salads'], '08:00-15:00', '08:00-15:00', '08:00-15:00', '08:00-15:00', '08:00-15:00', 'closed', 'closed'),
('Audrey''s Cafe (Geisel Library)', ARRAY['dining dollars', 'cafe', 'coffee', 'snacks'], '08:30-19:00', '08:30-19:00', '08:30-19:00', '08:30-19:00', '08:30-16:00', 'closed', 'closed'),
('Middle of Muir (MOM)', ARRAY['cafe', 'coffee', 'study', 'lounge'], '07:30-20:00', '07:30-20:00', '07:30-20:00', '07:30-20:00', '07:30-18:00', '10:00-16:00', '10:00-16:00'),

-- Markets
('Sixth Market', ARRAY['dining dollars', 'market', 'groceries', 'snacks', 'drinks', 'essentials', 'coffee'], '07:00-02:00', '07:00-02:00', '07:00-02:00', '07:00-02:00', '07:00-23:00', '09:00-23:00', '09:00-02:00'),
('Roger''s Market', ARRAY['dining dollars', 'market', 'snacks', 'drinks', 'coffee', 'bakery', 'dessert'], '07:00-02:00', '07:00-02:00', '07:00-02:00', '07:00-02:00', '07:00-23:00', '09:00-23:00', '09:00-02:00'),
('Goody''s Marketplace', ARRAY['dining dollars', 'market', 'groceries'], '07:00-02:00', '07:00-02:00', '07:00-02:00', '07:00-02:00', '07:00-23:00', '09:00-23:00', '09:00-02:00'),
('Seventh Market', ARRAY['dining dollars', 'market', 'groceries', 'snacks', 'drinks', 'coffee', 'sandwiches'], '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '09:00-23:00', '09:00-23:00'),
('Canyon Vista Market', ARRAY['dining dollars', 'market', 'groceries', 'snacks', 'essentials'], '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '07:00-23:00', '09:00-23:00', '09:00-23:00'),
('Sunshine Market', ARRAY['dining dollars', 'market', 'groceries', 'snacks', 'drinks', 'coffee', 'sandwiches', 'salads', 'sushi'], '07:00-20:00', '07:00-20:00', '07:00-20:00', '07:00-20:00', '07:00-20:00', '10:00-17:00', '10:00-17:00'),

-- Price Center food
('Dirty Birds', ARRAY['restaurant', 'wings'], '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-21:00', '12:00-17:00', '12:00-17:00'),
('Flavorfull', ARRAY['restaurant', 'salads'], '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-20:00', '11:00-18:00', '11:00-20:00'),
('Jamba', ARRAY['smoothies', 'drinks', 'bakery', 'breakfast'], '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00', '09:00-19:00', 'closed'),
('Lemongrass', ARRAY['restaurant', 'asian', 'thai'], '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-18:00', '10:00-15:00', 'closed'),
('Panda Express', ARRAY['restaurant', 'asian', 'chinese'], '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', '10:00-15:00', 'closed'),
('Santorini', ARRAY['restaurant', 'mediterranean', 'salads'], '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-21:00', '10:00-20:00', '11:00-18:00', '11:00-20:00'),
('Starbucks (Price Center)', ARRAY['cafe', 'coffee', 'drinks'], '07:00-19:30', '07:00-19:30', '07:00-19:30', '07:00-19:30', '07:00-18:00', '09:00-16:30', '09:30-16:30'),
('Su Pan Bakery', ARRAY['bakery', 'dessert'], '07:00-18:00', '07:00-18:00', '07:00-18:00', '07:00-18:00', '07:00-18:00', 'closed', 'closed'),
('Tapioca Express', ARRAY['boba', 'drinks', 'asian'], '09:30-23:00', '09:30-23:00', '09:30-23:00', '09:30-23:00', '09:30-23:00', '10:30-23:00', '10:30-23:00'),
('Zanzibar at The Loft', ARRAY['restaurant', 'breakfast'], '10:30-17:00', '10:30-17:00', '10:30-17:00', '10:30-17:00', '10:30-17:00', 'closed', 'closed'),

-- Student Center and Student Services Center food
('Blue Pepper', ARRAY['restaurant', 'asian', 'thai', 'vegetarian'], '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', '09:00-20:00', 'closed', '11:00-16:00'),
('IPO Fusion BBQ', ARRAY['restaurant', 'bbq'], '11:00-20:00', '11:00-20:00', '11:00-20:00', '11:00-20:00', '11:00-20:00', '11:00-20:00', 'closed'),
('Croutons', ARRAY['restaurant', 'salads', 'sandwiches'], '10:00-15:00', '10:00-15:00', '10:00-15:00', '10:00-15:00', '10:00-15:00', 'closed', 'closed'),
('Yogurt World', ARRAY['dessert'], '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-21:00', '11:00-18:00', '12:00-18:00'),

-- Shops and services
('UC San Diego Bookstore', ARRAY['shopping', 'books', 'school supplies'], '08:00-18:00', '08:00-18:00', '08:00-18:00', '08:00-18:00', '08:00-18:00', '11:00-16:00', 'closed'),
('Triton Print', ARRAY['printing'], '08:00-17:30', '08:00-17:30', '08:00-17:30', '08:00-17:30', '08:00-17:30', 'closed', 'closed'),
('Target (Price Center)', ARRAY['shopping', 'essentials', 'pharmacy'], '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00', '08:00-21:00'),
('The Trove', ARRAY['mail'], '09:00-15:00', '09:00-15:00', '09:00-15:00', '09:00-15:00', '09:00-15:00', 'closed', 'closed'),
('University Credit Union', ARRAY['banking'], '10:00-14:00', '10:00-14:00', '10:00-14:00', '10:00-14:00', '10:00-14:00', 'closed', 'closed'),
('Campus Bike & Skate', ARRAY['shopping', 'bike repair'], '09:00-17:00', '09:00-17:00', '09:00-17:00', '09:00-17:00', '09:00-17:00', 'closed', 'closed'),
('Groundwork Books', ARRAY['shopping', 'books'], '11:00-17:00', '11:00-17:00', '11:00-17:00', '11:00-17:00', '11:00-17:00', 'closed', 'closed'),

-- Recreation
('RIMAC', ARRAY['recreation', 'gym'], '06:00-23:00', '06:00-23:00', '06:00-23:00', '06:00-23:00', '06:00-23:00', '08:00-23:00', '08:00-23:00'),
('Main Gym', ARRAY['recreation', 'gym'], '06:00-23:00', '06:00-23:00', '06:00-23:00', '06:00-23:00', '06:00-23:00', '08:00-23:00', '08:00-23:00'),
('Outback Climbing Center', ARRAY['recreation', 'climbing'], '10:00-22:00', '10:00-22:00', '10:00-22:00', '10:00-22:00', '10:00-22:00', '11:00-16:00', '16:00-22:00'),
('Outback Rental Shop', ARRAY['recreation', 'outdoor gear'], '12:00-18:00', '12:00-18:00', '12:00-18:00', '12:00-18:00', '12:00-18:00', 'closed', 'closed'),
('Triton Esports Center', ARRAY['recreation', 'gaming'], '13:00-22:00', '13:00-22:00', '13:00-22:00', '13:00-22:00', '13:00-22:00', '13:00-22:00', '13:00-22:00');

-- Turns the short text form into the JSON the app reads
CREATE OR REPLACE FUNCTION pg_temp.day_hours(day TEXT) RETURNS JSONB LANGUAGE sql AS $$
    SELECT CASE
        WHEN day = 'closed' THEN '{"closed": true}'::jsonb
        WHEN day = '24h' THEN '{"open": "00:00", "close": "00:00", "is24Hours": true}'::jsonb
        WHEN day LIKE '%-24h' THEN jsonb_build_object(
            'open', split_part(day, '-', 1), 'close', '00:00', 'is24Hours', true)
        ELSE jsonb_build_object(
            'open', split_part(day, '-', 1), 'close', split_part(day, '-', 2), 'is24Hours', false)
    END
$$;

CREATE TEMP TABLE seed_rows ON COMMIT DROP AS
SELECT
    name,
    CASE
        WHEN name LIKE 'Geisel Library%' THEN
            'https://images.unsplash.com/photo-1624056502261-4b60bb0ab203?q=80&w=1470&auto=format&fit=crop'
        ELSE 'https://placehold.co/600x400?text=' || replace(replace(name, '&', '%26'), ' ', '+')
    END AS image,
    tags,
    jsonb_build_object(
        'monday', pg_temp.day_hours(mon),
        'tuesday', pg_temp.day_hours(tue),
        'wednesday', pg_temp.day_hours(wed),
        'thursday', pg_temp.day_hours(thu),
        'friday', pg_temp.day_hours(fri),
        'saturday', pg_temp.day_hours(sat),
        'sunday', pg_temp.day_hours(sun)
    ) AS hours
FROM seed_places;

UPDATE places
SET image = seed_rows.image, tags = seed_rows.tags, hours = seed_rows.hours
FROM seed_rows
WHERE places.name = seed_rows.name;

INSERT INTO places (name, image, tags, hours)
SELECT name, image, tags, hours
FROM seed_rows
WHERE NOT EXISTS (SELECT 1 FROM places WHERE places.name = seed_rows.name);

COMMIT;

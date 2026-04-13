CREATE EXTENSION IF NOT EXISTS postgis;
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  city TEXT NOT NULL,
  region TEXT NOT NULL,
  category TEXT NOT NULL,
  rating NUMERIC(2,1) DEFAULT 4.5,
  location GEOGRAPHY(Point, 4326) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
  rating NUMERIC(2,1) CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  location_id UUID REFERENCES locations(id) ON DELETE CASCADE,
  booking_date DATE NOT NULL,
  guests INT NOT NULL CHECK (guests > 0),
  status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS cultural_tips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  category TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS plov_radar (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  region TEXT NOT NULL,
  rating NUMERIC(2,1) CHECK (rating >= 1 AND rating <= 5),
  best_time TEXT NOT NULL,
  avg_wait_mins INT DEFAULT 15,
  location GEOGRAPHY(Point, 4326) NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_locations_geo ON locations USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_plov_geo ON plov_radar USING GIST (location);
CREATE INDEX IF NOT EXISTS idx_reviews_location ON reviews(location_id);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);

INSERT INTO locations (name, description, city, region, category, rating, location)
VALUES
  ('Hazrati Imam Complex', 'Historic mosque and cultural center in Tashkent.', 'Tashkent', 'Tashkent', 'Heritage', 4.7,
   ST_GeogFromText('POINT(69.2401 41.3435)')),
  ('Registan Square', 'Iconic ensemble of madrasahs and architectural landmark.', 'Samarkand', 'Samarkand', 'Heritage', 4.9,
   ST_GeogFromText('POINT(66.9750 39.6541)')),
  ('Ark of Bukhara', 'Ancient citadel with palace courtyards and museums.', 'Bukhara', 'Bukhara', 'Heritage', 4.8,
   ST_GeogFromText('POINT(64.4147 39.7756)'));

INSERT INTO cultural_tips (title, body, category)
VALUES
  ('Greetings', 'A warm handshake is common; use right hand over heart to show respect.', 'Etiquette'),
  ('Dress Code', 'Modest attire is appreciated when visiting religious sites.', 'Etiquette'),
  ('Tea Ritual', 'Green tea is offered first; accept to honor hospitality.', 'Food');

INSERT INTO plov_radar (name, region, rating, best_time, avg_wait_mins, location)
VALUES
  ('Osh Markazi', 'Tashkent', 4.7, '12:00-14:00', 18, ST_GeogFromText('POINT(69.2310 41.3123)')),
  ('Samarkand Plov House', 'Samarkand', 4.8, '11:30-13:30', 12, ST_GeogFromText('POINT(66.9620 39.6600)')),
  ('Bukhara Plov Corner', 'Bukhara', 4.6, '12:00-15:00', 20, ST_GeogFromText('POINT(64.4240 39.7730)'));

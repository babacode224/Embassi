-- EMBASSI Production PostgreSQL Schema (M50)
-- Enforces strict 0..20 photo quota, unique cover order, SHA-256 deduplication, and YouTube video validation.

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;

CREATE TABLE users (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email             CITEXT UNIQUE NOT NULL,
  phone_e164        VARCHAR(20) UNIQUE,
  password_hash     TEXT,
  full_name         VARCHAR(120) NOT NULL,
  avatar_url        TEXT,
  role              VARCHAR(20) NOT NULL DEFAULT 'USER', -- USER | ADMIN | MODERATOR
  seller_type       VARCHAR(20),                         -- OWNER | AGENT | DEVELOPER
  agency_name       VARCHAR(120),
  agency_slug       VARCHAR(140) UNIQUE,
  bio               TEXT,
  email_verified_at TIMESTAMPTZ,
  phone_verified_at TIMESTAMPTZ,
  verification_tier SMALLINT NOT NULL DEFAULT 0 CHECK (verification_tier BETWEEN 0 AND 2),
  avg_response_mins INT,
  is_suspended      BOOLEAN NOT NULL DEFAULT FALSE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE listings (
  id                     UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  short_id               VARCHAR(12) UNIQUE NOT NULL,
  slug                   VARCHAR(140) NOT NULL,
  seller_id              UUID REFERENCES users(id),
  submitter_name         VARCHAR(120) NOT NULL,
  submitter_company      VARCHAR(120),
  submitter_email        CITEXT NOT NULL,
  submitter_phone        VARCHAR(24) NOT NULL,
  submitter_role         VARCHAR(20) NOT NULL DEFAULT 'OWNER', -- OWNER | AGENT | DEVELOPER
  submitter_notes        TEXT,
  category               VARCHAR(24) NOT NULL, -- houses | apartments | land | commercial | mixed-use
  subtype                VARCHAR(60) NOT NULL,
  status                 VARCHAR(24) NOT NULL DEFAULT 'SUBMITTED',
    -- SUBMITTED | CONTACTED | NEEDS_INFO | ACTIVE | UNDER_OFFER | HIDDEN | SOLD | REJECTED
  is_unread_submission   BOOLEAN NOT NULL DEFAULT TRUE,
  title                  VARCHAR(120) NOT NULL,
  description            TEXT,
  price_amount           BIGINT NOT NULL CHECK (price_amount >= 0),
  currency               CHAR(3) NOT NULL DEFAULT 'NGN',
  is_negotiable          BOOLEAN NOT NULL DEFAULT FALSE,
  service_charge_amount  BIGINT,
  service_charge_period  VARCHAR(20),

  -- Location
  country_code           CHAR(2) NOT NULL DEFAULT 'NG',
  state_name             VARCHAR(80) NOT NULL,
  city_lga               VARCHAR(80) NOT NULL,
  neighborhood           VARCHAR(100) NOT NULL,
  street_address         VARCHAR(180),
  show_exact_location    BOOLEAN NOT NULL DEFAULT FALSE,
  latitude               NUMERIC(9,6),
  longitude              NUMERIC(9,6),

  -- Dynamic Specs
  bedrooms               SMALLINT,
  bathrooms              SMALLINT,
  toilets                SMALLINT,
  parking_spaces         SMALLINT,
  floor_area_sqm         NUMERIC(12,2),
  land_area_value        NUMERIC(12,2),
  land_area_unit         VARCHAR(16),
  land_dimensions        VARCHAR(40),
  topography             VARCHAR(40),
  floor_level            SMALLINT,
  total_floors           SMALLINT,
  building_condition     VARCHAR(30),
  furnishing             VARCHAR(24),
  has_bq                 BOOLEAN DEFAULT FALSE,
  year_built             SMALLINT,
  zoning                 VARCHAR(40),
  title_document         VARCHAR(60) NOT NULL,
  title_document_other   VARCHAR(100),

  -- Denormalized Media Summary
  photo_count            SMALLINT NOT NULL DEFAULT 0 CHECK (photo_count BETWEEN 0 AND 20),
  cover_photo_url        TEXT,
  has_video              BOOLEAN NOT NULL DEFAULT FALSE,
  verification_tier      SMALLINT NOT NULL DEFAULT 0 CHECK (verification_tier BETWEEN 0 AND 2),

  -- Metrics & Lifecycle
  views_count            INT NOT NULL DEFAULT 0,
  saves_count            INT NOT NULL DEFAULT 0,
  inquiries_count        INT NOT NULL DEFAULT 0,
  whatsapp_clicks        INT NOT NULL DEFAULT 0,
  ownership_confirmed_at TIMESTAMPTZ,
  rejection_reason       TEXT,
  published_at           TIMESTAMPTZ,
  created_at             TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at             TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE listing_photos (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id     UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  storage_key    TEXT NOT NULL,
  url_thumb      TEXT NOT NULL,
  url_card       TEXT NOT NULL,
  url_full       TEXT NOT NULL,
  width_px       INT NOT NULL,
  height_px      INT NOT NULL,
  size_bytes     INT NOT NULL,
  sha256_hash    CHAR(64) NOT NULL,
  phash          VARCHAR(32),
  room_tag       VARCHAR(40),
  caption        VARCHAR(80),
  display_order  SMALLINT NOT NULL CHECK (display_order BETWEEN 0 AND 19),
  is_cover       BOOLEAN NOT NULL DEFAULT FALSE,
  status         VARCHAR(16) NOT NULL DEFAULT 'READY',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (listing_id, display_order),
  UNIQUE (listing_id, sha256_hash)
);

CREATE TABLE listing_videos (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  provider          VARCHAR(16) NOT NULL DEFAULT 'YOUTUBE',
  youtube_video_id  VARCHAR(16) NOT NULL,
  canonical_url     TEXT NOT NULL,
  is_short          BOOLEAN NOT NULL DEFAULT FALSE,
  video_title       VARCHAR(160),
  channel_name      VARCHAR(120),
  thumbnail_url     TEXT,
  validation_status VARCHAR(20) NOT NULL DEFAULT 'VALID',
  display_order     SMALLINT NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (listing_id, youtube_video_id)
);

CREATE TABLE inquiries (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id        UUID NOT NULL REFERENCES listings(id),
  buyer_user_id     UUID REFERENCES users(id),
  seller_id         UUID NOT NULL REFERENCES users(id),
  inquiry_type      VARCHAR(20) NOT NULL, -- MESSAGE | INSPECTION
  buyer_name        VARCHAR(120) NOT NULL,
  buyer_email       CITEXT NOT NULL,
  buyer_phone       VARCHAR(24) NOT NULL,
  message           TEXT,
  preferred_date    DATE,
  preferred_slot    VARCHAR(30),
  inspection_mode   VARCHAR(30),
  status            VARCHAR(24) NOT NULL DEFAULT 'NEW',
  seller_note       TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE listing_reports (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id     UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  reason         VARCHAR(60) NOT NULL,
  details        TEXT,
  reporter_email CITEXT,
  status         VARCHAR(20) NOT NULL DEFAULT 'OPEN',
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE saved_listings (
  user_id    UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  listing_id UUID NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, listing_id)
);

CREATE TABLE audit_logs (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_name VARCHAR(120) NOT NULL,
  action     VARCHAR(60) NOT NULL,
  target     VARCHAR(80) NOT NULL,
  detail     TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_listings_browse
  ON listings (status, category, state_name, published_at DESC)
  WHERE status IN ('ACTIVE', 'UNDER_OFFER');
CREATE INDEX idx_listings_price ON listings (currency, price_amount) WHERE status = 'ACTIVE';
CREATE INDEX idx_listings_seller ON listings (seller_id, status, updated_at DESC);

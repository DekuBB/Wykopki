CREATE TABLE IF NOT EXISTS bot_users (
  id serial PRIMARY KEY,
  telegram_id text NOT NULL UNIQUE,
  username text,
  first_name text,
  balance numeric(10, 2) NOT NULL DEFAULT 0,
  discount_percent numeric(5, 2) NOT NULL DEFAULT 0,
  bonuses numeric(10, 2) NOT NULL DEFAULT 0,
  purchase_count integer NOT NULL DEFAULT 0,
  referral_code text NOT NULL,
  referred_by_id integer,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cities (
  id serial PRIMARY KEY,
  name text NOT NULL,
  emoji text,
  image_url text,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS districts (
  id serial PRIMARY KEY,
  city_id integer NOT NULL,
  name text NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id serial PRIMARY KEY,
  city_id integer NOT NULL,
  name text NOT NULL,
  emoji text,
  price_pln numeric(10, 2) NOT NULL,
  weight_grams numeric(10, 2),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id serial PRIMARY KEY,
  user_id integer NOT NULL,
  telegram_id text NOT NULL,
  city_id integer NOT NULL,
  city_name text NOT NULL,
  product_id integer NOT NULL,
  product_name text NOT NULL,
  district_id integer NOT NULL,
  district_name text NOT NULL,
  amount_pln numeric(10, 2) NOT NULL,
  payment_method text NOT NULL,
  payment_status text NOT NULL DEFAULT 'unpaid',
  paid_at timestamptz,
  status text NOT NULL DEFAULT 'pending',
  fulfillment_photo_path text,
  fulfillment_gps text,
  fulfillment_note text,
  fulfilled_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bot_settings (
  id serial PRIMARY KEY,
  bot_token text,
  admin_telegram_id text,
  welcome_message text,
  operator_username text,
  rules_text text,
  webhook_url text,
  order_confirmation_message text,
  bonus_exchange_rate integer DEFAULT 10,
  min_purchase_amount integer DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_photos (
  id serial PRIMARY KEY,
  product_id integer NOT NULL,
  object_path text NOT NULL,
  caption text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS coupons (
  id serial PRIMARY KEY,
  code text NOT NULL UNIQUE,
  value_pln numeric(10, 2) NOT NULL,
  max_uses integer NOT NULL DEFAULT 1,
  used_count integer NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bot_sessions (
  telegram_id text PRIMARY KEY,
  state jsonb NOT NULL
);

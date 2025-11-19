-- Market Data and Trading
CREATE TABLE IF NOT EXISTS market_pairs (
  id SERIAL PRIMARY KEY,
  base_token_id INTEGER REFERENCES tokens(id),
  quote_token_id INTEGER REFERENCES tokens(id),
  exchange VARCHAR(100),
  pair_symbol VARCHAR(50),
  current_price DECIMAL(20, 8),
  price_24h_high DECIMAL(20, 8),
  price_24h_low DECIMAL(20, 8),
  volume_24h_base DECIMAL(30, 8),
  volume_24h_usd DECIMAL(30, 2),
  price_change_24h DECIMAL(10, 4),
  last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(base_token_id, quote_token_id, exchange)
);

CREATE TABLE IF NOT EXISTS candlestick_data (
  id SERIAL PRIMARY KEY,
  pair_id INTEGER REFERENCES market_pairs(id) ON DELETE CASCADE,
  time_period VARCHAR(20),
  open_price DECIMAL(20, 8),
  high_price DECIMAL(20, 8),
  low_price DECIMAL(20, 8),
  close_price DECIMAL(20, 8),
  volume DECIMAL(30, 8),
  volume_usd DECIMAL(30, 2),
  timestamp TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(pair_id, time_period, timestamp)
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  pair_id INTEGER REFERENCES market_pairs(id),
  order_type VARCHAR(50),
  side VARCHAR(10),
  quantity DECIMAL(30, 8),
  price DECIMAL(20, 8),
  status VARCHAR(50) DEFAULT 'open',
  filled_quantity DECIMAL(30, 8) DEFAULT 0,
  average_fill_price DECIMAL(20, 8),
  stop_loss_price DECIMAL(20, 8),
  take_profit_price DECIMAL(20, 8),
  leverage DECIMAL(5, 2) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_candlestick_pair ON candlestick_data(pair_id);

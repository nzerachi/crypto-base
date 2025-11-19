-- Networks and Tokens
CREATE TABLE IF NOT EXISTS networks (
  id SERIAL PRIMARY KEY,
  network_id VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  chain_id INTEGER UNIQUE NOT NULL,
  rpc_url TEXT NOT NULL,
  explorer_url TEXT NOT NULL,
  native_token VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS tokens (
  id SERIAL PRIMARY KEY,
  network_id INTEGER REFERENCES networks(id) ON DELETE CASCADE,
  symbol VARCHAR(20) NOT NULL,
  name VARCHAR(255) NOT NULL,
  contract_address VARCHAR(255),
  decimals INTEGER DEFAULT 18,
  logo_url TEXT,
  price_usd DECIMAL(20, 8),
  price_updated_at TIMESTAMP,
  market_cap_usd DECIMAL(30, 2),
  volume_24h_usd DECIMAL(30, 2),
  price_change_24h DECIMAL(10, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(network_id, contract_address)
);

CREATE INDEX idx_tokens_network ON tokens(network_id);
CREATE INDEX idx_tokens_symbol ON tokens(symbol);

-- Transactions and Trading
CREATE TABLE IF NOT EXISTS transaction_types (
  id SERIAL PRIMARY KEY,
  type_name VARCHAR(50) UNIQUE NOT NULL,
  description TEXT
);

INSERT INTO transaction_types (type_name, description) VALUES
  ('deposit', 'Fund deposit from external source'),
  ('withdrawal', 'Fund withdrawal to external source'),
  ('buy', 'Token purchase/swap'),
  ('sell', 'Token sale/swap'),
  ('yield_earned', 'Yield farming rewards'),
  ('staking_reward', 'Staking rewards'),
  ('transfer_in', 'Incoming transfer'),
  ('transfer_out', 'Outgoing transfer'),
  ('vault_deposit', 'Yield vault deposit'),
  ('vault_withdrawal', 'Yield vault withdrawal')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS transactions (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  portfolio_id INTEGER REFERENCES user_portfolios(id) ON DELETE CASCADE,
  transaction_type_id INTEGER REFERENCES transaction_types(id),
  from_token_id INTEGER REFERENCES tokens(id),
  to_token_id INTEGER REFERENCES tokens(id),
  from_amount DECIMAL(30, 8),
  to_amount DECIMAL(30, 8),
  from_value_usd DECIMAL(20, 2),
  to_value_usd DECIMAL(20, 2),
  fee_usd DECIMAL(20, 8),
  gas_fee_usd DECIMAL(20, 8),
  tx_hash VARCHAR(255),
  status VARCHAR(50) DEFAULT 'completed',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_transactions_user ON transactions(user_id);
CREATE INDEX idx_transactions_portfolio ON transactions(portfolio_id);
CREATE INDEX idx_transactions_created ON transactions(created_at DESC);

-- Payment Methods and Funding
CREATE TABLE IF NOT EXISTS payment_method_types (
  id SERIAL PRIMARY KEY,
  method_type VARCHAR(50) UNIQUE NOT NULL
);

INSERT INTO payment_method_types (method_type) VALUES
  ('credit_card'),
  ('debit_card'),
  ('bank_transfer'),
  ('wallet'),
  ('crypto_transfer')
ON CONFLICT DO NOTHING;

CREATE TABLE IF NOT EXISTS payment_methods (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  method_type_id INTEGER REFERENCES payment_method_types(id),
  method_identifier VARCHAR(255),
  is_default BOOLEAN DEFAULT FALSE,
  is_verified BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS funding_history (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  transaction_id INTEGER REFERENCES transactions(id),
  payment_method_id INTEGER REFERENCES payment_methods(id),
  amount_usd DECIMAL(20, 2),
  transaction_status VARCHAR(50) DEFAULT 'pending',
  confirmed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_funding_user ON funding_history(user_id);
CREATE INDEX idx_funding_status ON funding_history(transaction_status);

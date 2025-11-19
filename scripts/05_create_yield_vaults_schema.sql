-- Yield Vaults
CREATE TABLE IF NOT EXISTS yield_vaults (
  id SERIAL PRIMARY KEY,
  vault_name VARCHAR(255) NOT NULL,
  protocol_name VARCHAR(100),
  underlying_token_id INTEGER REFERENCES tokens(id),
  current_apy DECIMAL(8, 4),
  tvl_usd DECIMAL(30, 2),
  risk_level VARCHAR(20),
  strategy_description TEXT,
  timelock_period VARCHAR(50),
  min_deposit DECIMAL(30, 8),
  capacity_percentage DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS vault_positions (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  vault_id INTEGER REFERENCES yield_vaults(id) ON DELETE CASCADE,
  deposited_amount DECIMAL(30, 8),
  deposited_value_usd DECIMAL(20, 2),
  current_value_usd DECIMAL(20, 2),
  total_earned_usd DECIMAL(20, 2) DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active',
  entry_date TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_vault_positions_user ON vault_positions(user_id);
CREATE INDEX idx_vault_positions_vault ON vault_positions(vault_id);

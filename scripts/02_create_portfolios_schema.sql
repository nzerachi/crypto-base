-- User Portfolios and Balances
CREATE TABLE IF NOT EXISTS user_portfolios (
  id SERIAL PRIMARY KEY,
  user_id VARCHAR(255) NOT NULL,
  network_id INTEGER REFERENCES networks(id) ON DELETE CASCADE,
  total_balance_usd DECIMAL(20, 2) DEFAULT 0,
  total_deposits_usd DECIMAL(20, 2) DEFAULT 0,
  accrued_yield_usd DECIMAL(20, 2) DEFAULT 0,
  unrealized_pnl_usd DECIMAL(20, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, network_id)
);

CREATE TABLE IF NOT EXISTS token_balances (
  id SERIAL PRIMARY KEY,
  portfolio_id INTEGER REFERENCES user_portfolios(id) ON DELETE CASCADE,
  token_id INTEGER REFERENCES tokens(id) ON DELETE CASCADE,
  balance DECIMAL(30, 8) DEFAULT 0,
  balance_usd DECIMAL(20, 2) DEFAULT 0,
  percentage_of_portfolio DECIMAL(5, 2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(portfolio_id, token_id)
);

CREATE INDEX idx_balances_portfolio ON token_balances(portfolio_id);
CREATE INDEX idx_balances_token ON token_balances(token_id);

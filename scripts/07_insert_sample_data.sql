-- Insert sample networks
INSERT INTO networks (network_id, name, chain_id, rpc_url, explorer_url, native_token) VALUES
  ('ethereum', 'Ethereum Mainnet', 1, 'https://eth-mainnet.g.alchemy.com/v2/demo', 'https://etherscan.io', 'ETH'),
  ('polygon', 'Polygon Network', 137, 'https://polygon-mainnet.g.alchemy.com/v2/demo', 'https://polygonscan.com', 'MATIC'),
  ('bsc', 'Binance Smart Chain', 56, 'https://bsc-dataseed.binance.org', 'https://bscscan.com', 'BNB'),
  ('arbitrum', 'Arbitrum One', 42161, 'https://arb1.arbitrum.io/rpc', 'https://arbiscan.io', 'ETH'),
  ('optimism', 'Optimism', 10, 'https://mainnet.optimism.io', 'https://optimistic.etherscan.io', 'ETH'),
  ('avalanche', 'Avalanche C-Chain', 43114, 'https://api.avax.network/ext/bc/C/rpc', 'https://snowtrace.io', 'AVAX')
ON CONFLICT (network_id) DO NOTHING;

-- Insert sample tokens for Ethereum
INSERT INTO tokens (network_id, symbol, name, contract_address, decimals, price_usd, market_cap_usd, volume_24h_usd, price_change_24h) VALUES
  ((SELECT id FROM networks WHERE network_id = 'ethereum'), 'ETH', 'Ethereum', '0x0000000000000000000000000000000000000000', 18, 2450.50, 294600000000, 15200000000, 2.35),
  ((SELECT id FROM networks WHERE network_id = 'ethereum'), 'USDC', 'USD Coin', '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', 6, 1.00, 33000000000, 4200000000, 0.01),
  ((SELECT id FROM networks WHERE network_id = 'ethereum'), 'USDT', 'Tether USD', '0xdAC17F958D2ee523a2206206994597C13D831ec7', 6, 1.00, 91000000000, 38000000000, 0.02),
  ((SELECT id FROM networks WHERE network_id = 'ethereum'), 'DAI', 'Dai Stablecoin', '0x6B175474E89094C44Da98b954EedeAC495271d0F', 18, 1.00, 5500000000, 180000000, -0.01),
  ((SELECT id FROM networks WHERE network_id = 'ethereum'), 'WBTC', 'Wrapped Bitcoin', '0x2260FAC5E5542a773Aa44fBCfeDd86b8E8c08b7f', 8, 41250.75, 27500000000, 800000000, 1.25)
ON CONFLICT DO NOTHING;

-- Insert sample market pairs
INSERT INTO market_pairs (base_token_id, quote_token_id, exchange, pair_symbol, current_price, price_24h_high, price_24h_low, volume_24h_usd, price_change_24h)
SELECT 
  (SELECT id FROM tokens WHERE symbol = 'ETH' AND network_id = (SELECT id FROM networks WHERE network_id = 'ethereum')) as base_token_id,
  (SELECT id FROM tokens WHERE symbol = 'USDC' AND network_id = (SELECT id FROM networks WHERE network_id = 'ethereum')) as quote_token_id,
  'Uniswap',
  'ETH/USDC',
  2450.50,
  2520.00,
  2380.25,
  15200000000,
  2.35
WHERE NOT EXISTS (
  SELECT 1 FROM market_pairs WHERE exchange = 'Uniswap' AND 
  base_token_id = (SELECT id FROM tokens WHERE symbol = 'ETH' AND network_id = (SELECT id FROM networks WHERE network_id = 'ethereum'))
);

-- Insert sample candlestick data (1D candles)
INSERT INTO candlestick_data (pair_id, time_period, open_price, high_price, low_price, close_price, volume_usd, timestamp)
SELECT 
  id,
  '1D',
  2400.00,
  2520.00,
  2380.25,
  2450.50,
  15200000000,
  NOW() - INTERVAL '1 day'
FROM market_pairs WHERE pair_symbol = 'ETH/USDC'
ON CONFLICT DO NOTHING;

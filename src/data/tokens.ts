export interface Token {
  symbol: string;
  name: string;
  icon: string;
  address: string;
  decimals: number;
  balance?: string;
}

// Token list for ZenChain DEX
export const TOKENS: Token[] = [
  {
    symbol: 'ZTC',
    name: 'ZenChain Token',
    icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0x0000000000000000000000000000000000000000/logo.png',
    address: '0x0000000000000000000000000000000000000000', // Native token
    decimals: 18,
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/bitcoin/info/logo.png',
    address: '0x1234567890123456789012345678901234567890', // Placeholder address
    decimals: 8,
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png',
    address: '0x2345678901234567890123456789012345678901', // Placeholder address
    decimals: 18,
  },
  {
    symbol: 'USDT',
    name: 'Tether USD',
    icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xdAC17F958D2ee523a2206206994597C13D831ec7/logo.png',
    address: '0x3456789012345678901234567890123456789012', // Placeholder address
    decimals: 6,
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/assets/0xA0b86a33E6417c8cC73fA0E77Ee9e3a8E2cAfC2a/logo.png',
    address: '0x4567890123456789012345678901234567890123', // Placeholder address
    decimals: 6,
  },
  {
    symbol: 'POL',
    name: 'Polygon',
    icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/polygon/info/logo.png',
    address: '0x5678901234567890123456789012345678901234', // Placeholder address
    decimals: 18,
  },
];

// Get token by symbol
export const getTokenBySymbol = (symbol: string): Token | undefined => {
  return TOKENS.find(token => token.symbol.toLowerCase() === symbol.toLowerCase());
};

// Get token by address
export const getTokenByAddress = (address: string): Token | undefined => {
  return TOKENS.find(token => token.address.toLowerCase() === address.toLowerCase());
};
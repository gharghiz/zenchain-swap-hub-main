import React from 'react';
import { X, Search } from 'lucide-react';

interface Token {
  symbol: string;
  name: string;
  icon: string;
  address: string;
  decimals: number;
}

interface TokenModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectToken: (token: Token) => void;
  tokens: Token[];
}

const TokenModal: React.FC<TokenModalProps> = ({ isOpen, onClose, onSelectToken, tokens }) => {
  const [searchTerm, setSearchTerm] = React.useState('');

  const filteredTokens = tokens.filter(token =>
    token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md mx-4 card-elevated rounded-2xl p-6 max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold">Select Token</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted" />
          <input
            type="text"
            placeholder="Search tokens..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-input border border-input-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        
        <div className="flex-1 overflow-y-auto space-y-2">
          {filteredTokens.map((token) => (
            <button
              key={token.symbol}
              onClick={() => {
                onSelectToken(token);
                onClose();
              }}
              className="w-full p-3 flex items-center gap-3 hover:bg-secondary/50 rounded-lg transition-colors"
            >
              <img src={token.icon} alt={token.symbol} className="w-8 h-8 rounded-full" />
              <div className="text-left">
                <div className="font-medium">{token.symbol}</div>
                <div className="text-sm text-muted">{token.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TokenModal;
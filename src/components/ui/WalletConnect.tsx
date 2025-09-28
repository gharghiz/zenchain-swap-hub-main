import React, { useState, useEffect } from 'react';
import { Wallet, ExternalLink, Copy, Check } from 'lucide-react';

interface WalletConnectProps {
  onConnect: (address: string, balance: string) => void;
  onDisconnect: () => void;
  isConnected: boolean;
  address?: string;
  balance?: string;
}

const WalletConnect: React.FC<WalletConnectProps> = ({
  onConnect,
  onDisconnect,
  isConnected,
  address,
  balance
}) => {
  const [copied, setCopied] = useState(false);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleCopy = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-3">
        <div className="bg-surface rounded-lg px-4 py-2 border border-card-border">
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-muted">Balance:</span>
            <span className="font-medium">{balance} ZTC</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-surface rounded-lg px-4 py-2 border border-card-border">
          <Wallet className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm">{formatAddress(address)}</span>
          <button
            onClick={handleCopy}
            className="p-1 hover:bg-secondary rounded transition-colors"
          >
            {copied ? (
              <Check className="w-3 h-3 text-success" />
            ) : (
              <Copy className="w-3 h-3 text-muted" />
            )}
          </button>
          <button
            onClick={onDisconnect}
            className="ml-2 px-2 py-1 text-xs bg-destructive/20 text-destructive rounded hover:bg-destructive/30 transition-colors"
          >
            Disconnect
          </button>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => onConnect('', '')}
      className="flex items-center gap-2 px-6 py-3 bg-gradient-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity glow"
    >
      <Wallet className="w-5 h-5" />
      Connect Wallet
    </button>
  );
};

export default WalletConnect;
import React from 'react';
import { Twitter, MessageCircle } from 'lucide-react';
import WalletConnect from './ui/WalletConnect';
import zenchainLogo from '@/assets/zenchain-logo.png';

interface HeaderProps {
  isWalletConnected: boolean;
  walletAddress?: string;
  walletBalance?: string;
  onConnectWallet: () => void;
  onDisconnectWallet: () => void;
}

const Header: React.FC<HeaderProps> = ({
  isWalletConnected,
  walletAddress,
  walletBalance,
  onConnectWallet,
  onDisconnectWallet
}) => {
  return (
    <header className="w-full border-b border-card-border bg-surface/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <img 
              src={zenchainLogo} 
              alt="ZenChain" 
              className="w-10 h-10 rounded-lg"
            />
            <div>
              <h1 className="text-xl font-bold gradient-text">ZenChain</h1>
              <p className="text-sm text-muted">Decentralized Exchange</p>
            </div>
          </div>
          
          {/* Navigation and Social Links */}
          <div className="flex items-center gap-4">
            {/* Social Links */}
            <div className="flex items-center gap-2">
              <a
                href="https://twitter.com/zenchain"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-secondary rounded-lg transition-colors group"
                title="Follow us on Twitter"
              >
                <Twitter className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
              </a>
              <a
                href="https://discord.gg/zenchain"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-secondary rounded-lg transition-colors group"
                title="Join our Discord"
              >
                <MessageCircle className="w-5 h-5 text-muted group-hover:text-primary transition-colors" />
              </a>
            </div>
            
            {/* Wallet Connection */}
            <WalletConnect
              isConnected={isWalletConnected}
              address={walletAddress}
              balance={walletBalance}
              onConnect={onConnectWallet}
              onDisconnect={onDisconnectWallet}
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
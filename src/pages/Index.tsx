import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { ethers } from 'ethers';
import Header from '@/components/Header';
import SwapCard from '@/components/ui/SwapCard';
import StatusDisplay from '@/components/StatusDisplay';
import { useWallet } from '@/hooks/useWallet';
import { TOKENS, type Token } from '@/data/tokens';

const Index = () => {
  const {
    isConnected,
    address,
    balance,
    provider,
    signer,
    connect,
    disconnect,
    addTokenToWallet,
    getTokenBalance,
  } = useWallet();

  const [tokens, setTokens] = useState<Token[]>(TOKENS);
  const [isSwapping, setIsSwapping] = useState(false);
  const [slippage, setSlippage] = useState(0.5);
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [txHash, setTxHash] = useState('');

  // Update token balances when wallet is connected
  useEffect(() => {
    if (isConnected && address) {
      updateTokenBalances();
    }
  }, [isConnected, address]);

  const updateTokenBalances = async () => {
    if (!provider || !address) return;

    const updatedTokens = await Promise.all(
      tokens.map(async (token) => {
        try {
          let balance = '0';
          if (token.symbol === 'ZTC') {
            // Native token balance
            const bal = await provider.getBalance(address);
            balance = parseFloat(ethers.formatEther(bal)).toFixed(4);
          } else {
            // ERC20 token balance
            balance = await getTokenBalance(token.address, token.decimals);
            balance = parseFloat(balance).toFixed(4);
          }
          return { ...token, balance };
        } catch (error) {
          console.error(`Error getting balance for ${token.symbol}:`, error);
          return { ...token, balance: '0' };
        }
      })
    );

    setTokens(updatedTokens);
  };

  const handleConnectWallet = async () => {
    try {
      await connect();
      toast.success('Wallet connected successfully!');
    } catch (error) {
      toast.error('Failed to connect wallet. Please try again.');
    }
  };

  const handleDisconnectWallet = () => {
    disconnect();
    setTokens(TOKENS); // Reset balances
    toast.info('Wallet disconnected');
  };

  const handleSwap = async (fromToken: Token, toToken: Token, fromAmount: string) => {
    if (!signer || !isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    setIsSwapping(true);
    setStatus('pending');
    setStatusMessage(`Swapping ${fromAmount} ${fromToken.symbol} for ${toToken.symbol}...`);

    try {
      // Simulate swap transaction (replace with actual DEX contract interaction)
      toast.info('Simulating swap transaction...');
      
      // For demo purposes, we'll simulate a transaction
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Simulate success
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);
      setTxHash(mockTxHash);
      setStatus('success');
      setStatusMessage(`Successfully swapped ${fromAmount} ${fromToken.symbol} for ${toToken.symbol}`);
      
      toast.success('Swap completed successfully!');
      
      // Update balances
      setTimeout(updateTokenBalances, 1000);
      
    } catch (error: any) {
      console.error('Swap error:', error);
      setStatus('error');
      setStatusMessage(error.message || 'Swap failed. Please try again.');
      toast.error('Swap failed. Please try again.');
    } finally {
      setIsSwapping(false);
    }
  };

  const handleApprove = async (token: Token, amount: string) => {
    if (!signer || !isConnected) {
      toast.error('Please connect your wallet first');
      return;
    }

    try {
      toast.info(`Approving ${amount} ${token.symbol}...`);
      
      // Add token to wallet for easy access
      await addTokenToWallet(token.address, token.symbol, token.decimals, token.icon);
      
      toast.success(`${token.symbol} added to wallet!`);
    } catch (error: any) {
      console.error('Approve error:', error);
      toast.error('Failed to add token to wallet');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        isWalletConnected={isConnected}
        walletAddress={address}
        walletBalance={balance}
        onConnectWallet={handleConnectWallet}
        onDisconnectWallet={handleDisconnectWallet}
      />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Hero Section */}
          <div className="text-center space-y-4 mb-8">
            <h1 className="text-4xl font-bold gradient-text">
              ZenChain DEX
            </h1>
            <p className="text-lg text-muted max-w-md mx-auto">
              Trade crypto seamlessly on ZenChain with the best rates and lowest fees
            </p>
          </div>
          
          {/* Swap Interface */}
          <SwapCard
            tokens={tokens}
            onSwap={handleSwap}
            onApprove={handleApprove}
            isSwapping={isSwapping}
            slippage={slippage}
            setSlippage={setSlippage}
          />
          
          {/* Status Display */}
          <StatusDisplay
            status={status}
            message={statusMessage}
            txHash={txHash}
          />
          
          {/* Network Info */}
          <div className="bg-surface rounded-lg border border-card-border p-4">
            <h3 className="font-semibold mb-2">Network Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted">Network:</span>
                <div className="font-medium">ZenChain Testnet</div>
              </div>
              <div>
                <span className="text-muted">Chain ID:</span>
                <div className="font-medium">8408</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;

import { useState, useEffect } from 'react';
import { ethers } from 'ethers';

// ZenChain Testnet Configuration
const ZENCHAIN_CONFIG = {
  chainId: '0x20D8', // 8408 in hex
  chainName: 'ZenChain Testnet',
  nativeCurrency: {
    name: 'ZTC',
    symbol: 'ZTC',
    decimals: 18,
  },
  rpcUrls: ['https://zenchain-testnet.api.onfinality.io/public'],
  blockExplorerUrls: ['https://zentrace.io'],
};

export const useWallet = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string>('');
  const [balance, setBalance] = useState<string>('0');
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);

  // Check if wallet is already connected
  useEffect(() => {
    checkConnection();
    
    // Listen for account changes
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);
    }
    
    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
        window.ethereum.removeListener('chainChanged', handleChainChanged);
      }
    };
  }, []);

  const checkConnection = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        if (accounts.length > 0) {
          const provider = new ethers.BrowserProvider(window.ethereum);
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          const balance = await provider.getBalance(address);
          
          setProvider(provider);
          setSigner(signer);
          setAddress(address);
          setBalance(ethers.formatEther(balance));
          setIsConnected(true);
          
          // Check if we're on the correct network
          const network = await provider.getNetwork();
          if (network.chainId.toString() !== '8408') {
            await switchToZenChain();
          }
        }
      } catch (error) {
        console.error('Error checking wallet connection:', error);
      }
    }
  };

  const handleAccountsChanged = (accounts: string[]) => {
    if (accounts.length === 0) {
      disconnect();
    } else {
      // Account changed, refresh connection
      checkConnection();
    }
  };

  const handleChainChanged = () => {
    // Reload page when chain changes
    window.location.reload();
  };

  const switchToZenChain = async () => {
    if (!window.ethereum) return;
    
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: ZENCHAIN_CONFIG.chainId }],
      });
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [ZENCHAIN_CONFIG],
          });
        } catch (addError) {
          console.error('Error adding ZenChain network:', addError);
          throw addError;
        }
      } else {
        console.error('Error switching to ZenChain network:', switchError);
        throw switchError;
      }
    }
  };

  const connect = async () => {
    if (!window.ethereum) {
      alert('Please install MetaMask or another Ethereum wallet!');
      return;
    }

    try {
      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      // Switch to ZenChain network
      await switchToZenChain();
      
      // Get balance after switching networks
      const balance = await provider.getBalance(address);
      
      setProvider(provider);
      setSigner(signer);
      setAddress(address);
      setBalance(ethers.formatEther(balance));
      setIsConnected(true);
      
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      if (error.code === 4001) {
        alert('Please connect to MetaMask.');
      } else if (error.code === 4902) {
        alert('Please add ZenChain network to your wallet.');
      } else {
        alert('Error connecting to wallet. Please try again.');
      }
    }
  };

  const disconnect = () => {
    setProvider(null);
    setSigner(null);
    setAddress('');
    setBalance('0');
    setIsConnected(false);
  };

  const addTokenToWallet = async (tokenAddress: string, tokenSymbol: string, tokenDecimals: number, tokenImage?: string) => {
    if (!window.ethereum) return;
    
    try {
      await window.ethereum.request({
        method: 'wallet_watchAsset',
        params: [{
          type: 'ERC20',
          options: {
            address: tokenAddress,
            symbol: tokenSymbol,
            decimals: tokenDecimals,
            image: tokenImage,
          },
        }],
      });
    } catch (error) {
      console.error('Error adding token to wallet:', error);
    }
  };

  const getTokenBalance = async (tokenAddress: string, decimals: number = 18): Promise<string> => {
    if (!provider || !address) return '0';
    
    try {
      const tokenContract = new ethers.Contract(
        tokenAddress,
        ['function balanceOf(address) view returns (uint256)'],
        provider
      );
      
      const balance = await tokenContract.balanceOf(address);
      return ethers.formatUnits(balance, decimals);
    } catch (error) {
      console.error('Error getting token balance:', error);
      return '0';
    }
  };

  return {
    isConnected,
    address,
    balance,
    provider,
    signer,
    connect,
    disconnect,
    addTokenToWallet,
    getTokenBalance,
    switchToZenChain,
  };
};
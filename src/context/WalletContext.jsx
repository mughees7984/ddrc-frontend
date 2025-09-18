import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

const WalletContext = createContext();

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

export const WalletProvider = ({ children }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [account, setAccount] = useState(null);
  const [signer, setSigner] = useState(null);
  const [network, setNetwork] = useState(null);
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState(null);

  // Network configurations
  const networks = {
    ethereum: {
      name: "Ethereum Mainnet",
      chainId: "0x1",
      rpcUrl: "https://mainnet.infura.io/v3/YOUR_INFURA_KEY",
      currency: "ETH",
      explorerUrl: "https://etherscan.io",
      icon: "🔷",
      description: "Production network with real ETH",
    },
    sepolia: {
      name: "Sepolia Testnet",
      chainId: "0xaa36a7",
      rpcUrl: "https://sepolia.infura.io/v3/YOUR_INFURA_KEY",
      currency: "SepoliaETH",
      explorerUrl: "https://sepolia.etherscan.io",
      icon: "🧪",
      description: "Test network for development",
    },
  };

  // Switch or add network to MetaMask
  const switchOrAddNetwork = async (networkKey) => {
    const networkConfig = networks[networkKey];

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: networkConfig.chainId }],
      });
    } catch (switchError) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: networkConfig.chainId,
                chainName: networkConfig.name,
                rpcUrls: [networkConfig.rpcUrl],
                nativeCurrency: {
                  name: networkConfig.currency,
                  symbol: networkConfig.currency,
                  decimals: 18,
                },
                blockExplorerUrls: [networkConfig.explorerUrl],
              },
            ],
          });
        } catch (addError) {
          throw addError;
        }
      } else {
        throw switchError;
      }
    }
  };

  // Connect wallet with selected network
  const connectWallet = async (networkKey = 'sepolia') => {
    if (!window.ethereum) {
      setError("Please install MetaMask!");
      return false;
    }

    try {
      // Switch to selected network first
      await switchOrAddNetwork(networkKey);

      const provider = new ethers.BrowserProvider(window.ethereum);
      const signerInstance = await provider.getSigner();
      const accounts = await window.ethereum.request({
        method: "eth_requestAccounts",
      });

      const networkInfo = await provider.getNetwork();
      const bal = await provider.getBalance(accounts[0]);

      setAccount(accounts[0]);
      setSigner(signerInstance);
      setNetwork(networkInfo);
      setBalance(ethers.formatEther(bal));
      setIsConnected(true);
      setError(null);

      return true;
    } catch (err) {
      console.error("Wallet connection error:", err);
      setError("Failed to connect wallet");
      return false;
    }
  };

  // Disconnect wallet
  const disconnectWallet = () => {
    setIsConnected(false);
    setAccount(null);
    setSigner(null);
    setNetwork(null);
    setBalance(null);
    setError(null);

    // Remove listeners to avoid auto reconnect
    if (window.ethereum && window.ethereum.removeAllListeners) {
      window.ethereum.removeAllListeners("accountsChanged");
      window.ethereum.removeAllListeners("chainChanged");
    }
  };

  // Get current network info
  const getCurrentNetworkInfo = () => {
    if (!network) return null;

    const chainId = `0x${network.chainId.toString(16)}`;
    if (chainId === networks.ethereum.chainId) return networks.ethereum;
    if (chainId === networks.sepolia.chainId) return networks.sepolia;
    return { name: network.name, chainId, currency: "ETH", icon: "⚡" };
  };

  // Format address for display
  const formatAddress = (address) => {
    if (!address) return "";
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  // Check if connected address matches a given address
  const isAddressMatch = (targetAddress) => {
    if (!account || !targetAddress || targetAddress === 'N/A' || targetAddress === '-') {
      return false;
    }
    return account.toLowerCase() === targetAddress.toLowerCase();
  };

  // Listen for account/network changes
  useEffect(() => {
    if (window.ethereum) {
      const handleAccountsChanged = (accounts) => {
        if (accounts.length === 0) {
          disconnectWallet();
        } else if (accounts[0] !== account) {
          // Reconnect with new account
          connectWallet();
        }
      };

      const handleChainChanged = () => {
        // Reconnect when chain changes
        if (isConnected) {
          connectWallet();
        }
      };

      window.ethereum.on('accountsChanged', handleAccountsChanged);
      window.ethereum.on('chainChanged', handleChainChanged);

      return () => {
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
          window.ethereum.removeListener('chainChanged', handleChainChanged);
        }
      };
    }
  }, [account, isConnected]);

  const value = {
    // State
    isConnected,
    account,
    signer,
    network,
    balance,
    error,
    networks,

    // Functions
    connectWallet,
    disconnectWallet,
    getCurrentNetworkInfo,
    formatAddress,
    isAddressMatch,
    switchOrAddNetwork,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
};


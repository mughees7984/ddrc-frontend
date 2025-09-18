import { useState, useEffect } from "react";
import {
  X,
  Wallet,
  AlertCircle,
  Globe,
  ChevronRight,
  Loader2,
  RefreshCw,
  Wifi,
  WifiOff,
  ExternalLink,
} from "lucide-react";
import { useWallet } from "../context/WalletContext";

const WalletConnection = ({ children }) => {
  const [showNetworkModal, setShowNetworkModal] = useState(false);
  const [showWalletInstallModal, setShowWalletInstallModal] = useState(false);
  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionTimeout, setConnectionTimeout] = useState(false);
  const [localError, setLocalError] = useState(null);
  const [walletDetected, setWalletDetected] = useState(false);

  const {
    isConnected,
    account,
    network,
    balance,
    error,
    networks,
    connectWallet,
    disconnectWallet,
    getCurrentNetworkInfo,
    formatAddress,
  } = useWallet();

  // Check if wallet is installed
  useEffect(() => {
    const checkWalletInstallation = () => {
      const isMetaMaskInstalled = typeof window !== 'undefined' && 
        (window.ethereum && window.ethereum.isMetaMask);
      const isCoinbaseInstalled = typeof window !== 'undefined' && 
        (window.ethereum && window.ethereum.isCoinbaseWallet);
      const isWalletConnectAvailable = typeof window !== 'undefined' && 
        window.ethereum;
      
      setWalletDetected(isMetaMaskInstalled || isCoinbaseInstalled || isWalletConnectAvailable);
    };

    checkWalletInstallation();
    
    // Listen for wallet installation
    const handleEthereumChanged = () => {
      checkWalletInstallation();
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('ethereum#initialized', handleEthereumChanged);
      
      // Cleanup
      return () => {
        window.removeEventListener('ethereum#initialized', handleEthereumChanged);
      };
    }
  }, []);

  // Auto-clear local errors after 5 seconds
  useEffect(() => {
    if (localError) {
      const timer = setTimeout(() => {
        setLocalError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [localError]);

  // Handle network selection and connection with timeout
  const handleNetworkSelection = async (networkKey) => {
    setSelectedNetwork(networkKey);
    setIsConnecting(true);
    setConnectionTimeout(false);
    setLocalError(null);

    // Set a timeout for connection
    const timeoutId = setTimeout(() => {
      setConnectionTimeout(true);
      setLocalError(
        "Connection is taking longer than expected. Please check MetaMask and try again."
      );
    }, 15000); // 15 second timeout

    try {
      await connectWallet(networkKey);
      setShowNetworkModal(false);
      setLocalError(null);
    } catch (err) {
      console.error("Connection failed:", err);
      setLocalError(
        err.message.includes("rejected")
          ? "Connection was rejected by user"
          : err.message.includes("timeout")
          ? "Connection timed out. Please check your internet connection and try again."
          : `Connection failed: ${err.message}`
      );
    } finally {
      clearTimeout(timeoutId);
      setIsConnecting(false);
      setSelectedNetwork(null);
      setConnectionTimeout(false);
    }
  };

  // Show network selection modal or disconnect
  const handleConnectWallet = () => {
    if (isConnected) {
      disconnectWallet();
    } else {
      // Check if wallet is installed before showing network modal
      if (!walletDetected) {
        setShowWalletInstallModal(true);
      } else {
        setLocalError(null);
        setShowNetworkModal(true);
      }
    }
  };

  // Retry connection function
  const handleRetryConnection = () => {
    setLocalError(null);
    if (selectedNetwork) {
      handleNetworkSelection(selectedNetwork);
    }
  };

  // Get current error (local or from wallet context)
  const currentError = localError || error;

  return (
    <>
      {/* Wallet Not Installed Prompt */}
      {showWalletInstallModal && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 max-w-sm w-full mx-4">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 rounded-xl blur opacity-50"></div>
            
            <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-xl p-4 border border-yellow-600/30">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-yellow-400" />
                  <h3 className="text-white font-semibold text-sm">
                    No Wallet Detected
                  </h3>
                </div>
                <button
                  onClick={() => setShowWalletInstallModal(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <p className="text-gray-300 text-sm mb-3">
                Please install a crypto wallet to connect
              </p>
              
              <div className="flex items-center space-x-2">
                <a
                  href="https://metamask.io/download/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-yellow-500 hover:bg-yellow-400 text-black px-3 py-2 rounded-lg font-semibold text-sm transition-colors flex-1 justify-center"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Get Wallet</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
              
              <p className="text-gray-400 text-xs mt-2 text-center">
                Install any Web3 wallet and refresh the page
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Network Selection Modal */}
      {showNetworkModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative max-w-md w-full">
            {/* Modal Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-600 via-yellow-500 to-yellow-600 rounded-3xl blur opacity-50"></div>

            <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl p-6 sm:p-8 border border-yellow-600/30">
              {/* Modal Header */}
              <div className="flex items-center justify-between mb-6 sm:mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl sm:rounded-2xl flex items-center justify-center">
                    <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Select Network
                    </h3>
                    <p className="text-gray-400 text-sm sm:text-base">
                      Choose your preferred blockchain
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowNetworkModal(false);
                    setLocalError(null);
                    setIsConnecting(false);
                    setSelectedNetwork(null);
                  }}
                  className="w-8 h-8 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center transition-colors"
                  disabled={isConnecting && !connectionTimeout}
                >
                  <X className="w-5 h-5 text-gray-300" />
                </button>
              </div>

              {/* Connection Status */}
              {isConnecting && (
                <div className="mb-4 p-3 bg-blue-900/20 border border-blue-600/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    {connectionTimeout ? (
                      <WifiOff className="w-5 h-5 text-orange-400" />
                    ) : (
                      <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                    )}
                    <div className="flex-1">
                      <p className="text-white text-sm font-semibold">
                        {connectionTimeout
                          ? "Connection Slow"
                          : "Connecting..."}
                      </p>
                      <p className="text-gray-400 text-xs">
                        {connectionTimeout
                          ? "This is taking longer than usual. Please check MetaMask."
                          : `Attempting to connect to ${
                              networks[selectedNetwork]?.name || "network"
                            }`}
                      </p>
                    </div>
                    {connectionTimeout && (
                      <button
                        onClick={handleRetryConnection}
                        className="bg-orange-600 hover:bg-orange-500 text-white px-3 py-1 rounded text-xs transition-colors flex items-center space-x-1"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Error Display */}
              {currentError && (
                <div className="mb-4 p-3 bg-red-900/20 border border-red-600/30 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 flex-1">
                      <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                      <p className="text-red-200 text-sm">{currentError}</p>
                    </div>
                    <button
                      onClick={() => setLocalError(null)}
                      className="text-red-400 hover:text-red-300 ml-2 flex-shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Network Options */}
              <div className="space-y-4">
                {Object.entries(networks).map(([key, networkInfo]) => (
                  <div
                    key={key}
                    onClick={() => !isConnecting && handleNetworkSelection(key)}
                    className={`group relative cursor-pointer transition-all duration-300 ${
                      isConnecting ? "opacity-50 pointer-events-none" : ""
                    }`}
                  >
                    {/* Network Card Glow */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600/0 via-yellow-500/0 to-yellow-600/0 group-hover:from-yellow-600/50 group-hover:via-yellow-500/30 group-hover:to-yellow-600/50 rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>

                    <div
                      className={`relative bg-gray-800/50 border rounded-2xl p-4 sm:p-6 transition-all duration-300 ${
                        selectedNetwork === key
                          ? "border-yellow-500/50 bg-yellow-900/10"
                          : "border-gray-600 group-hover:border-yellow-500/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                          <div className="text-2xl sm:text-3xl flex-shrink-0">
                            {networkInfo.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-white font-bold text-base sm:text-lg truncate">
                              {networkInfo.name}
                            </h4>
                            <p className="text-gray-400 text-xs sm:text-sm line-clamp-2">
                              {networkInfo.description}
                            </p>
                            <p className="text-yellow-400 text-xs font-mono mt-1">
                              Currency: {networkInfo.currency}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center flex-shrink-0 ml-2">
                          {selectedNetwork === key && isConnecting ? (
                            <Loader2 className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-500 animate-spin" />
                          ) : (
                            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 group-hover:text-yellow-400 group-hover:translate-x-1 transition-all duration-300" />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Modal Footer */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-gray-400 text-xs sm:text-sm">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Make sure MetaMask is installed and unlocked</span>
                  </div>
                  {isConnected && (
                    <div className="flex items-center space-x-1 text-green-400 text-xs">
                      <Wifi className="w-3 h-3" />
                      <span>Connected</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Error Notification */}
      {currentError && !showNetworkModal && !showWalletInstallModal && (
        <div className="fixed top-4 right-4 z-40 bg-red-500/20 border border-red-500/50 rounded-xl p-4 flex items-center justify-between max-w-sm">
          <div className="flex items-center space-x-3 min-w-0 flex-1">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <span className="text-red-300 text-sm">{currentError}</span>
          </div>
          <button
            onClick={() => setLocalError(null)}
            className="text-red-400 hover:text-red-300 text-xl font-bold ml-2 flex-shrink-0 w-6 h-6 flex items-center justify-center"
          >
            ×
          </button>
        </div>
      )}

      {/* Render children component with wallet connection functionality */}
      {children({
        handleConnectWallet,
        isConnecting,
        isConnected,
        account,
        formatAddress,
        getCurrentNetworkInfo,
        balance
      })}
    </>
  );
};

export default WalletConnection;
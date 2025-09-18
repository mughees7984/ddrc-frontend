import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Wallet, CheckCircle, Loader2 } from "lucide-react";
import WalletConnection from "./WalletConnection";


const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <WalletConnection>
     
      {({
        handleConnectWallet,
        isConnecting,
        isConnected,
        account,
        formatAddress,
        getCurrentNetworkInfo,
        balance,
      }) => (
        <header className="bg-gradient-to-br from-gray-900 via-black to-gray-900 bg-black/50 backdrop-blur-sm border-b border-gray-800">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <nav className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <span className="text-black font-bold text-lg">D</span>
                </div>
                <div>
                  <a href="/">
                    <h1 className="text-white font-bold text-xl">DDRC</h1>
                    <p className="text-gray-400 text-xs">
                      Distributed Digital Resource Coin
                    </p>
                  </a>
                </div>
              </div>

              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => navigate("/vesting-dashboard")}
                  className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Vesting Dashboard
                </button>

                {/* DAO Proposals */}
                <button
                  onClick={() => navigate("/dao-proposals")}
                  className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                >
                  DAO Proposals
                </button>

                {/* Connect/Disconnect Wallet Button */}
                <button
                  onClick={handleConnectWallet}
                  disabled={isConnecting}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    isConnecting
                      ? "bg-gray-600 cursor-not-allowed text-gray-300"
                      : isConnected
                      ? "bg-green-600 hover:bg-red-600 text-white"
                      : "bg-yellow-500 hover:bg-yellow-400 text-black"
                  }`}
                >
                  {isConnecting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <Wallet className="w-4 h-4" />
                      <span>
                        {isConnected
                          ? `${formatAddress(account)}`
                          : "Connect Wallet"}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Mobile Toggle Button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-gray-300 hover:text-white focus:outline-none"
                >
                  {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
              </div>
            </nav>

            {/* Mobile Menu */}
            {isOpen && (
              <div className="mt-4 flex flex-col space-y-4 md:hidden">
                <button
                  onClick={() => {
                    navigate("/vesting-dashboard");
                    setIsOpen(false);
                  }}
                  className="bg-yellow-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
                >
                  Vesting Dashboard
                </button>

                {/* Mobile Connect/Disconnect Wallet Button */}
                <button
                  onClick={() => {
                    handleConnectWallet();
                    setIsOpen(false);
                  }}
                  disabled={isConnecting}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center space-x-2 ${
                    isConnecting
                      ? "bg-gray-600 cursor-not-allowed text-gray-300"
                      : isConnected
                      ? "bg-green-600 hover:bg-red-600 text-white"
                      : "bg-yellow-500 hover:bg-yellow-400 text-black"
                  }`}
                >
                  {isConnecting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <Wallet className="w-4 h-4" />
                      <span>
                        {isConnected
                          ? `Disconnect ${formatAddress(account)}`
                          : "Connect Wallet"}
                      </span>
                    </>
                  )}
                </button>

                {/* Mobile Wallet Info (when connected) */}
                {isConnected && (
                  <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 font-semibold text-sm">
                        Wallet Connected
                      </span>
                    </div>
                    {getCurrentNetworkInfo() && (
                      <div className="text-gray-300 text-xs flex items-center space-x-2 mb-2">
                        <span>{getCurrentNetworkInfo().icon}</span>
                        <span>{getCurrentNetworkInfo().name}</span>
                      </div>
                    )}
                    <div className="text-gray-400 text-xs">
                      Balance: {parseFloat(balance).toFixed(4)}{" "}
                      {getCurrentNetworkInfo()?.currency || "ETH"}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </header>
      )}
    </WalletConnection>
  
  );
};

export default Navbar;

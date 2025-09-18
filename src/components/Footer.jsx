import React from "react";

const Footer = () => {
  return (
    <footer className="relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-yellow-600 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-yellow-500 rounded-full blur-2xl"></div>
      </div>

      <div className="relative bg-black border-t border-yellow-600/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Main Footer Content */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Left Side - Logo and Description */}
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center">
                  <span className="text-black font-bold text-lg">D</span>
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-white font-bold text-lg">DDRC</h3>
                  <p className="text-gray-400 text-sm">
                    Distributed Digital Resource Coin
                  </p>
                </div>
              </div>
            </div>

            {/* Right Side - Links and Status */}
            <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8">
              {/* Network Status */}
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Ethereum Network</span>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="mt-8 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © 2025 DDRC. All rights reserved. Built on Ethereum.
            </div>
            
            </div>
          </div>
        </div>
      {/* </div> */}
    </footer>
  );
};

export default Footer;

import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import { useNavigate } from "react-router-dom";
import {
  Shield,
  Wallet,
  Loader2,
  AlertCircle,
  CheckCircle,
  Lock,
  User,
  Key,
  X,
  ArrowRight,
} from "lucide-react";

const AdminLogin = () => {
  const navigate = useNavigate();

  // State management
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [walletAddress, setWalletAddress] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [adminSignature, setAdminSignature] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [authStep, setAuthStep] = useState("idle"); // 'idle', 'connecting', 'signing', 'complete', 'redirecting'
  const [authMessage, setAuthMessage] = useState("Ready to connect");

  // Admin wallet addresses (in a real app, this would come from backend)
  const ADMIN_ADDRESSES = [
    "0x680b7C63b8fA4CCd6b47A14BAd925a25DC68F41a",
    "0x74CDBd3cFD43756dC1eE41D0bCF9B321EaE61590",
  ];

  // Modal component
  const Modal = ({ isOpen, onClose, content }) => {
    if (!isOpen || !content) return null;

    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
        <div
          className={`bg-gray-900 rounded-2xl border p-6 max-w-md w-full ${
            content.type === "success"
              ? "border-green-600/50"
              : content.type === "error"
              ? "border-red-600/50"
              : "border-orange-600/50"
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              {content.type === "success" && (
                <CheckCircle className="w-6 h-6 text-green-400" />
              )}
              {content.type === "error" && (
                <AlertCircle className="w-6 h-6 text-red-400" />
              )}
              {content.type === "warning" && (
                <AlertCircle className="w-6 h-6 text-orange-400" />
              )}
              <h3 className="text-white text-lg font-bold">{content.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className={`rounded-lg p-4 mb-4 ${
              content.type === "success"
                ? "bg-green-900/30 border border-green-600/30"
                : content.type === "error"
                ? "bg-red-900/30 border border-red-600/30"
                : "bg-orange-900/30 border border-orange-600/30"
            }`}
          >
            <p
              className={`text-sm ${
                content.type === "success"
                  ? "text-green-200"
                  : content.type === "error"
                  ? "text-red-200"
                  : "text-orange-200"
              }`}
            >
              {content.message}
            </p>

            {content.details && (
              <div className="mt-3 space-y-2">
                {content.details.map((detail, index) => (
                  <div key={index} className="flex justify-between text-xs">
                    <span className="text-gray-400">{detail.label}:</span>
                    <span className="text-white font-mono">{detail.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-gray-600 to-gray-500 text-white px-4 py-2 rounded-lg hover:from-gray-500 hover:to-gray-400 transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Show modal helper
  const showNotification = (type, title, message, details = null) => {
    setModalContent({
      type,
      title,
      message,
      details,
    });
    setShowModal(true);
  };

  // Check if MetaMask is installed
  const isMetaMaskInstalled = () => {
    return (
      typeof window !== "undefined" && typeof window.ethereum !== "undefined"
    );
  };

  // Main authentication flow (OpenSea style - all in one)
  const handleAuthentication = async () => {
    if (!isMetaMaskInstalled()) {
      showNotification(
        "error",
        "MetaMask Not Found",
        "Please install MetaMask extension to connect your wallet.",
        [{ label: "Required", value: "MetaMask Extension" }]
      );
      return;
    }

    setIsAuthenticating(true);
    setAuthStep("connecting");
    setAuthMessage("Connecting to wallet...");

    try {
      // Step 1: Connect Wallet
      await window.ethereum.request({ method: "eth_requestAccounts" });

      // Create provider and signer
      const web3Provider = new ethers.BrowserProvider(window.ethereum);
      const web3Signer = await web3Provider.getSigner();
      const address = await web3Signer.getAddress();

      // Check if connected wallet is an admin
      const isAdmin = ADMIN_ADDRESSES.map((addr) =>
        addr.toLowerCase()
      ).includes(address.toLowerCase());

      if (!isAdmin) {
        setAuthStep("idle");
        setAuthMessage("Ready to connect");
        showNotification(
          "error",
          "Unauthorized Access",
          "The connected wallet is not authorized as an admin. Please connect with an admin wallet.",
          [
            {
              label: "Connected Address",
              value: `${address.slice(0, 8)}...${address.slice(-6)}`,
            },
            { label: "Status", value: "Not Authorized" },
          ]
        );
        setIsAuthenticating(false);
        return;
      }

      setProvider(web3Provider);
      setSigner(web3Signer);
      setWalletAddress(address);

      // Small delay for UX (like OpenSea)
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Step 2: Automatically sign message (OpenSea style)
      setAuthStep("signing");
      setAuthMessage("Please sign the authentication message...");

      // Create authentication message
      const timestamp = Date.now();
      const message = `Welcome to DDRC Admin Panel!\n\nPlease sign this message to authenticate your admin access.\n\nAddress: ${address}\nTimestamp: ${timestamp}\nNonce: ${Math.random()
        .toString(36)
        .substring(
          7
        )}\n\nThis request will not trigger any blockchain transaction or cost any gas fees.`;

      // Sign the message
      const signature = await web3Signer.signMessage(message);
      const payload = {
        address: address,
        message: message,
        signature: signature,
      };

      // Show it in console
      console.log("📦 Payload to send to backend:", payload);

      // Step 3: Store and complete authentication
      setAdminSignature(signature);
      setAuthStep("complete");
      setAuthMessage("Authentication successful!");

      // Store session data
      const adminSession = {
        address: address,
        signature: signature,
        message: message,
        timestamp: timestamp,
        isAuthenticated: true,
      };

      localStorage.setItem("adminSession", JSON.stringify(adminSession));

      // Small delay before redirect (like OpenSea)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Step 4: Redirect to dashboard
      setAuthStep("redirecting");
      setAuthMessage("Redirecting to admin dashboard...");

      // Navigate after a brief moment
      setTimeout(() => {
        navigate("/admin-dashboard");
      }, 1500);
    } catch (error) {
      console.error("Authentication error:", error);
      setAuthStep("idle");
      setAuthMessage("Ready to connect");
      setIsAuthenticating(false);

      if (error.code === 4001) {
        showNotification(
          "warning",
          "Authentication Cancelled",
          "You cancelled the authentication process. Please try again to access the admin panel."
        );
      } else if (error.message?.includes("User rejected")) {
        showNotification(
          "warning",
          "Signature Rejected",
          "You rejected the signature request. Admin authentication requires message signing to verify your identity."
        );
      } else {
        showNotification(
          "error",
          "Authentication Failed",
          "Failed to authenticate admin access. Please try again.",
          [{ label: "Error", value: error.message?.substring(0, 50) + "..." }]
        );
      }
    }
  };

  // Don't check for existing session on component mount - always start fresh
  // (Remove the useEffect that was auto-connecting)

  // Optional: Clear any existing session when component mounts to force fresh login
  useEffect(() => {
    // Clear any existing session to ensure fresh login every time
    localStorage.removeItem("adminSession");
    setWalletAddress(null);
    setProvider(null);
    setSigner(null);
    setAdminSignature(null);
    setAuthStep("idle");
    setAuthMessage("Ready to connect");
  }, []); // Empty dependency array means this runs once on mount

  // Clear session
  const clearSession = () => {
    localStorage.removeItem("adminSession");
    setWalletAddress(null);
    setProvider(null);
    setSigner(null);
    setAdminSignature(null);
    setAuthStep("idle");
    setAuthMessage("Ready to connect");
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex items-center justify-center">
      {/* DDRC Theme Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-400 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-lg mx-auto p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-black font-bold text-2xl">D</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-3">DDRC Admin</h1>
          <p className="text-gray-400 text-lg">
            Secure blockchain authentication
          </p>
        </div>

        {/* Main Login Card */}
        <div className="bg-gray-900/95 backdrop-blur-sm rounded-3xl border border-yellow-600/20 p-8 shadow-2xl">
          {/* Authentication Status */}
          {authStep !== "idle" && authStep !== "complete" && (
            <div className="mb-8">
              <div className="flex items-center justify-center mb-4">
                <div className="flex items-center space-x-3">
                  <Loader2 className="w-6 h-6 text-yellow-500 animate-spin" />
                  <span className="text-white font-medium">{authMessage}</span>
                </div>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-center space-x-2">
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    authStep === "connecting"
                      ? "bg-yellow-500 animate-pulse"
                      : ["signing", "complete", "redirecting"].includes(
                          authStep
                        )
                      ? "bg-yellow-500"
                      : "bg-gray-600"
                  }`}
                ></div>
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    authStep === "signing"
                      ? "bg-yellow-500 animate-pulse"
                      : ["complete", "redirecting"].includes(authStep)
                      ? "bg-yellow-500"
                      : "bg-gray-600"
                  }`}
                ></div>
                <div
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    ["complete", "redirecting"].includes(authStep)
                      ? "bg-yellow-500"
                      : "bg-gray-600"
                  }`}
                ></div>
              </div>
            </div>
          )}

          {/* Idle State - Ready to Connect */}
          {authStep === "idle" && (
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Wallet className="w-8 h-8 text-yellow-500" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Connect Wallet
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Connect your authorized admin wallet to access the DDRC admin
                panel. You'll be asked to sign a message to verify your
                identity.
              </p>

              <button
                onClick={handleAuthentication}
                disabled={isAuthenticating}
                className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-lg font-bold py-4 px-8 rounded-xl hover:from-yellow-500 hover:to-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg flex items-center justify-center space-x-3"
              >
                <Wallet className="w-6 h-6" />
                <span>Connect Wallet</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-gray-500 text-sm mt-4">
                Powered by MetaMask wallet authentication
              </p>
            </div>
          )}

          {/* Authenticated State */}
          {authStep === "complete" && (
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Welcome Back, Admin!
              </h2>
              <p className="text-gray-400 mb-6">
                You are successfully authenticated
              </p>

              {walletAddress && (
                <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-xl p-4 mb-6">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Admin Wallet:</span>
                      <span className="text-white font-mono">{`${walletAddress.slice(
                        0,
                        8
                      )}...${walletAddress.slice(-6)}`}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Status:</span>
                      <span className="text-green-400 font-semibold">
                        Verified
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <button
                  onClick={() => navigate("/admin-dashboard")}
                  className="w-full bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-lg font-bold py-4 px-8 rounded-xl hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300 shadow-lg flex items-center justify-center space-x-3"
                >
                  <User className="w-6 h-6" />
                  <span>Go to Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={clearSession}
                  className="w-full bg-gray-800 hover:bg-gray-700 text-gray-300 py-3 px-6 rounded-xl transition-colors text-sm"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}

          {/* Redirecting State */}
          {authStep === "redirecting" && (
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Loader2 className="w-8 h-8 text-yellow-500 animate-spin" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">
                Redirecting...
              </h2>
              <p className="text-gray-400">Taking you to the admin dashboard</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Secured by Web3 wallet signatures • DDRC Protocol
          </p>
        </div>
      </div>

      {/* Custom Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        content={modalContent}
      />
    </div>
  );
};

export default AdminLogin;

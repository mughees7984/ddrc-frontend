// import React, { useState, useEffect } from "react";
// import { ethers } from "ethers";
// import { useLocation, useNavigate } from "react-router";
// import {
//   ArrowLeft,
//   AlertCircle,
//   CheckCircle,
//   Clock,
//   Wallet,
//   Calendar,
//   Info,
//   TrendingUp,
//   Loader2,
//   ExternalLink,
//   Copy,
//   Check,
//   Shield,
//   Timer,
//   X,
//   AlertTriangle,
// } from "lucide-react";
// import { useWallet } from "../context/WalletContext";
// import vestingAbi from "../abis/Vesting.json";

// const ClaimDetailsPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const { signer, isConnected } = useWallet();

//   // State management
//   const [cliffInfo, setCliffInfo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [claimLoading, setClaiming] = useState(false);
//   const [error, setError] = useState(null);
//   const [copied, setCopied] = useState(false);

//   // Modal states
//   const [showModal, setShowModal] = useState(false);
//   const [modalContent, setModalContent] = useState(null);

//   // Get pool data from navigation state
//   const { poolData, contractAddress } = location.state || {};

//   // Modal component
//   const Modal = ({ isOpen, onClose, content }) => {
//     if (!isOpen || !content) return null;

//     return (
//       <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
//         <div
//           className={`bg-gray-900 rounded-2xl border p-6 max-w-md w-full ${
//             content.type === "success"
//               ? "border-green-600/50"
//               : content.type === "error"
//               ? "border-red-600/50"
//               : content.type === "warning"
//               ? "border-orange-600/50"
//               : "border-blue-600/50"
//           }`}
//         >
//           <div className="flex items-center justify-between mb-4">
//             <div className="flex items-center space-x-2">
//               {content.type === "success" && (
//                 <CheckCircle className="w-6 h-6 text-green-400" />
//               )}
//               {content.type === "error" && (
//                 <AlertCircle className="w-6 h-6 text-red-400" />
//               )}
//               {content.type === "warning" && (
//                 <AlertTriangle className="w-6 h-6 text-orange-400" />
//               )}
//               {content.type === "info" && (
//                 <Info className="w-6 h-6 text-blue-400" />
//               )}
//               <h3 className="text-white text-lg font-bold">{content.title}</h3>
//             </div>
//             <button
//               onClick={onClose}
//               className="text-gray-400 hover:text-white transition-colors"
//             >
//               <X className="w-5 h-5" />
//             </button>
//           </div>

//           <div
//             className={`rounded-lg p-4 mb-4 ${
//               content.type === "success"
//                 ? "bg-green-900/30 border border-green-600/30"
//                 : content.type === "error"
//                 ? "bg-red-900/30 border border-red-600/30"
//                 : content.type === "warning"
//                 ? "bg-orange-900/30 border border-orange-600/30"
//                 : "bg-blue-900/30 border border-blue-600/30"
//             }`}
//           >
//             <p
//               className={`text-sm ${
//                 content.type === "success"
//                   ? "text-green-200"
//                   : content.type === "error"
//                   ? "text-red-200"
//                   : content.type === "warning"
//                   ? "text-orange-200"
//                   : "text-blue-200"
//               }`}
//             >
//               {content.message}
//             </p>

//             {content.details && (
//               <div className="mt-3 space-y-2">
//                 {content.details.map((detail, index) => (
//                   <div key={index} className="flex justify-between text-xs">
//                     <span className="text-gray-400">{detail.label}:</span>
//                     <span className="text-white font-mono">{detail.value}</span>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {content.txHash && (
//               <div className="mt-3 pt-3 border-t border-gray-600">
//                 <p className="text-gray-400 text-xs mb-2">Transaction Hash:</p>
//                 <div className="flex items-center space-x-2">
//                   <span className="text-green-400 font-mono text-xs break-all">
//                     {content.txHash}
//                   </span>
//                   <button
//                     onClick={() => copyToClipboard(content.txHash)}
//                     className="text-gray-400 hover:text-white"
//                   >
//                     <Copy className="w-3 h-3" />
//                   </button>
//                   <a
//                     href={`https://sepolia.etherscan.io/tx/${content.txHash}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="text-gray-400 hover:text-white"
//                   >
//                     <ExternalLink className="w-3 h-3" />
//                   </a>
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="flex justify-end space-x-3">
//             {content.onAction && (
//               <button
//                 onClick={content.onAction}
//                 className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
//                   content.type === "success"
//                     ? "bg-gradient-to-r from-green-600 to-green-500 text-white hover:from-green-500 hover:to-green-400"
//                     : "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-400"
//                 }`}
//               >
//                 {content.actionText || "Continue"}
//               </button>
//             )}
//             <button
//               onClick={onClose}
//               className="bg-gradient-to-r from-gray-600 to-gray-500 text-white px-4 py-2 rounded-lg hover:from-gray-500 hover:to-gray-400 transition-all duration-300"
//             >
//               {content.type === "success" ? "Close" : "Understood"}
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   };

//   // Show modal helper
//   const showNotification = (
//     type,
//     title,
//     message,
//     details = null,
//     txHash = null,
//     onAction = null,
//     actionText = null
//   ) => {
//     setModalContent({
//       type,
//       title,
//       message,
//       details,
//       txHash,
//       onAction,
//       actionText,
//     });
//     setShowModal(true);
//   };

//   // Redirect if no pool data
//   useEffect(() => {
//     if (!poolData) {
//       navigate("/"); // Redirect to dashboard if no pool data
//     }
//   }, [poolData, navigate]);

//   // Fetch cliff information
//   useEffect(() => {
//     const fetchCliffInfo = async () => {
//       if (!poolData || !signer) {
//         setLoading(false);
//         return;
//       }

//       try {
//         setLoading(true);
//         setError(null);

//         const contract = new ethers.Contract(
//           contractAddress,
//           vestingAbi,
//           signer
//         );

//         // Get cliff info for the wallet
//         const cliffData = await contract.getCliffInfo(poolData.wallet);

//         const cliffTimestamp = parseInt(cliffData[0].toString()) * 1000; // Convert to milliseconds
//         const beforeCliff = cliffData[1];
//         const currentTime = Date.now();

//         setCliffInfo({
//           cliffTimestamp,
//           beforeCliff,
//           cliffDate: new Date(cliffTimestamp),
//           timeUntilCliff: cliffTimestamp - currentTime,
//           canClaim: !beforeCliff && parseFloat(poolData.claimable) > 0,
//         });
//       } catch (err) {
//         console.error("Error fetching cliff info:", err);
//         setError("Failed to fetch cliff information: " + err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCliffInfo();
//   }, [poolData, contractAddress, signer]);

//   // Handle claim transaction
//   const handleClaim = async () => {
//     if (!signer || !isConnected || !poolData) {
//       showNotification(
//         "error",
//         "Wallet Not Connected",
//         "Please ensure your wallet is connected before attempting to claim tokens.",
//         [{ label: "Status", value: isConnected ? "Connected" : "Disconnected" }]
//       );
//       return;
//     }

//     if (cliffInfo?.beforeCliff) {
//       showNotification(
//         "warning",
//         "Cliff Period Active",
//         "Cannot claim tokens because the cliff period has not passed yet. Please wait until the cliff end date to claim your allocation.",
//         [
//           {
//             label: "Cliff End Date",
//             value: cliffInfo.cliffDate.toLocaleDateString(),
//           },
//           {
//             label: "Cliff End Time",
//             value: cliffInfo.cliffDate.toLocaleTimeString(),
//           },
//           {
//             label: "Time Remaining",
//             value: formatTimeRemaining(cliffInfo.timeUntilCliff),
//           },
//         ]
//       );
//       return;
//     }

//     if (parseFloat(poolData.claimable) === 0) {
//       showNotification(
//         "info",
//         "No Tokens Available",
//         "There are currently no tokens available to claim from this allocation.",
//         [
//           { label: "Claimable Amount", value: "0 DDRC" },
//           { label: "Pool", value: poolData.pool },
//         ]
//       );
//       return;
//     }

//     setClaiming(true);

//     try {
//       const contract = new ethers.Contract(contractAddress, vestingAbi, signer);

//       console.log("Starting claim transaction...");
//       const tx = await contract.claim();

//       console.log("Transaction submitted:", tx.hash);

//       // Show transaction submitted notification
//       showNotification(
//         "info",
//         "Transaction Submitted",
//         "Your claim transaction has been submitted to the blockchain. Please wait for confirmation.",
//         [
//           { label: "Pool", value: poolData.pool },
//           {
//             label: "Amount",
//             value: `${Math.round(
//               parseFloat(poolData.claimable)
//             ).toLocaleString()} DDRC`,
//           },
//         ],
//         tx.hash
//       );

//       // Wait for transaction confirmation
//       await tx.wait();

//       // Show success notification
//       showNotification(
//         "success",
//         "Claim Successful!",
//         "Your tokens have been successfully transferred to your wallet.",
//         [
//           { label: "Pool", value: poolData.pool },
//           {
//             label: "Amount Claimed",
//             value: `${Math.round(
//               parseFloat(poolData.claimable)
//             ).toLocaleString()} DDRC`,
//           },
//           { label: "Status", value: "Confirmed" },
//         ],
//         tx.hash,
//         () => {
//           setShowModal(false);
//           navigate("/");
//         },
//         "Return to Dashboard"
//       );
//     } catch (err) {
//       console.error("Claim failed:", err);

//       // Handle specific error messages with detailed modals
//       if (err.message.includes("cliff")) {
//         showNotification(
//           "error",
//           "Cliff Period Error",
//           "Cannot claim tokens because the cliff period has not passed yet.",
//           [
//             { label: "Error Type", value: "Cliff Period Active" },
//             { label: "Pool", value: poolData.pool },
//           ]
//         );
//       } else if (err.message.includes("no tokens")) {
//         showNotification(
//           "error",
//           "No Tokens Available",
//           "There are no tokens available to claim at this time.",
//           [
//             { label: "Error Type", value: "Insufficient Balance" },
//             { label: "Pool", value: poolData.pool },
//           ]
//         );
//       } else if (err.code === "ACTION_REJECTED") {
//         showNotification(
//           "warning",
//           "Transaction Rejected",
//           "The transaction was rejected. You can try again when ready.",
//           [
//             { label: "Reason", value: "User Rejection" },
//             { label: "Pool", value: poolData.pool },
//           ]
//         );
//       } else {
//         showNotification(
//           "error",
//           "Claim Failed",
//           "An unexpected error occurred while processing your claim. Please try again or contact support if the issue persists.",
//           [
//             { label: "Error", value: err.message?.substring(0, 50) + "..." },
//             { label: "Pool", value: poolData.pool },
//           ]
//         );
//       }
//     } finally {
//       setClaiming(false);
//     }
//   };

//   // Copy to clipboard function
//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000);
//   };

//   // Format time remaining
//   const formatTimeRemaining = (milliseconds) => {
//     if (milliseconds <= 0) return "Cliff has passed";

//     const days = Math.floor(milliseconds / (1000 * 60 * 60 * 24));
//     const hours = Math.floor(
//       (milliseconds % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
//     );
//     const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

//     if (days > 0) return `${days}d ${hours}h ${minutes}m`;
//     if (hours > 0) return `${hours}h ${minutes}m`;
//     return `${minutes}m`;
//   };

//   // Loading state
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="text-center">
//           <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mx-auto mb-4" />
//           <p className="text-white text-xl">Loading claim details...</p>
//           <p className="text-gray-400">Fetching cliff information</p>
//         </div>
//       </div>
//     );
//   }

//   // Error state
//   if (!poolData) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="text-center">
//           <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
//           <h2 className="text-white text-2xl font-bold mb-2">No Pool Data</h2>
//           <p className="text-gray-400 mb-6">Unable to load claim details</p>
//           <button
//             onClick={() => navigate("/")}
//             className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-semibold px-6 py-3 rounded-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300"
//           >
//             Return to Dashboard
//           </button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-black relative overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-600 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <button
//             onClick={() => navigate("/")}
//             className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             <span>Back to Dashboard</span>
//           </button>

//           <div className="flex items-center space-x-4 mb-6">
//             <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
//               <span className="text-black font-bold text-xl">
//                 {poolData.pool
//                   .split(" ")
//                   .map((w) => w[0])
//                   .join("")
//                   .substring(0, 2)}
//               </span>
//             </div>
//             <div>
//               <h1 className="text-3xl font-bold text-white">{poolData.pool}</h1>
//               <p className="text-gray-400">DDRC Token Claim Details</p>
//             </div>
//           </div>

//           {error && (
//             <div className="bg-red-900/50 border border-red-600/50 rounded-lg p-4 mb-6 flex items-center space-x-2">
//               <AlertCircle className="w-5 h-5 text-red-400" />
//               <span className="text-red-200 text-sm">{error}</span>
//             </div>
//           )}
//         </div>

//         {/* Main Content */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
//           {/* Pool Information */}
//           <div className="bg-gray-900/95 rounded-2xl border border-yellow-600/20 p-6">
//             <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
//               <Info className="w-6 h-6 text-yellow-500" />
//               <span>Pool Information</span>
//             </h2>

//             <div className="space-y-4">
//               <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg">
//                 <span className="text-gray-400">Pool Name</span>
//                 <span className="text-white font-semibold">
//                   {poolData.pool}
//                 </span>
//               </div>

//               <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg">
//                 <span className="text-gray-400">Beneficiary Wallet</span>
//                 <div className="flex items-center space-x-2">
//                   <span className="text-white font-mono text-sm">
//                     {`${poolData.wallet.slice(0, 8)}...${poolData.wallet.slice(
//                       -6
//                     )}`}
//                   </span>
//                   <button
//                     onClick={() => copyToClipboard(poolData.wallet)}
//                     className="text-gray-400 hover:text-yellow-500 transition-colors"
//                   >
//                     {copied ? (
//                       <Check className="w-4 h-4" />
//                     ) : (
//                       <Copy className="w-4 h-4" />
//                     )}
//                   </button>
//                 </div>
//               </div>

//               <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg">
//                 <span className="text-gray-400">Total Allocated</span>
//                 <span className="text-white font-bold">
//                   {Math.round(parseFloat(poolData.total) || 0).toLocaleString()}{" "}
//                   DDRC
//                 </span>
//               </div>

//               <div className="flex justify-between items-center p-4 bg-green-900/20 border border-green-600/30 rounded-lg">
//                 <span className="text-gray-400">Available to Claim</span>
//                 <span className="text-green-400 font-bold text-lg">
//                   {Math.round(
//                     parseFloat(poolData.claimable) || 0
//                   ).toLocaleString()}{" "}
//                   DDRC
//                 </span>
//               </div>

//               <div className="flex justify-between items-center p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
//                 <span className="text-gray-400">Already Claimed</span>
//                 <span className="text-blue-400 font-bold">
//                   {Math.round(
//                     parseFloat(poolData.claimed) || 0
//                   ).toLocaleString()}{" "}
//                   DDRC
//                 </span>
//               </div>

//               {/* Progress Bar */}
//               <div className="p-4 bg-gray-800/50 rounded-lg">
//                 <div className="flex justify-between items-center mb-2">
//                   <span className="text-gray-400">Vesting Progress</span>
//                   <span className="text-yellow-400 font-semibold">
//                     {Math.min(poolData.progress || 0, 100)}%
//                   </span>
//                 </div>
//                 <div className="w-full bg-gray-700 rounded-full h-3">
//                   <div
//                     className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-full rounded-full transition-all duration-300"
//                     style={{
//                       width: `${Math.min(poolData.progress || 0, 100)}%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Cliff & Claim Information */}
//           <div className="bg-gray-900/95 rounded-2xl border border-yellow-600/20 p-6">
//             <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
//               <Shield className="w-6 h-6 text-yellow-500" />
//               <span>Cliff & Claim Status</span>
//             </h2>

//             {cliffInfo ? (
//               <div className="space-y-6">
//                 {/* Cliff Status */}
//                 <div
//                   className={`p-4 rounded-lg border ${
//                     cliffInfo.beforeCliff
//                       ? "bg-red-900/20 border-red-600/30"
//                       : "bg-green-900/20 border-green-600/30"
//                   }`}
//                 >
//                   <div className="flex items-center space-x-3 mb-3">
//                     {cliffInfo.beforeCliff ? (
//                       <Timer className="w-6 h-6 text-red-400" />
//                     ) : (
//                       <CheckCircle className="w-6 h-6 text-green-400" />
//                     )}
//                     <h3 className="text-lg font-bold text-white">
//                       {cliffInfo.beforeCliff
//                         ? "Cliff Period Active"
//                         : "Cliff Period Passed"}
//                     </h3>
//                   </div>

//                   <div className="space-y-2">
//                     <div className="flex justify-between text-sm">
//                       <span className="text-gray-400">Cliff End Date:</span>
//                       <span className="text-white font-mono">
//                         {cliffInfo.cliffDate.toLocaleDateString()}{" "}
//                         {cliffInfo.cliffDate.toLocaleTimeString()}
//                       </span>
//                     </div>

//                     <div className="flex justify-between text-sm">
//                       <span className="text-gray-400">Current Status:</span>
//                       <span
//                         className={`font-semibold ${
//                           cliffInfo.beforeCliff
//                             ? "text-red-400"
//                             : "text-green-400"
//                         }`}
//                       >
//                         {cliffInfo.beforeCliff ? "Before Cliff" : "After Cliff"}
//                       </span>
//                     </div>

//                     {cliffInfo.beforeCliff && (
//                       <div className="flex justify-between text-sm">
//                         <span className="text-gray-400">Time Remaining:</span>
//                         <span className="text-orange-400 font-semibold">
//                           {formatTimeRemaining(cliffInfo.timeUntilCliff)}
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Claim Status */}
//                 <div className="p-4 bg-gray-800/50 rounded-lg">
//                   <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
//                     <Wallet className="w-5 h-5 text-yellow-500" />
//                     <span>Claim Status</span>
//                   </h3>

//                   <div className="space-y-3">
//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-400">Can Claim Now:</span>
//                       <span
//                         className={`font-bold ${
//                           cliffInfo.canClaim ? "text-green-400" : "text-red-400"
//                         }`}
//                       >
//                         {cliffInfo.canClaim ? "Yes" : "No"}
//                       </span>
//                     </div>

//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-400">Wallet Connected:</span>
//                       <span
//                         className={`font-bold ${
//                           isConnected ? "text-green-400" : "text-red-400"
//                         }`}
//                       >
//                         {isConnected ? "Yes" : "No"}
//                       </span>
//                     </div>

//                     <div className="flex justify-between items-center">
//                       <span className="text-gray-400">Claimable Amount:</span>
//                       <span className="text-white font-bold">
//                         {Math.round(
//                           parseFloat(poolData.claimable) || 0
//                         ).toLocaleString()}{" "}
//                         DDRC
//                       </span>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Warning/Info Messages */}
//                 {cliffInfo.beforeCliff && (
//                   <div className="bg-orange-900/20 border border-orange-600/30 rounded-lg p-4">
//                     <div className="flex items-start space-x-3">
//                       <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5" />
//                       <div>
//                         <h4 className="text-orange-300 font-semibold mb-1">
//                           Cliff Period Notice
//                         </h4>
//                         <p className="text-orange-200 text-sm">
//                           You cannot claim tokens until the cliff period ends.
//                           Please wait until{" "}
//                           {cliffInfo.cliffDate.toLocaleDateString()} to claim
//                           your allocation.
//                         </p>
//                       </div>
//                     </div>
//                   </div>
//                 )}

//                 {!cliffInfo.beforeCliff &&
//                   parseFloat(poolData.claimable) === 0 && (
//                     <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4">
//                       <div className="flex items-start space-x-3">
//                         <Info className="w-5 h-5 text-blue-400 mt-0.5" />
//                         <div>
//                           <h4 className="text-blue-300 font-semibold mb-1">
//                             No Tokens Available
//                           </h4>
//                           <p className="text-blue-200 text-sm">
//                             There are currently no tokens available to claim
//                             from this allocation.
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                 {/* Contract Information */}
//                 <div className="p-4 bg-gray-800/30 rounded-lg">
//                   <h4 className="text-white font-semibold mb-2">
//                     Contract Details
//                   </h4>
//                   <div className="flex justify-between items-center">
//                     <span className="text-gray-400 text-sm">
//                       Contract Address:
//                     </span>
//                     <div className="flex items-center space-x-2">
//                       <span className="text-gray-300 font-mono text-xs">
//                         {`${contractAddress.slice(
//                           0,
//                           8
//                         )}...${contractAddress.slice(-6)}`}
//                       </span>
//                       <button
//                         onClick={() => copyToClipboard(contractAddress)}
//                         className="text-gray-400 hover:text-yellow-500 transition-colors"
//                       >
//                         {copied ? (
//                           <Check className="w-3 h-3" />
//                         ) : (
//                           <Copy className="w-3 h-3" />
//                         )}
//                       </button>
//                       <a
//                         href={`https://sepolia.etherscan.io/address/${contractAddress}`}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="text-gray-400 hover:text-yellow-500 transition-colors"
//                       >
//                         <ExternalLink className="w-3 h-3" />
//                       </a>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center py-8">
//                 <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
//                 <p className="text-red-300">Unable to load cliff information</p>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Claim Button */}
//         <div className="mt-8 text-center">
//           <button
//             onClick={handleClaim}
//             disabled={
//               claimLoading ||
//               !isConnected ||
//               !cliffInfo?.canClaim ||
//               parseFloat(poolData.claimable) === 0
//             }
//             className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-lg font-bold px-8 py-4 rounded-xl hover:from-yellow-500 hover:to-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg"
//           >
//             <div className="flex items-center space-x-3">
//               {claimLoading ? (
//                 <>
//                   <Loader2 className="w-5 h-5 animate-spin" />
//                   <span>Processing Claim...</span>
//                 </>
//               ) : (
//                 <>
//                   <TrendingUp className="w-5 h-5" />
//                   <span>
//                     {!isConnected
//                       ? "Connect Wallet"
//                       : cliffInfo?.beforeCliff
//                       ? "Cliff Period Active"
//                       : parseFloat(poolData.claimable) === 0
//                       ? "No Tokens Available"
//                       : `Claim ${Math.round(
//                           parseFloat(poolData.claimable)
//                         ).toLocaleString()} DDRC`}
//                   </span>
//                 </>
//               )}
//             </div>
//           </button>

//           <p className="text-gray-400 text-sm mt-4">
//             By claiming, you acknowledge that you understand the vesting terms
//             and conditions.
//           </p>
//         </div>
//       </div>

//       {/* Custom Modal */}
//       <Modal
//         isOpen={showModal}
//         onClose={() => setShowModal(false)}
//         content={modalContent}
//       />
//     </div>
//   );
// };

// export default ClaimDetailsPage;


import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import { useLocation, useNavigate } from "react-router";
import {
  ArrowLeft,
  AlertCircle,
  CheckCircle,
  Clock,
  Wallet,
  Calendar,
  Info,
  TrendingUp,
  Loader2,
  ExternalLink,
  Copy,
  Check,
  Shield,
  Timer,
  X,
  AlertTriangle,
} from "lucide-react";
import { useWallet } from "../context/WalletContext";
import vestingAbi from "../abis/Vesting.json";

const ClaimDetailsPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signer, isConnected } = useWallet();

  // State management
  const [cliffInfo, setCliffInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [claimLoading, setClaiming] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [connectedAddress, setConnectedAddress] = useState(null);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);

  // Get pool data from navigation state
  const { poolData, contractAddress } = location.state || {};

  // Get connected wallet address
  useEffect(() => {
    const getAddress = async () => {
      if (signer) {
        try {
          const address = await signer.getAddress();
          setConnectedAddress(address);
        } catch (err) {
          console.error("Error getting address:", err);
          setConnectedAddress(null);
        }
      } else {
        setConnectedAddress(null);
      }
    };
    getAddress();
  }, [signer]);

  // Check if the connected wallet is the beneficiary wallet
  const isBeneficiaryConnected = isConnected && 
    connectedAddress && 
    poolData && 
    connectedAddress.toLowerCase() === poolData.wallet.toLowerCase();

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
              : content.type === "warning"
              ? "border-orange-600/50"
              : "border-blue-600/50"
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
                <AlertTriangle className="w-6 h-6 text-orange-400" />
              )}
              {content.type === "info" && (
                <Info className="w-6 h-6 text-blue-400" />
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
                : content.type === "warning"
                ? "bg-orange-900/30 border border-orange-600/30"
                : "bg-blue-900/30 border border-blue-600/30"
            }`}
          >
            <p
              className={`text-sm ${
                content.type === "success"
                  ? "text-green-200"
                  : content.type === "error"
                  ? "text-red-200"
                  : content.type === "warning"
                  ? "text-orange-200"
                  : "text-blue-200"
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

            {content.txHash && (
              <div className="mt-3 pt-3 border-t border-gray-600">
                <p className="text-gray-400 text-xs mb-2">Transaction Hash:</p>
                <div className="flex items-center space-x-2">
                  <span className="text-green-400 font-mono text-xs break-all">
                    {content.txHash}
                  </span>
                  <button
                    onClick={() => copyToClipboard(content.txHash)}
                    className="text-gray-400 hover:text-white"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <a
                    href={`https://sepolia.etherscan.io/tx/${content.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end space-x-3">
            {content.onAction && (
              <button
                onClick={content.onAction}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  content.type === "success"
                    ? "bg-gradient-to-r from-green-600 to-green-500 text-white hover:from-green-500 hover:to-green-400"
                    : "bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:from-blue-500 hover:to-blue-400"
                }`}
              >
                {content.actionText || "Continue"}
              </button>
            )}
            <button
              onClick={onClose}
              className="bg-gradient-to-r from-gray-600 to-gray-500 text-white px-4 py-2 rounded-lg hover:from-gray-500 hover:to-gray-400 transition-all duration-300"
            >
              {content.type === "success" ? "Close" : "Understood"}
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Show modal helper
  const showNotification = (
    type,
    title,
    message,
    details = null,
    txHash = null,
    onAction = null,
    actionText = null
  ) => {
    setModalContent({
      type,
      title,
      message,
      details,
      txHash,
      onAction,
      actionText,
    });
    setShowModal(true);
  };

  // Redirect if no pool data
  useEffect(() => {
    if (!poolData) {
      navigate("/"); // Redirect to dashboard if no pool data
    }
  }, [poolData, navigate]);

  // Fetch cliff information
  useEffect(() => {
    const fetchCliffInfo = async () => {
      if (!poolData || !signer) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const contract = new ethers.Contract(
          contractAddress,
          vestingAbi,
          signer
        );

        // Get cliff info for the wallet
        const cliffData = await contract.getCliffInfo(poolData.wallet);

        const cliffTimestamp = parseInt(cliffData[0].toString()) * 1000; // Convert to milliseconds
        const beforeCliff = cliffData[1];
        const currentTime = Date.now();

        setCliffInfo({
          cliffTimestamp,
          beforeCliff,
          cliffDate: new Date(cliffTimestamp),
          timeUntilCliff: cliffTimestamp - currentTime,
          canClaim: !beforeCliff && parseFloat(poolData.claimable) > 0,
        });
      } catch (err) {
        console.error("Error fetching cliff info:", err);
        setError("Failed to fetch cliff information: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCliffInfo();
  }, [poolData, contractAddress, signer]);

  // Handle claim transaction
  const handleClaim = async () => {
    if (!signer || !isConnected || !poolData) {
      showNotification(
        "error",
        "Wallet Not Connected",
        "Please ensure your wallet is connected before attempting to claim tokens.",
        [{ label: "Status", value: isConnected ? "Connected" : "Disconnected" }]
      );
      return;
    }

    if (!isBeneficiaryConnected) {
      showNotification(
        "error",
        "Wrong Wallet Connected",
        "Please connect the beneficiary wallet to claim tokens.",
        [
          { label: "Connected Wallet", value: connectedAddress ? `${connectedAddress.slice(0, 8)}...${connectedAddress.slice(-6)}` : "None" },
          { label: "Required Wallet", value: `${poolData.wallet.slice(0, 8)}...${poolData.wallet.slice(-6)}` }
        ]
      );
      return;
    }

    if (cliffInfo?.beforeCliff) {
      showNotification(
        "warning",
        "Cliff Period Active",
        "Cannot claim tokens because the cliff period has not passed yet. Please wait until the cliff end date to claim your allocation.",
        [
          {
            label: "Cliff End Date",
            value: cliffInfo.cliffDate.toLocaleDateString(),
          },
          {
            label: "Cliff End Time",
            value: cliffInfo.cliffDate.toLocaleTimeString(),
          },
          {
            label: "Time Remaining",
            value: formatTimeRemaining(cliffInfo.timeUntilCliff),
          },
        ]
      );
      return;
    }

    if (parseFloat(poolData.claimable) === 0) {
      showNotification(
        "info",
        "No Tokens Available",
        "There are currently no tokens available to claim from this allocation.",
        [
          { label: "Claimable Amount", value: "0 DDRC" },
          { label: "Pool", value: poolData.pool },
        ]
      );
      return;
    }

    setClaiming(true);

    try {
      const contract = new ethers.Contract(contractAddress, vestingAbi, signer);

      console.log("Starting claim transaction...");
      const tx = await contract.claim();

      console.log("Transaction submitted:", tx.hash);

      // Show transaction submitted notification
      showNotification(
        "info",
        "Transaction Submitted",
        "Your claim transaction has been submitted to the blockchain. Please wait for confirmation.",
        [
          { label: "Pool", value: poolData.pool },
          {
            label: "Amount",
            value: `${Math.round(
              parseFloat(poolData.claimable)
            ).toLocaleString()} DDRC`,
          },
        ],
        tx.hash
      );

      // Wait for transaction confirmation
      await tx.wait();

      // Show success notification
      showNotification(
        "success",
        "Claim Successful!",
        "Your tokens have been successfully transferred to your wallet.",
        [
          { label: "Pool", value: poolData.pool },
          {
            label: "Amount Claimed",
            value: `${Math.round(
              parseFloat(poolData.claimable)
            ).toLocaleString()} DDRC`,
          },
          { label: "Status", value: "Confirmed" },
        ],
        tx.hash,
        () => {
          setShowModal(false);
          navigate("/");
        },
        "Return to Dashboard"
      );
    } catch (err) {
      console.error("Claim failed:", err);

      // Handle specific error messages with detailed modals
      if (err.message.includes("cliff")) {
        showNotification(
          "error",
          "Cliff Period Error",
          "Cannot claim tokens because the cliff period has not passed yet.",
          [
            { label: "Error Type", value: "Cliff Period Active" },
            { label: "Pool", value: poolData.pool },
          ]
        );
      } else if (err.message.includes("no tokens")) {
        showNotification(
          "error",
          "No Tokens Available",
          "There are no tokens available to claim at this time.",
          [
            { label: "Error Type", value: "Insufficient Balance" },
            { label: "Pool", value: poolData.pool },
          ]
        );
      } else if (err.code === "ACTION_REJECTED") {
        showNotification(
          "warning",
          "Transaction Rejected",
          "The transaction was rejected. You can try again when ready.",
          [
            { label: "Reason", value: "User Rejection" },
            { label: "Pool", value: poolData.pool },
          ]
        );
      } else {
        showNotification(
          "error",
          "Claim Failed",
          "An unexpected error occurred while processing your claim. Please try again or contact support if the issue persists.",
          [
            { label: "Error", value: err.message?.substring(0, 50) + "..." },
            { label: "Pool", value: poolData.pool },
          ]
        );
      }
    } finally {
      setClaiming(false);
    }
  };

  // Copy to clipboard function
  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format time remaining
  const formatTimeRemaining = (milliseconds) => {
    if (milliseconds <= 0) return "Cliff has passed";

    const days = Math.floor(milliseconds / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (milliseconds % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((milliseconds % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}d ${hours}h ${minutes}m`;
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Loading claim details...</p>
          <p className="text-gray-400">Fetching cliff information</p>
        </div>
      </div>
    );
  }

  // Error state
  if (!poolData) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-white text-2xl font-bold mb-2">No Pool Data</h2>
          <p className="text-gray-400 mb-6">Unable to load claim details</p>
          <button
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black font-semibold px-6 py-3 rounded-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Dashboard</span>
          </button>

          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-black font-bold text-xl">
                {poolData.pool
                  .split(" ")
                  .map((w) => w[0])
                  .join("")
                  .substring(0, 2)}
              </span>
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{poolData.pool}</h1>
              <p className="text-gray-400">DDRC Token Claim Details</p>
            </div>
          </div>

          {error && (
            <div className="bg-red-900/50 border border-red-600/50 rounded-lg p-4 mb-6 flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="text-red-200 text-sm">{error}</span>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pool Information */}
          <div className="bg-gray-900/95 rounded-2xl border border-yellow-600/20 p-6">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Info className="w-6 h-6 text-yellow-500" />
              <span>Pool Information</span>
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400">Pool Name</span>
                <span className="text-white font-semibold">
                  {poolData.pool}
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400">Beneficiary Wallet</span>
                <div className="flex items-center space-x-2">
                  <span className="text-white font-mono text-sm">
                    {`${poolData.wallet.slice(0, 8)}...${poolData.wallet.slice(
                      -6
                    )}`}
                  </span>
                  <button
                    onClick={() => copyToClipboard(poolData.wallet)}
                    className="text-gray-400 hover:text-yellow-500 transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-between items-center p-4 bg-gray-800/50 rounded-lg">
                <span className="text-gray-400">Total Allocated</span>
                <span className="text-white font-bold">
                  {Math.round(parseFloat(poolData.total) || 0).toLocaleString()}{" "}
                  DDRC
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-green-900/20 border border-green-600/30 rounded-lg">
                <span className="text-gray-400">Available to Claim</span>
                <span className="text-green-400 font-bold text-lg">
                  {Math.round(
                    parseFloat(poolData.claimable) || 0
                  ).toLocaleString()}{" "}
                  DDRC
                </span>
              </div>

              <div className="flex justify-between items-center p-4 bg-blue-900/20 border border-blue-600/30 rounded-lg">
                <span className="text-gray-400">Already Claimed</span>
                <span className="text-blue-400 font-bold">
                  {Math.round(
                    parseFloat(poolData.claimed) || 0
                  ).toLocaleString()}{" "}
                  DDRC
                </span>
              </div>

              {/* Progress Bar */}
              <div className="p-4 bg-gray-800/50 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">Vesting Progress</span>
                  <span className="text-yellow-400 font-semibold">
                    {Math.min(poolData.progress || 0, 100)}%
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-yellow-600 to-yellow-500 h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.min(poolData.progress || 0, 100)}%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Cliff & Claim Information */}
          <div className="bg-gray-900/95 rounded-2xl border border-yellow-600/20 p-6">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center space-x-2">
              <Shield className="w-6 h-6 text-yellow-500" />
              <span>Cliff & Claim Status</span>
            </h2>

            {cliffInfo ? (
              <div className="space-y-6">
                {/* Cliff Status */}
                <div
                  className={`p-4 rounded-lg border ${
                    cliffInfo.beforeCliff
                      ? "bg-red-900/20 border-red-600/30"
                      : "bg-green-900/20 border-green-600/30"
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-3">
                    {cliffInfo.beforeCliff ? (
                      <Timer className="w-6 h-6 text-red-400" />
                    ) : (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    )}
                    <h3 className="text-lg font-bold text-white">
                      {cliffInfo.beforeCliff
                        ? "Cliff Period Active"
                        : "Cliff Period Passed"}
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Cliff End Date:</span>
                      <span className="text-white font-mono">
                        {cliffInfo.cliffDate.toLocaleDateString()}{" "}
                        {cliffInfo.cliffDate.toLocaleTimeString()}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Current Status:</span>
                      <span
                        className={`font-semibold ${
                          cliffInfo.beforeCliff
                            ? "text-red-400"
                            : "text-green-400"
                        }`}
                      >
                        {cliffInfo.beforeCliff ? "Before Cliff" : "After Cliff"}
                      </span>
                    </div>

                    {cliffInfo.beforeCliff && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Time Remaining:</span>
                        <span className="text-orange-400 font-semibold">
                          {formatTimeRemaining(cliffInfo.timeUntilCliff)}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Claim Status */}
                <div className="p-4 bg-gray-800/50 rounded-lg">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center space-x-2">
                    <Wallet className="w-5 h-5 text-yellow-500" />
                    <span>Claim Status</span>
                  </h3>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Can Claim Now:</span>
                      <span
                        className={`font-bold ${
                          cliffInfo.canClaim && isBeneficiaryConnected ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {cliffInfo.canClaim && isBeneficiaryConnected ? "Yes" : "No"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Beneficiary Wallet Connected:</span>
                      <span
                        className={`font-bold ${
                          isBeneficiaryConnected ? "text-green-400" : "text-red-400"
                        }`}
                      >
                        {isBeneficiaryConnected ? "Yes" : "No"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-400">Claimable Amount:</span>
                      <span className="text-white font-bold">
                        {Math.round(
                          parseFloat(poolData.claimable) || 0
                        ).toLocaleString()}{" "}
                        DDRC
                      </span>
                    </div>

                    {/* Show current connected wallet if different */}
                    {isConnected && !isBeneficiaryConnected && (
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-400">Connected Wallet:</span>
                        <span className="text-orange-400 font-mono">
                          {connectedAddress ? 
                            `${connectedAddress.slice(0, 8)}...${connectedAddress.slice(-6)}` : 
                            "Unknown"
                          }
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Warning/Info Messages */}
                {cliffInfo.beforeCliff && (
                  <div className="bg-orange-900/20 border border-orange-600/30 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-orange-400 mt-0.5" />
                      <div>
                        <h4 className="text-orange-300 font-semibold mb-1">
                          Cliff Period Notice
                        </h4>
                        <p className="text-orange-200 text-sm">
                          You cannot claim tokens until the cliff period ends.
                          Please wait until{" "}
                          {cliffInfo.cliffDate.toLocaleDateString()} to claim
                          your allocation.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {!cliffInfo.beforeCliff &&
                  parseFloat(poolData.claimable) === 0 && (
                    <div className="bg-blue-900/20 border border-blue-600/30 rounded-lg p-4">
                      <div className="flex items-start space-x-3">
                        <Info className="w-5 h-5 text-blue-400 mt-0.5" />
                        <div>
                          <h4 className="text-blue-300 font-semibold mb-1">
                            No Tokens Available
                          </h4>
                          <p className="text-blue-200 text-sm">
                            There are currently no tokens available to claim
                            from this allocation.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                {/* Wrong wallet warning */}
                {isConnected && !isBeneficiaryConnected && (
                  <div className="bg-red-900/20 border border-red-600/30 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
                      <div>
                        <h4 className="text-red-300 font-semibold mb-1">
                          Wrong Wallet Connected
                        </h4>
                        <p className="text-red-200 text-sm">
                          Please connect the beneficiary wallet ({`${poolData.wallet.slice(0, 8)}...${poolData.wallet.slice(-6)}`}) to claim your tokens.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Contract Information */}
                <div className="p-4 bg-gray-800/30 rounded-lg">
                  <h4 className="text-white font-semibold mb-2">
                    Contract Details
                  </h4>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">
                      Contract Address:
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-300 font-mono text-xs">
                        {`${contractAddress.slice(
                          0,
                          8
                        )}...${contractAddress.slice(-6)}`}
                      </span>
                      <button
                        onClick={() => copyToClipboard(contractAddress)}
                        className="text-gray-400 hover:text-yellow-500 transition-colors"
                      >
                        {copied ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                      <a
                        href={`https://sepolia.etherscan.io/address/${contractAddress}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-yellow-500 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <p className="text-red-300">Unable to load cliff information</p>
              </div>
            )}
          </div>
        </div>

        {/* Claim Button */}
        <div className="mt-8 text-center">
          <button
            onClick={handleClaim}
            disabled={
              claimLoading ||
              !isBeneficiaryConnected ||
              !cliffInfo?.canClaim ||
              parseFloat(poolData.claimable) === 0
            }
            className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-lg font-bold px-8 py-4 rounded-xl hover:from-yellow-500 hover:to-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg"
          >
            <div className="flex items-center space-x-3">
              {claimLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Processing Claim...</span>
                </>
              ) : (
                <>
                  <TrendingUp className="w-5 h-5" />
                  <span>
                    {!isBeneficiaryConnected
                      ? "Connect Beneficiary Wallet"
                      : cliffInfo?.beforeCliff
                      ? "Cliff Period Active"
                      : parseFloat(poolData.claimable) === 0
                      ? "No Tokens Available"
                      : `Claim ${Math.round(
                          parseFloat(poolData.claimable)
                        ).toLocaleString()} DDRC`}
                  </span>
                </>
              )}
            </div>
          </button>

          <p className="text-gray-400 text-sm mt-4">
            By claiming, you acknowledge that you understand the vesting terms
            and conditions.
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

export default ClaimDetailsPage;
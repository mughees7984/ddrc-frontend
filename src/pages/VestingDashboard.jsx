// import React, { useState } from "react";
// import { ethers } from "ethers";
// import { useNavigate } from "react-router";
// import {
//   Wallet,
//   RefreshCw,
//   ChevronRight,
//   AlertCircle,
//   CheckCircle,
//   Clock,
//   TrendingUp,
//   Eye,
//   Loader2,
//   X,
// } from "lucide-react";
// import useVestingContract from "../hooks/useVestingContract";
// import { useWallet } from "../context/WalletContext";
// import vestingAbi from "../abis/Vesting.json";
// import CSVExport from "../components/CSVExport";

// const VestingDashboard = () => {
//   const { allocations, fetchAllocations, loading } = useVestingContract();
//   const navigate = useNavigate();

//   // Use shared wallet context
//   const {
//     isConnected,
//     account: userAddress,
//     signer,
//     formatAddress,
//     isAddressMatch,
//     error: walletError,
//   } = useWallet();

//   // CSV Export Callbacks
//   const handleExportStart = () => {
//     console.log("Starting CSV export...");
//   };

//   const handleExportComplete = (filename) => {
//     console.log(`CSV exported successfully: ${filename}`);
//     // You could add a success toast notification here
//   };

//   const handleExportError = (error) => {
//     console.error("CSV export failed:", error);
//     alert(`Export failed: ${error}`);
//   };

//   // Navigate to claim details page with pool data
//   const handleClaimNavigation = (pool) => {
//     if (!isConnected) {
//       alert("Please connect your wallet first");
//       return;
//     }

//     if (!isAddressMatch(pool.wallet)) {
//       alert("This allocation is not for your connected wallet address");
//       return;
//     }

//     if (parseFloat(pool.claimable) === 0) {
//       alert("No tokens available to claim");
//       return;
//     }

//     // Navigate to claim details page with pool data
//     navigate("/claim-details-page", {
//       state: {
//         poolData: pool,
//         contractAddress: "0x43D360889084c4ABF2F3637F57a8c8b16f12F0bf",
//       },
//     });
//   };

//   // Helper function to determine if claim button should be enabled
//   const canClaim = (pool) => {
//     if (!isConnected) return false;
//     if (parseFloat(pool.claimable) === 0) return false;
//     if (!isAddressMatch(pool.wallet)) return false;
//     return true;
//   };

//   // Helper function to get claim button text
//   const getClaimButtonText = (pool) => {
//     if (!isConnected) return "Connect";
//     if (parseFloat(pool.claimable) === 0) return "No Tokens";
//     if (!isAddressMatch(pool.wallet)) return "Not Yours";
//     return "Claim";
//   };

//   // Totals
//   const totalAllocated = allocations.reduce((sum, pool) => {
//     const amount = parseFloat(pool.total || "0");
//     return sum + amount;
//   }, 0);

//   const totalClaimable = allocations.reduce((sum, pool) => {
//     const amount = parseFloat(pool.claimable || "0");
//     return sum + amount;
//   }, 0);

//   const totalClaimed = allocations.reduce((sum, pool) => {
//     const amount = parseFloat(pool.claimed || "0");
//     return sum + amount;
//   }, 0);

//   const overallProgress =
//     totalAllocated > 0
//       ? Math.round(((totalClaimable + totalClaimed) / totalAllocated) * 100)
//       : 0;

//   if (loading && allocations.length === 0) {
//     return (
//       <div className="min-h-screen bg-black flex items-center justify-center">
//         <div className="text-center">
//           <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mx-auto mb-4" />
//           <p className="text-white text-xl">Loading vesting data...</p>
//           <p className="text-gray-400">Connecting to Sepolia network</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-black pt-5 relative overflow-hidden">
//       {/* Background */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-600 rounded-full blur-3xl animate-pulse"></div>
//         <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
//       </div>

//       <div className="relative z-10 container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
//         {/* Header */}
//         <div className="mb-6 sm:mb-4">
//           <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6">
//             <div className="flex items-center space-x-3">
//               <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
//                 <span className="text-black font-bold text-lg">D</span>
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-white">
//                   DDRC Vesting Dashboard
//                 </h1>
//                 <p className="text-gray-400 text-sm">
//                   Transparent token distribution tracking
//                 </p>
//               </div>
//             </div>

//             {/* Export Button - Using the new CSVExport component */}
//             <div className="mt-4 sm:mt-0">
//               <CSVExport
//                 data={allocations}
//                 filename="ddrc_vesting_allocations"
//                 buttonText="Export CSV"
//                 onExportStart={handleExportStart}
//                 onExportComplete={handleExportComplete}
//                 onExportError={handleExportError}
//               />
//             </div>
//           </div>

//           {/* Error */}
//           {walletError && (
//             <div className="bg-red-900/50 border border-red-600/50 rounded-lg p-4 mb-6 flex items-center space-x-2">
//               <AlertCircle className="w-5 h-5 text-red-400" />
//               <span className="text-red-200 text-sm">{walletError}</span>
//             </div>
//           )}

//           {/* Summary */}
//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//             <div className="bg-gray-900/90 rounded-xl p-4 border border-yellow-600/30">
//               <TrendingUp className="w-6 h-6 text-yellow-500 mb-2" />
//               <p className="text-gray-400 text-sm">Total Allocated</p>
//               <p className="text-white text-xl font-bold">
//                 {Math.round(totalAllocated).toLocaleString()}
//               </p>
//             </div>
//             <div className="bg-gray-900/90 rounded-xl p-4 border border-green-600/30">
//               <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
//               <p className="text-gray-400 text-sm">Total Claimable</p>
//               <p className="text-white text-xl font-bold">
//                 {Math.round(totalClaimable).toLocaleString()}
//               </p>
//             </div>
//             <div className="bg-gray-900/90 rounded-xl p-4 border border-blue-600/30">
//               <Clock className="w-6 h-6 text-blue-500 mb-2" />
//               <p className="text-gray-400 text-sm">Total Claimed</p>
//               <p className="text-white text-xl font-bold">
//                 {Math.round(totalClaimed).toLocaleString()}
//               </p>
//             </div>
//             <div className="bg-gray-900/90 rounded-xl p-4 border border-purple-600/30">
//               <Eye className="w-6 h-6 text-purple-500 mb-2" />
//               <p className="text-gray-400 text-sm">Progress</p>
//               <p className="text-white text-xl font-bold">{overallProgress}%</p>
//             </div>
//           </div>
//         </div>

//         {/* Desktop Table */}
//         <div className="hidden lg:block overflow-x-auto mb-8">
//           <div className="min-w-[900px] bg-gray-900/95 rounded-3xl border border-yellow-600/20">
//             <div className="bg-yellow-600/10 border-b border-yellow-600/30 px-8 py-6">
//               <div className="grid grid-cols-8 gap-4 text-white font-bold text-lg">
//                 <div className="col-span-2">Pool</div>
//                 <div>Beneficiary</div>
//                 <div>Total</div>
//                 <div>Claimable</div>
//                 <div>Claimed</div>
//                 <div>Progress</div>
//                 <div>Action</div>
//               </div>
//             </div>

//             <div className="divide-y divide-gray-700/50">
//               {allocations.map((pool, i) => (
//                 <div
//                   key={pool.id || i}
//                   className="grid grid-cols-8 gap-4 px-8 py-6 text-base hover:bg-yellow-600/5"
//                 >
//                   <div className="col-span-2 flex items-center space-x-3">
//                     <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
//                       <span className="text-yellow-400 font-bold text-sm">
//                         {pool.pool
//                           .split(" ")
//                           .map((w) => w[0])
//                           .join("")
//                           .substring(0, 3)}
//                       </span>
//                     </div>
//                     <div>
//                       <p className="text-white font-semibold">{pool.pool}</p>
//                       <p className="text-gray-400 text-sm">DDRC Allocation</p>
//                       {/* Show if this allocation belongs to connected wallet */}
//                       {isConnected && isAddressMatch(pool.wallet) && (
//                         <p className="text-green-400 text-xs font-semibold">
//                           Your Allocation
//                         </p>
//                       )}
//                     </div>
//                   </div>

//                   <div className="flex items-center">
//                     <p className="text-gray-400 font-mono text-sm">
//                       {pool.wallet === "N/A" || pool.wallet === "-"
//                         ? "N/A"
//                         : `${pool.wallet.slice(0, 6)}...${pool.wallet.slice(
//                             -4
//                           )}`}
//                     </p>
//                   </div>

//                   <div className="text-right">
//                     <p className="text-white font-bold">
//                       {Math.round(parseFloat(pool.total) || 0).toLocaleString()}
//                     </p>
//                     <p className="text-gray-400 text-sm">DDRC</p>
//                   </div>

//                   <div className="text-right">
//                     <p className="text-green-400 font-bold">
//                       {Math.round(
//                         parseFloat(pool.claimable) || 0
//                       ).toLocaleString()}
//                     </p>
//                     <p className="text-gray-400 text-sm">DDRC</p>
//                   </div>

//                   <div className="text-right">
//                     <p className="text-blue-400 font-bold">
//                       {Math.round(
//                         parseFloat(pool.claimed) || 0
//                       ).toLocaleString()}
//                     </p>
//                     <p className="text-gray-400 text-sm">DDRC</p>
//                   </div>

//                   <div>
//                     <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
//                       <div
//                         className="bg-yellow-500 h-full rounded-full"
//                         style={{
//                           width: `${Math.min(pool.progress || 0, 100)}%`,
//                         }}
//                       ></div>
//                     </div>
//                     <p className="text-yellow-400 text-sm mt-1">
//                       {Math.min(pool.progress || 0, 100)}%
//                     </p>
//                   </div>

//                   <div className="flex items-center">
//                     <button
//                       onClick={() => handleClaimNavigation(pool)}
//                       disabled={!canClaim(pool)}
//                       className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-sm font-semibold px-4 py-2 rounded-lg hover:from-yellow-500 hover:to-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
//                     >
//                       <div className="flex items-center space-x-2">
//                         <span>{getClaimButtonText(pool)}</span>
//                         <ChevronRight className="w-4 h-4" />
//                       </div>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Mobile Cards */}
//         <div className="lg:hidden space-y-4 mb-8">
//           {allocations.map((pool, i) => (
//             <div
//               key={pool.id || i}
//               className={`bg-gray-900/95 rounded-2xl border p-4 ${
//                 isConnected && isAddressMatch(pool.wallet)
//                   ? "border-green-600/50 bg-green-900/10"
//                   : "border-yellow-600/20"
//               }`}
//             >
//               <div className="flex items-start justify-between mb-4">
//                 <div className="flex items-center space-x-3 flex-1 min-w-0">
//                   <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
//                     <span className="text-yellow-400 font-bold text-sm">
//                       {pool.pool
//                         .split(" ")
//                         .map((w) => w[0])
//                         .join("")
//                         .substring(0, 3)}
//                     </span>
//                   </div>
//                   <div className="min-w-0 flex-1">
//                     <p className="text-white font-semibold text-sm leading-tight">
//                       {pool.pool}
//                     </p>
//                     <p className="text-gray-400 text-xs">DDRC Allocation</p>
//                     {/* Show if this allocation belongs to connected wallet */}
//                     {isConnected && isAddressMatch(pool.wallet) && (
//                       <p className="text-green-400 text-xs font-semibold">
//                         Your Allocation
//                       </p>
//                     )}
//                   </div>
//                 </div>
//                 <button
//                   onClick={() => handleClaimNavigation(pool)}
//                   disabled={!canClaim(pool)}
//                   className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-xs font-semibold px-3 py-1.5 rounded-lg hover:from-yellow-500 hover:to-yellow-400 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 min-w-[80px] flex items-center justify-center"
//                 >
//                   {getClaimButtonText(pool)}
//                 </button>
//               </div>

//               <div className="grid grid-cols-2 gap-6 mb-4">
//                 <div>
//                   <p className="text-gray-400 text-xs mb-1">Total Allocated</p>
//                   <p className="text-white font-bold text-sm">
//                     {Math.round(parseFloat(pool.total) || 0).toLocaleString()}{" "}
//                     DDRC
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-gray-400 text-xs mb-1">Claimable</p>
//                   <p className="text-green-400 font-bold text-sm">
//                     {Math.round(
//                       parseFloat(pool.claimable) || 0
//                     ).toLocaleString()}{" "}
//                     DDRC
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-gray-400 text-xs mb-1">Claimed</p>
//                   <p className="text-blue-400 font-bold text-sm">
//                     {Math.round(parseFloat(pool.claimed) || 0).toLocaleString()}{" "}
//                     DDRC
//                   </p>
//                 </div>
//                 <div>
//                   <p className="text-gray-400 text-xs mb-1">Beneficiary</p>
//                   <p className="text-gray-400 font-mono text-xs">
//                     {pool.wallet === "N/A" || pool.wallet === "-"
//                       ? "N/A"
//                       : `${pool.wallet.slice(0, 6)}...${pool.wallet.slice(-4)}`}
//                   </p>
//                 </div>
//               </div>

//               <div>
//                 <div className="flex justify-between items-center mb-2">
//                   <p className="text-gray-400 text-xs">Progress</p>
//                   <p className="text-yellow-400 text-xs font-semibold">
//                     {Math.min(pool.progress || 0, 100)}%
//                   </p>
//                 </div>
//                 <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
//                   <div
//                     className="bg-yellow-500 h-full rounded-full"
//                     style={{
//                       width: `${Math.min(pool.progress || 0, 100)}%`,
//                     }}
//                   ></div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default VestingDashboard;


import React, { useState } from "react";
import { ethers } from "ethers";
import { useNavigate } from "react-router";
import {
  Wallet,
  RefreshCw,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Clock,
  TrendingUp,
  Eye,
  Loader2,
} from "lucide-react";
import useVestingContract from "../hooks/useVestingContract";
import { useWallet } from "../context/WalletContext";
import vestingAbi from "../abis/Vesting.json";
import CSVExport from "../components/CSVExport";

const VestingDashboard = () => {
  const { allocations, fetchAllocations, loading } = useVestingContract();
  const navigate = useNavigate();

  // Use shared wallet context
  const {
    isConnected,
    account: userAddress,
    signer,
    formatAddress,
    isAddressMatch,
    error: walletError,
  } = useWallet();

  // CSV Export Callbacks
  const handleExportStart = () => {
    console.log("Starting CSV export...");
  };

  const handleExportComplete = (filename) => {
    console.log(`CSV exported successfully: ${filename}`);
  };

  const handleExportError = (error) => {
    console.error("CSV export failed:", error);
    alert(`Export failed: ${error}`);
  };

  // Navigate to claim details page with pool data
  const handleClaimNavigation = (pool) => {
    navigate("/claim-details-page", {
      state: {
        poolData: pool,
        contractAddress: "0x43D360889084c4ABF2F3637F57a8c8b16f12F0bf",
      },
    });
  };

  // Totals
  const totalAllocated = allocations.reduce((sum, pool) => {
    const amount = parseFloat(pool.total || "0");
    return sum + amount;
  }, 0);

  const totalClaimable = allocations.reduce((sum, pool) => {
    const amount = parseFloat(pool.claimable || "0");
    return sum + amount;
  }, 0);

  const totalClaimed = allocations.reduce((sum, pool) => {
    const amount = parseFloat(pool.claimed || "0");
    return sum + amount;
  }, 0);

  const overallProgress =
    totalAllocated > 0
      ? Math.round(((totalClaimable + totalClaimed) / totalAllocated) * 100)
      : 0;

  if (loading && allocations.length === 0) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-yellow-500 animate-spin mx-auto mb-4" />
          <p className="text-white text-xl">Loading vesting data...</p>
          <p className="text-gray-400">Connecting to Sepolia network</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-5 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-3 sm:px-4 lg:px-6 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="mb-6 sm:mb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-600 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-black font-bold text-lg">D</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  DDRC Vesting Dashboard
                </h1>
                <p className="text-gray-400 text-sm">
                  Transparent token distribution tracking
                </p>
              </div>
            </div>

            {/* Export Button */}
            <div className="mt-4 sm:mt-0">
              <CSVExport
                data={allocations}
                filename="ddrc_vesting_allocations"
                buttonText="Export CSV"
                onExportStart={handleExportStart}
                onExportComplete={handleExportComplete}
                onExportError={handleExportError}
              />
            </div>
          </div>

          {/* Error */}
          {walletError && (
            <div className="bg-red-900/50 border border-red-600/50 rounded-lg p-4 mb-6 flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-red-400" />
              <span className="text-red-200 text-sm">{walletError}</span>
            </div>
          )}

          {/* Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-900/90 rounded-xl p-4 border border-yellow-600/30">
              <TrendingUp className="w-6 h-6 text-yellow-500 mb-2" />
              <p className="text-gray-400 text-sm">Total Allocated</p>
              <p className="text-white text-xl font-bold">
                {Math.round(totalAllocated).toLocaleString()}
              </p>
            </div>
            <div className="bg-gray-900/90 rounded-xl p-4 border border-green-600/30">
              <CheckCircle className="w-6 h-6 text-green-500 mb-2" />
              <p className="text-gray-400 text-sm">Total Claimable</p>
              <p className="text-white text-xl font-bold">
                {Math.round(totalClaimable).toLocaleString()}
              </p>
            </div>
            <div className="bg-gray-900/90 rounded-xl p-4 border border-blue-600/30">
              <Clock className="w-6 h-6 text-blue-500 mb-2" />
              <p className="text-gray-400 text-sm">Total Claimed</p>
              <p className="text-white text-xl font-bold">
                {Math.round(totalClaimed).toLocaleString()}
              </p>
            </div>
            <div className="bg-gray-900/90 rounded-xl p-4 border border-purple-600/30">
              <Eye className="w-6 h-6 text-purple-500 mb-2" />
              <p className="text-gray-400 text-sm">Progress</p>
              <p className="text-white text-xl font-bold">{overallProgress}%</p>
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block overflow-x-auto mb-8">
          <div className="min-w-[900px] bg-gray-900/95 rounded-3xl border border-yellow-600/20">
            <div className="bg-yellow-600/10 border-b border-yellow-600/30 px-8 py-6">
              <div className="grid grid-cols-8 gap-4 text-white font-bold text-lg">
                <div className="col-span-2">Pool</div>
                <div>Beneficiary</div>
                <div>Total</div>
                <div>Claimable</div>
                <div>Claimed</div>
                <div>Progress</div>
                <div>Action</div>
              </div>
            </div>

            <div className="divide-y divide-gray-700/50">
              {allocations.map((pool, i) => (
                <div
                  key={pool.id || i}
                  className="grid grid-cols-8 gap-4 px-8 py-6 text-base hover:bg-yellow-600/5"
                >
                  <div className="col-span-2 flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
                      <span className="text-yellow-400 font-bold text-sm">
                        {pool.pool
                          .split(" ")
                          .map((w) => w[0])
                          .join("")
                          .substring(0, 3)}
                      </span>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{pool.pool}</p>
                      <p className="text-gray-400 text-sm">DDRC Allocation</p>
                      {isConnected && isAddressMatch(pool.wallet) && (
                        <p className="text-green-400 text-xs font-semibold">
                          Your Allocation
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center">
                    <p className="text-gray-400 font-mono text-sm">
                      {pool.wallet === "N/A" || pool.wallet === "-"
                        ? "N/A"
                        : `${pool.wallet.slice(0, 6)}...${pool.wallet.slice(
                            -4
                          )}`}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-white font-bold">
                      {Math.round(parseFloat(pool.total) || 0).toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-sm">DDRC</p>
                  </div>

                  <div className="text-right">
                    <p className="text-green-400 font-bold">
                      {Math.round(parseFloat(pool.claimable) || 0).toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-sm">DDRC</p>
                  </div>

                  <div className="text-right">
                    <p className="text-blue-400 font-bold">
                      {Math.round(parseFloat(pool.claimed) || 0).toLocaleString()}
                    </p>
                    <p className="text-gray-400 text-sm">DDRC</p>
                  </div>

                  <div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div
                        className="bg-yellow-500 h-full rounded-full"
                        style={{ width: `${Math.min(pool.progress || 0, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-yellow-400 text-sm mt-1">
                      {Math.min(pool.progress || 0, 100)}%
                    </p>
                  </div>

                  <div className="flex items-center">
                    <button
                      onClick={() => handleClaimNavigation(pool)}
                      className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-sm font-semibold px-4 py-2 rounded-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300"
                    >
                      <div className="flex items-center space-x-2">
                        <span>Claim</span>
                        <ChevronRight className="w-4 h-4" />
                      </div>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Cards */}
        <div className="lg:hidden space-y-4 mb-8">
          {allocations.map((pool, i) => (
            <div
              key={pool.id || i}
              className={`bg-gray-900/95 rounded-2xl border p-4 ${
                isConnected && isAddressMatch(pool.wallet)
                  ? "border-green-600/50 bg-green-900/10"
                  : "border-yellow-600/20"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-yellow-600/20 rounded-lg flex items-center justify-center">
                    <span className="text-yellow-400 font-bold text-sm">
                      {pool.pool
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .substring(0, 3)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-white font-semibold text-sm leading-tight">
                      {pool.pool}
                    </p>
                    <p className="text-gray-400 text-xs">DDRC Allocation</p>
                    {isConnected && isAddressMatch(pool.wallet) && (
                      <p className="text-green-400 text-xs font-semibold">
                        Your Allocation
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleClaimNavigation(pool)}
                  className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-black text-xs font-semibold px-3 py-1.5 rounded-lg hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300 min-w-[80px] flex items-center justify-center space-x-1"
                >
                  <span>Claim</span>
                  <ChevronRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Total Allocated</p>
                  <p className="text-white font-bold text-sm">
                    {Math.round(parseFloat(pool.total) || 0).toLocaleString()} DDRC
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Claimable</p>
                  <p className="text-green-400 font-bold text-sm">
                    {Math.round(parseFloat(pool.claimable) || 0).toLocaleString()} DDRC
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Claimed</p>
                  <p className="text-blue-400 font-bold text-sm">
                    {Math.round(parseFloat(pool.claimed) || 0).toLocaleString()} DDRC
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Beneficiary</p>
                  <p className="text-gray-400 font-mono text-xs">
                    {pool.wallet === "N/A" || pool.wallet === "-"
                      ? "N/A"
                      : `${pool.wallet.slice(0, 6)}...${pool.wallet.slice(-4)}`}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-gray-400 text-xs">Progress</p>
                  <p className="text-yellow-400 text-xs font-semibold">
                    {Math.min(pool.progress || 0, 100)}%
                  </p>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-yellow-500 h-full rounded-full"
                    style={{ width: `${Math.min(pool.progress || 0, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VestingDashboard;

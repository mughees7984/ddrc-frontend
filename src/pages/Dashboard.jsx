import React, { useState, useEffect } from "react";
import {
  BarChart3,
  Vote,
  ExternalLink,
  TrendingUp,
  Users,
  DollarSign,
  Loader2,
  RefreshCw,
} from "lucide-react";
import useVestingContract from "../hooks/useVestingContract"; // Adjust path as needed
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { allocations, fetchAllocations, loading } = useVestingContract();
  const [stats, setStats] = useState({
    totalSupply: 0,
    totalAllocated: 0,
    totalReleased: 0,
    activePools: 0,
    holders: 2547, // Keep as static for now since we don't have holder data from contract
    marketCap: 125.6, // Keep as static for now
  });
  const [isRefreshing, setIsRefreshing] = useState(false);
  const navigate = useNavigate();

  // Calculate stats from contract data
  useEffect(() => {
    if (allocations && allocations.length > 0) {
      const totalAllocated = allocations.reduce((sum, allocation) => {
        const amount =
          parseFloat(allocation.total.toString().replace(/,/g, "")) || 0;
        return sum + amount;
      }, 0);

      const totalReleased = allocations.reduce((sum, allocation) => {
        const amount =
          parseFloat(allocation.released.toString().replace(/,/g, "")) || 0;
        return sum + amount;
      }, 0);

      setStats((prev) => ({
        ...prev,
        totalSupply: 1000000, // DDRC total supply from your contract
        totalAllocated,
        totalReleased,
        activePools: allocations.length,
      }));
    }
  }, [allocations]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-yellow-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-yellow-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Side - Dashboard */}
          <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
            {/* Hero Section */}
            <div className="text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start mb-4">
                <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight">
                  DDRC Dashboard
                </h1>
              </div>
              <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 leading-relaxed">
                Empowering access, rewards, and governance through a{" "}
                <span className="text-yellow-400 font-semibold">
                  transparent, utility-first token
                </span>{" "}
                on Ethereum
              </p>
            </div>
          </div>

          {/* Right Side - Hero Image */}
          <div className="flex justify-center order-1 lg:order-2 lg:justify-end">
            <div className="relative">
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-yellow-500/20 rounded-full blur-2xl sm:blur-3xl scale-150"></div>

              {/* Main Logo - Responsive sizes */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 bg-gradient-to-br from-yellow-600 via-yellow-500 to-yellow-400 rounded-full flex items-center justify-center shadow-2xl shadow-yellow-500/40">
                <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 bg-gray-900 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <span className="text-black font-bold text-2xl sm:text-3xl lg:text-4xl">
                        D
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-xl sm:text-2xl">
                      DDRC
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1 sm:mt-2 leading-tight">
                      Distributed Digital
                      <br />
                      Resource Coin
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Elements - Responsive positions */}
              <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-12 h-12 sm:w-16 sm:h-16 bg-blue-500/30 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-3 -left-3 sm:-bottom-6 sm:-left-6 w-8 h-8 sm:w-12 sm:h-12 bg-purple-500/30 rounded-full animate-pulse delay-300"></div>
              <div className="absolute top-1/2 -left-4 sm:-left-8 w-6 h-6 sm:w-8 sm:h-8 bg-green-500/30 rounded-full animate-pulse delay-700"></div>
            </div>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <button
            onClick={() => navigate("/vesting-dashboard")}
            className="bg-yellow-500 text-black px-40 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
          >
            Vesting Dashboard
          </button>
        </div>

        {/* Bottom Description */}
        <div className="mt-12 sm:mt-16 text-center max-w-4xl mx-auto">
          <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed px-4 sm:px-0">
            DDRC (Distributed Digital Resource Coin) is a mission-driven digital
            currency designed to power a decentralized resource economy—where
            every contribution counts, and every user is a stakeholder.
          </p>
        </div>

        {/* Contract Stats Cards */}
        {/* Contract Stats Cards */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {/* Total Supply */}
          <div className="relative group h-full">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-600/0 to-yellow-500/0 group-hover:from-yellow-600/50 group-hover:to-yellow-500/30 rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-700 group-hover:border-yellow-600/50 transition-all duration-300 h-full flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-yellow-400 font-semibold text-base sm:text-lg">
                  Total Supply
                </h3>
                <TrendingUp className="w-5 h-5 text-yellow-400" />
              </div>
              <p className="text-white text-xl sm:text-2xl font-bold">
                {stats.totalSupply.toLocaleString()} DDRC
              </p>
            </div>
          </div>

          {/* Total Allocated */}
          <div className="relative group h-full">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600/0 to-green-500/0 group-hover:from-green-600/50 group-hover:to-green-500/30 rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-700 group-hover:border-green-600/50 transition-all duration-300 h-full flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-green-400 font-semibold text-base sm:text-lg">
                  Total Allocated
                </h3>
                <BarChart3 className="w-5 h-5 text-green-400" />
              </div>
              <p className="text-white text-xl sm:text-2xl font-bold">
                {Math.round(stats.totalAllocated).toLocaleString()} DDRC
              </p>
              <p className="text-gray-400 text-xs mt-1">
                {/* {stats.totalSupply > 0
                  ? `${Math.round(
                      (stats.totalAllocated / stats.totalSupply) * 100
                    )}% of supply`
                  : "Calculating..."} */}
              </p>
            </div>
          </div>

          {/* Total Released */}
          <div className="relative group h-full">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/0 to-blue-500/0 group-hover:from-blue-600/50 group-hover:to-blue-500/30 rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-700 group-hover:border-blue-600/50 transition-all duration-300 h-full flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-blue-400 font-semibold text-base sm:text-lg">
                  Total Released
                </h3>
                <Vote className="w-5 h-5 text-blue-400" />
              </div>
              <p className="text-white text-xl sm:text-2xl font-bold">
                {Math.round(stats.totalReleased).toLocaleString()} DDRC
              </p>
            </div>
          </div>

          {/* Active Pools */}
          <div className="relative group h-full">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600/0 to-purple-500/0 group-hover:from-purple-600/50 group-hover:to-purple-500/30 rounded-xl sm:rounded-2xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <div className="relative bg-gray-800/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-700 group-hover:border-purple-600/50 transition-all duration-300 h-full flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-purple-400 font-semibold text-base sm:text-lg">
                  Active Pools
                </h3>
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <p className="text-white text-xl sm:text-2xl font-bold">
                {stats.activePools}
              </p>
              <p className="text-gray-400 text-xs mt-1">Vesting schedules</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

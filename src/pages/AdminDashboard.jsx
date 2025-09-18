import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Lock, 
  Clock, 
  CheckCircle, 
  Users, 
  BarChart3, 
  Coins, 
  RefreshCw,
  Eye,
  Calendar,
  Wallet,
  Shield,
  Target,
  Crown,
  Zap
} from 'lucide-react';
import useVestingContract from '../hooks/useVestingContract';
import AuditReports from '../components/AuditReports';

export default function AdminDashboard() {
  const { allocations, loading, fetchAllocations } = useVestingContract();
  const [refreshing, setRefreshing] = useState(false);
  const [hasInitialLoad, setHasInitialLoad] = useState(false);

  // Track initial load to prevent blinking
  useEffect(() => {
    if (!loading && allocations.length >= 0) {
      setHasInitialLoad(true);
    }
  }, [loading, allocations]);

 

  // Calculate comprehensive platform statistics with error handling
  const calculateStats = () => {
    if (!allocations || allocations.length === 0) {
      return {
        totalTokens: 0,
        totalLocked: 0,
        totalClaimable: 0,
        totalClaimed: 0,
        totalReleased: 0,
        lockedPercentage: 0,
        releasedPercentage: 0,
        claimedPercentage: 0
      };
    }

    const stats = allocations.reduce((acc, allocation) => {
      try {
        const total = parseFloat(allocation.total || 0);
        const claimable = parseFloat(allocation.claimable || 0);
        const claimed = parseFloat(allocation.claimed || 0);
        const locked = Math.max(0, total - claimable - claimed);

        acc.totalTokens += total;
        acc.totalLocked += locked;
        acc.totalClaimable += claimable;
        acc.totalClaimed += claimed;
        acc.totalReleased += (claimable + claimed);
      } catch (error) {
        console.error('Error calculating stats for allocation:', allocation, error);
      }

      return acc;
    }, {
      totalTokens: 0,
      totalLocked: 0,
      totalClaimable: 0,
      totalClaimed: 0,
      totalReleased: 0
    });

    // Calculate percentages safely
    stats.lockedPercentage = stats.totalTokens > 0 ? (stats.totalLocked / stats.totalTokens) * 100 : 0;
    stats.releasedPercentage = stats.totalTokens > 0 ? (stats.totalReleased / stats.totalTokens) * 100 : 0;
    stats.claimedPercentage = stats.totalTokens > 0 ? (stats.totalClaimed / stats.totalTokens) * 100 : 0;

    return stats;
  };

  const stats = calculateStats();

  const formatNumber = (num) => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(2) + 'B';
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(2) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return Math.round(num).toLocaleString();
  };

  const StatCard = ({ title, value, subtitle, icon: Icon, percentage }) => (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-yellow-500/30 transition-all duration-300 group">
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <div className="relative p-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-slate-400 text-sm font-medium mb-2 uppercase tracking-wide">{title}</p>
            <p className="text-3xl font-bold text-white mb-1">
              {formatNumber(value)}
            </p>
            <p className="text-yellow-500 text-sm font-medium">{subtitle}</p>
            {percentage !== undefined && (
              <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-400 mb-2">
                  <span>Distribution</span>
                  <span>{percentage.toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-700/50 rounded-full h-1.5">
                  <div 
                    className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-1.5 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  ></div>
                </div>
              </div>
            )}
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
            <Icon className="w-6 h-6 text-slate-900" />
          </div>
        </div>
      </div>
    </div>
  );

  const AllocationCard = ({ allocation }) => {
    if (!allocation) return null;
    
    const total = parseFloat(allocation.total || 0);
    const claimable = parseFloat(allocation.claimable || 0);
    const claimed = parseFloat(allocation.claimed || 0);
    const locked = Math.max(0, total - claimable - claimed);
    const progress = allocation.progress || 0;
    
    return (
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-slate-800/90 backdrop-blur-sm rounded-xl border border-slate-700/50 p-6 hover:border-yellow-500/30 transition-all duration-300 group">
        {/* Subtle hover effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 via-transparent to-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="relative">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-slate-900 font-bold text-sm">
                  {allocation.pool ? allocation.pool.split(" ").map(w => w[0]).join("").substring(0, 3) : 'DDR'}
                </span>
              </div>
              <div>
                <h3 className="font-bold text-lg text-white mb-1">{allocation.pool || 'Unknown Pool'}</h3>
                <p className="text-xs text-slate-400 font-mono bg-slate-800/50 px-2 py-1 rounded">
                  {allocation.wallet ? `${allocation.wallet.slice(0, 6)}...${allocation.wallet.slice(-4)}` : 'No Address'}
                </p>
              </div>
            </div>
            <div className="flex flex-col items-end">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                allocation.cliffPassed 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                  : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
              }`}>
                {allocation.cliffPassed ? 'Completed' : 'Locked'}
              </span>
              <p className="text-xs text-slate-400 mt-1">
                {progress}% released
              </p>
            </div>
          </div>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between items-center py-2 border-b border-slate-700/30">
              <span className="text-slate-400 text-sm flex items-center gap-2">
                <Target className="w-4 h-4" />
                Total Allocation
              </span>
              <span className="font-bold text-white">{formatNumber(total)} DDRC</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-slate-700/30">
              <span className="text-slate-400 text-sm flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                Claimed
              </span>
              <span className="font-semibold text-green-400">{formatNumber(claimed)} DDRC</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b border-slate-700/30">
              <span className="text-slate-400 text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-500" />
                Claimable
              </span>
              <span className="font-semibold text-yellow-500">{formatNumber(claimable)} DDRC</span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-400 text-sm flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-400" />
                Locked
              </span>
              <span className="font-semibold text-slate-300">{formatNumber(locked)} DDRC</span>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm text-slate-400 mb-3">
              <span>Vesting Progress</span>
              <span className="text-yellow-500 font-medium">{progress}%</span>
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${Math.min(progress, 100)}%` }}
              ></div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-slate-700/30">
            <p className="text-xs text-slate-400 flex items-center gap-2">
              <Calendar className="w-3 h-3" />
              Release Schedule: {allocation.releaseTime || 'Not configured'}
            </p>
          </div>
        </div>
      </div>
    );
  };

  // Show loading screen only on initial load
  if (loading && !hasInitialLoad) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFC107' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
        
        <div className="text-center relative z-10">
          <div className="relative mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <span className="text-slate-900 font-bold text-2xl">D</span>
            </div>
            <div className="absolute inset-0 bg-yellow-500/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          <h2 className="text-white text-2xl font-bold mb-2">Loading DDRC Admin Panel</h2>
          <p className="text-slate-400">Fetching blockchain data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background pattern matching your site */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFC107' fill-opacity='0.1'%3E%3Cpath d='m36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      {/* Subtle floating orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/3 left-1/3 w-80 h-80 bg-yellow-500/3 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 p-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-4 mb-3">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl">
                      <span className="text-slate-900 font-bold text-xl">D</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Crown className="w-3 h-3 text-slate-900" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-4xl font-bold text-white mb-1">
                      DDRC Admin Dashboard
                    </h1>
                    <p className="text-slate-400 flex items-center space-x-2">
                      <span>Distributed Digital Resource Coin</span>
                      <span className="text-yellow-500">•</span>
                      <span>Administrative Control Panel</span>
                    </p>
                  </div>
                </div>
              </div>
             
            </div>
          </div>

          {/* Main Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Total Supply"
              value={stats.totalTokens}
              subtitle="DDRC Tokens"
              icon={Coins}
              percentage={100}
            />
            <StatCard
              title="Total Locked"
              value={stats.totalLocked}
              subtitle="Pending Release"
              icon={Lock}
              percentage={stats.lockedPercentage}
            />
            <StatCard
              title="Available to Claim"
              value={stats.totalClaimable}
              subtitle="Ready for Distribution"
              icon={Clock}
              percentage={(stats.totalClaimable / stats.totalTokens) * 100}
            />
            <StatCard
              title="Total Claimed"
              value={stats.totalClaimed}
              subtitle="Successfully Distributed"
              icon={CheckCircle}
              percentage={stats.claimedPercentage}
            />
          </div>

          {/* Platform Overview */}
          <div className="bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8 mb-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <BarChart3 className="w-6 h-6 text-slate-900" />
              </div>
              <h2 className="text-2xl font-bold text-white">Platform Analytics</h2>
            </div>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700/30">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-slate-900" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">{allocations.length}</p>
                <p className="text-slate-400 text-sm">Vesting Pools</p>
              </div>
              
              <div className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700/30">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold text-green-400 mb-1">
                  {allocations.filter(a => a.cliffPassed).length}
                </p>
                <p className="text-slate-400 text-sm">Active Pools</p>
              </div>
              
              <div className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700/30">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Eye className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold text-yellow-500 mb-1">
                  {stats.releasedPercentage.toFixed(1)}%
                </p>
                <p className="text-slate-400 text-sm">Released</p>
              </div>
              
              <div className="text-center p-6 bg-slate-800/30 rounded-xl border border-slate-700/30">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <p className="text-3xl font-bold text-slate-300 mb-1">
                  {stats.lockedPercentage.toFixed(1)}%
                </p>
                <p className="text-slate-400 text-sm">Still Locked</p>
              </div>
            </div>
          </div>

          {/* Allocation Details */}
          <div className="bg-gradient-to-br from-slate-800/90 via-slate-900/95 to-slate-800/90 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-8">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Users className="w-6 h-6 text-slate-900" />
                </div>
                <h2 className="text-2xl font-bold text-white">Vesting Pool Management</h2>
              </div>
              <div className="text-sm text-slate-400 bg-slate-800/50 px-4 py-2 rounded-lg border border-slate-700/50">
                Last Updated: {new Date().toLocaleString()}
              </div>
            </div>
            
            {!allocations || allocations.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <Coins className="w-10 h-10 text-slate-900" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {loading ? 'Loading Vesting Data...' : 'No Allocation Data'}
                </h3>
                <p className="text-slate-400">
                  {loading ? 'Connecting to blockchain...' : 'Please check your contract connection'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {allocations.map((allocation, index) => (
                  <div
                    key={allocation.id || index}
                    style={{ 
                      opacity: 0,
                      animation: `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`
                    }}
                  >
                    <AllocationCard allocation={allocation} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <AuditReports/>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
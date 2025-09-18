import { useState } from "react";
import {
  Clock,
  CheckCircle,
  XCircle,
  Users,
  Calendar,
  TrendingUp,
  Wallet,
  Bell,
} from "lucide-react";

export default function DAOProposals() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const proposals = [
    {
      id: "PROP-001",
      title: "Implement Cross-Chain Bridge Integration",
      description:
        "Proposal to integrate a cross-chain bridge solution to enable seamless asset transfers between Ethereum and Polygon networks, enhancing interoperability.",
      status: "active",
      votes: { for: 12450, against: 3200, abstain: 890 },
      endDate: "2025-09-25",
      proposer: "0x742d...35Cc",
      category: "infrastructure",
      quorum: 75,
    },
    {
      id: "PROP-002",
      title: "Treasury Allocation for Marketing Campaign",
      description:
        "Allocate 50,000 DDRC tokens from treasury for Q4 2025 marketing initiatives to increase platform adoption and community growth.",
      status: "executed",
      votes: { for: 18920, against: 2100, abstain: 450 },
      endDate: "2025-09-10",
      proposer: "0x9a3f...7bE2",
      category: "treasury",
      quorum: 85,
    },
    {
      id: "PROP-003",
      title: "Upgrade Governance Token Economics",
      description:
        "Proposal to modify the tokenomics model to include staking rewards and implement a burn mechanism for sustainable growth.",
      status: "active",
      votes: { for: 8900, against: 5600, abstain: 1200 },
      endDate: "2025-09-28",
      proposer: "0x1c4d...9aF8",
      category: "tokenomics",
      quorum: 65,
    },
    {
      id: "PROP-004",
      title: "Partnership with DeFi Protocol XYZ",
      description:
        "Establish strategic partnership with Protocol XYZ to enhance liquidity provision capabilities and expand ecosystem reach.",
      status: "defeated",
      votes: { for: 4200, against: 12800, abstain: 900 },
      endDate: "2025-09-05",
      proposer: "0x5e7b...3dC1",
      category: "partnerships",
      quorum: 45,
    },
    {
      id: "PROP-005",
      title: "Community Grant Program Launch",
      description:
        "Launch a 100,000 DDRC grant program to fund community-driven development projects and innovative initiatives.",
      status: "active",
      votes: { for: 15600, against: 1800, abstain: 650 },
      endDate: "2025-09-30",
      proposer: "0x8f2a...6eD5",
      category: "grants",
      quorum: 90,
    },
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case "active":
        return <Clock className="w-4 h-4" />;
      case "executed":
        return <CheckCircle className="w-4 h-4" />;
      case "defeated":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "active":
        return "bg-yellow-400 text-gray-900";
      case "executed":
        return "bg-green-500 text-white";
      case "defeated":
        return "bg-red-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const calculateVotePercentage = (votes, type) => {
    const total = votes.for + votes.against + votes.abstain;
    return total > 0 ? ((votes[type] / total) * 100).toFixed(1) : 0;
  };

  const filteredProposals =
    selectedCategory === "all"
      ? proposals
      : proposals.filter((proposal) => proposal.category === selectedCategory);

  const categories = [
    "all",
    "infrastructure",
    "treasury",
    "tokenomics",
    "partnerships",
    "grants",
  ];

  return (
    <div
      className="min-h-screen bg-gray-900"
      style={{ backgroundColor: "#1a1a1a" }}
    >
      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            DDRC Governance
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Empowering access, rewards, and governance through a
            <span className="text-yellow-400">
              {" "}
              transparent, utility-first token
            </span>{" "}
            on Ethereum
          </p>

          {/* Coming Soon Notice */}
          <div className="bg-yellow-400/10 border border-yellow-400/30 rounded-lg p-4 mb-8">
            <div className="flex items-center space-x-3">
              <Bell className="w-5 h-5 text-yellow-400" />
              <span className="text-yellow-400 font-semibold">
                Coming Soon:
              </span>
              <span className="text-gray-300">
                Enhanced voting features, delegation system, and proposal
                creation tools are being developed.
              </span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-yellow-400 text-2xl font-bold mb-2">
              {proposals.filter((p) => p.status === "active").length}
            </div>
            <div className="text-gray-300 text-sm">Active Proposals</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-green-400 text-2xl font-bold mb-2">
              {proposals.filter((p) => p.status === "executed").length}
            </div>
            <div className="text-gray-300 text-sm">Executed</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-red-400 text-2xl font-bold mb-2">
              {proposals.filter((p) => p.status === "defeated").length}
            </div>
            <div className="text-gray-300 text-sm">Defeated</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-yellow-400 text-2xl font-bold mb-2">
              {proposals
                .reduce(
                  (acc, p) =>
                    acc + p.votes.for + p.votes.against + p.votes.abstain,
                  0
                )
                .toLocaleString()}
            </div>
            <div className="text-gray-300 text-sm">Total Votes</div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-yellow-400 text-gray-900"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Proposals List */}
        <div className="space-y-6">
          {filteredProposals.map((proposal) => (
            <div
              key={proposal.id}
              className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-gray-600 transition-all duration-200"
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-4">
                      <span className="text-yellow-400 font-mono text-sm font-semibold">
                        {proposal.id}
                      </span>
                      <div
                        className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(
                          proposal.status
                        )}`}
                      >
                        {getStatusIcon(proposal.status)}
                        <span className="capitalize">{proposal.status}</span>
                      </div>
                      <div className="text-gray-400 text-sm">
                        Quorum: {proposal.quorum}%
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-3">
                      {proposal.title}
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {proposal.description}
                    </p>
                  </div>
                </div>

                {/* Voting Section */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Vote Results */}
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-4 flex items-center">
                      <Users className="w-5 h-5 mr-2 text-yellow-400" />
                      Voting Results
                    </h4>
                    <div className="space-y-4">
                      {/* For Votes */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-green-400 font-medium">
                            For
                          </span>
                          <span className="text-white font-mono text-lg">
                            {proposal.votes.for.toLocaleString()} (
                            {calculateVotePercentage(proposal.votes, "for")}%)
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3">
                          <div
                            className="bg-green-500 h-3 rounded-full transition-all duration-700 ease-out"
                            style={{
                              width: `${calculateVotePercentage(
                                proposal.votes,
                                "for"
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Against Votes */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-red-400 font-medium">
                            Against
                          </span>
                          <span className="text-white font-mono text-lg">
                            {proposal.votes.against.toLocaleString()} (
                            {calculateVotePercentage(proposal.votes, "against")}
                            %)
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3">
                          <div
                            className="bg-red-500 h-3 rounded-full transition-all duration-700 ease-out"
                            style={{
                              width: `${calculateVotePercentage(
                                proposal.votes,
                                "against"
                              )}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Abstain Votes */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-yellow-400 font-medium">
                            Abstain
                          </span>
                          <span className="text-white font-mono text-lg">
                            {proposal.votes.abstain.toLocaleString()} (
                            {calculateVotePercentage(proposal.votes, "abstain")}
                            %)
                          </span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3">
                          <div
                            className="bg-yellow-500 h-3 rounded-full transition-all duration-700 ease-out"
                            style={{
                              width: `${calculateVotePercentage(
                                proposal.votes,
                                "abstain"
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Proposal Details */}
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-4 flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-yellow-400" />
                      Proposal Details
                    </h4>
                    <div className="space-y-4">
                      <div className="bg-gray-900 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">End Date:</span>
                          <span className="text-white font-mono">
                            {proposal.endDate}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Proposer:</span>
                          <span className="text-yellow-400 font-mono">
                            {proposal.proposer}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Category:</span>
                          <span className="text-white capitalize">
                            {proposal.category}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Total Votes:</span>
                          <span className="text-white font-mono">
                            {(
                              proposal.votes.for +
                              proposal.votes.against +
                              proposal.votes.abstain
                            ).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end mt-8 space-x-4">
                  <button className="bg-gray-700 text-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                    View Details
                  </button>
                  <button
                    className={`px-8 py-3 rounded-lg font-semibold transition-all duration-200 ${
                      proposal.status === "active"
                        ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300 hover:shadow-lg"
                        : "bg-gray-600 text-gray-400 cursor-not-allowed"
                    }`}
                    disabled={proposal.status !== "active"}
                  >
                    {proposal.status === "active"
                      ? "Vote Now"
                      : "Voting Closed"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProposals.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 text-xl">
              No proposals found for the selected category.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

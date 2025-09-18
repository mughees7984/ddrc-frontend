import { useState, useEffect, useCallback, useMemo } from "react";
import { ethers } from "ethers";
import vestingAbi from "../abis/Vesting.json";

const CONTRACT_ADDRESS = ethers.getAddress(
  "0x43D360889084c4ABF2F3637F57a8c8b16f12F0bf"
);

const RPC_URL = "https://eth-sepolia.g.alchemy.com/v2/-nWM-DnzspCCfJl01M-wF";

export default function useVestingContract() {
  const [allocations, setAllocations] = useState([]);
  const [loading, setLoading] = useState(false);

  // ✅ Memoize provider and contract (so they're not recreated every render)
  const provider = useMemo(() => new ethers.JsonRpcProvider(RPC_URL), []);
  const contract = useMemo(
    () => new ethers.Contract(CONTRACT_ADDRESS, vestingAbi, provider),
    [provider]
  );

  const fetchAllocations = useCallback(async () => {
    try {
      setLoading(true);
      const data = await contract.getAllAllocations();

      const formatted = data.map((a, i) => {
        const total = parseFloat(ethers.formatUnits(a.amount, 18));
        const claimable = parseFloat(ethers.formatUnits(a.claimable, 18));
        const claimed = parseFloat(ethers.formatUnits(a.claimed, 18));

        const totalReleased = claimable + claimed;
        const progress =
          total > 0 ? Math.min((totalReleased / total) * 100, 100) : 0;

        return {
          id: i,
          pool: a.name,
          wallet: a.wallet,
          total: total.toString(),
          claimable: claimable.toString(),
          claimed: claimed.toString(),
          cliffTimestamp: a.cliffTimestamp,
          cliffPassed: a.cliffPassed,
          releaseTime: new Date(
            Number(a.cliffTimestamp) * 1000
          ).toLocaleString(),
          progress: Math.round(progress),
          released: claimable.toString(),
          releasableProgress: Math.round(progress),
        };
      });

      setAllocations(formatted);
    } catch (err) {
      console.error("Error fetching allocations:", err);
    } finally {
      setLoading(false);
    }
  }, [contract]);

  useEffect(() => {
    fetchAllocations();
  }, [fetchAllocations]);

  return { allocations, fetchAllocations, loading };
}

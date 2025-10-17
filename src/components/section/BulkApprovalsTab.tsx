import { useState, useEffect } from "react";
import { getWalletStats, postDistribute } from "../../../service/apiService";
import { toast } from "react-toastify";

const BulkApprovalsTab: React.FC = () => {
  const [numWallets, setNumWallets] = useState<string>("");
  const [totalNowa, setTotalNowa] = useState<string>("0");
  const [loading, setLoading] = useState<boolean>(false);

  // 🔹 Fetch total NOWA from /wallet/claims
  useEffect(() => {
    const fetchNowa = async () => {
      try {
        const res = await getWalletStats();
        setTotalNowa(res.totalNowaAmount.toLocaleString());
      } catch (error) {
        console.error("Error fetching NOWA:", error);
        toast.error("Failed to fetch NOWA amount 😞");
      }
    };
    fetchNowa();
  }, []);

  // 🔹 Handle Multisend click
  const handleDistribute = async () => {
    if (!numWallets) {
      toast.warn("⚠️ Please enter number of wallets (1–400)");
      return;
    }

    const count = parseInt(numWallets);
    if (isNaN(count) || count < 1 || count > 400) {
      toast.error("❌ Count must be between 1 and 400");
      return;
    }

    try {
      setLoading(true);
      const res = await postDistribute(count);
      console.log("✅ Distribution Success:", res);
      toast.success(`Successfully completed MultiSend of ${count} wallets 🚀`);
    } catch (err: any) {
      console.error("❌ Distribution Failed:", err);
      toast.error("❌ Failed to initiate MultiSend. Check console for details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-8">
      <h2 className="text-xl font-bold text-white mb-5 text-center">
        Bulk Approval / MultiSender
      </h2>

      <div className="w-full bg-[#0F0F0F] border border-white rounded-lg p-5 shadow-md hover:shadow-[#4AFFB1]/10 transition-all duration-300">
        <div className="mb-4">
          <label className="block text-gray-400 text-sm mb-2">
            Enter number of wallets to approve (1–400)
          </label>
          <input
            type="text"
            placeholder="e.g., 150"
            value={numWallets}
            onChange={(e) => setNumWallets(e.target.value)}
            className="w-full bg-black border border-[#4AFFB1]/20 rounded-md px-4 py-2 text-white placeholder-gray-600 focus:outline-none focus:border-[#4AFFB1]/40"
          />
        </div>

        <div className="mb-5">
          <label className="block text-gray-400 text-sm mb-2">
            Total NOWA (From Backend)
          </label>
          <input
            type="text"
            value={totalNowa}
            readOnly
            className="w-full bg-black border border-[#4AFFB1]/20 rounded-md px-4 py-2 text-[#4AFFB1] focus:outline-none cursor-not-allowed"
          />
        </div>

        {/* ⚠️ Info Note */}
        <p className="text-gray-500 text-sm text-center mb-4">
          ⚠️ Onetime limit is <span className="text-[#4AFFB1] font-semibold">400 wallets</span>.
        </p>

        <div className="flex justify-center">
          <button
            onClick={handleDistribute}
            disabled={loading || !numWallets.trim()}
            className={`${
              loading || !numWallets.trim()
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-[#4AFFB1] hover:bg-[#39e497]"
            } text-black font-semibold rounded-md px-8 py-2 transition-all duration-300 hover:scale-[1.03] shadow-sm hover:shadow-[#4AFFB1]/30`}
          >
            {loading ? "Processing..." : "Multisend"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BulkApprovalsTab;

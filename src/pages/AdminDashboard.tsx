import { useState } from "react";
import UserDataTab from "../components/section/UserDataTab";
import BulkApprovalsTab from "../components/section/BulkApprovalsTab";
import LogsTab from "../components/section/LogsTab";
import Header from "../components/layout/Header";
import TabButton from "../components/common/TabButton";
import StatCard from "../components/common/StatCard";
import { useWalletStats } from "../../hooks/useWalletAPI";

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"user-data" | "bulk-approvals" | "logs">("user-data");

  // Fetch wallet stats
  const { data: walletStats, isLoading, error } = useWalletStats();

  const stats = {
    totalWallets: walletStats?.totalWallets || 0,
    totalStakedNowa: walletStats?.totalNowaAmount || 0,
    pendingApprovals: walletStats?.pendingClaims || 0,
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "user-data":
        return <UserDataTab />;
      case "bulk-approvals":
        return <BulkApprovalsTab />;
      case "logs":
        return <LogsTab />;
      default:
        return <UserDataTab />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-lg sm:text-xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-red-500 text-lg sm:text-xl">Error loading data</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <Header />

      <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* ✅ Responsive Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
          <StatCard title="Total Wallets" value={stats.totalWallets} />
          <StatCard
            title="Total Staked NOWA"
            value={stats.totalStakedNowa}
            subtitle="NOWA"
          />
          <StatCard title="Pending Approvals" value={stats.pendingApprovals} />
        </div>

        {/* ✅ Tabs Section */}
        <div className="bg-[#0F0F0F] rounded-lg border border-gray-800 overflow-hidden shadow-md">
          <div className="border-b border-gray-800 flex flex-wrap sm:flex-nowrap gap-2 sm:gap-1 px-3 sm:px-6 py-2 sm:py-0">
            <TabButton
              active={activeTab === "user-data"}
              onClick={() => setActiveTab("user-data")}
            >
              User Data
            </TabButton>
            <TabButton
              active={activeTab === "bulk-approvals"}
              onClick={() => setActiveTab("bulk-approvals")}
            >
              Bulk Approvals
            </TabButton>
            <TabButton
              active={activeTab === "logs"}
              onClick={() => setActiveTab("logs")}
            >
              Logs
            </TabButton>
          </div>

          {/* ✅ Dynamic Tab Content */}
          <div className="p-4 sm:p-6 overflow-x-auto">{renderTabContent()}</div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;

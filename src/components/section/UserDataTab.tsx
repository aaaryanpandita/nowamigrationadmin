import { useState, useEffect } from "react";
import { useWalletClaims } from "../../../hooks/useWalletAPI";
import Pagination from "../common/Pagination";

const UserDataTab: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(10);
  const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");

  // Debounce search to avoid too many API calls
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      if (searchQuery) {
        setCurrentPage(1); // Reset to page 1 when searching
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data: claimsData, isLoading, error } = useWalletClaims(
    currentPage,
    perPage,
    debouncedSearch,
    statusFilter
  );

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const getSrNo = (index: number) => {
    return (currentPage - 1) * perPage + index + 1;
  };

  const copyToClipboard = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(address);
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <div className="w-8 h-8 border-4 border-gray-700 border-t-white rounded-full animate-spin"></div>
        <div className="text-gray-400">
          {debouncedSearch ? `Searching for "${debouncedSearch}"...` : "Loading..."}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-red-500">Error loading data</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* ✅ Responsive Filters Section */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            placeholder="Search by wallet or token..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 pl-10 pr-10 text-white placeholder-gray-500 focus:outline-none focus:border-gray-700"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setDebouncedSearch("");
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        <div className="flex-shrink-0 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1); // reset to first page when filter changes
            }}
            className="w-full bg-black border border-gray-800 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-gray-700"
          >
            <option value="">All Status</option>
            <option value="true">true</option>
            <option value="false">false</option>
          </select>
        </div>
      </div>

      {/* ✅ Responsive Table Wrapper */}
      <div className="bg-[#0F0F0F] rounded-lg border border-gray-800 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 text-xs sm:text-sm font-medium">
                Sr No
              </th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 text-xs sm:text-sm font-medium">
                Wallet Address
              </th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 text-xs sm:text-sm font-medium">
                Token Type
              </th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 text-xs sm:text-sm font-medium">
                NOWA Amount
              </th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 text-xs sm:text-sm font-medium">
                NOWA Amount
              </th>
              <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 text-xs sm:text-sm font-medium">
                Status
              </th>
            </tr>
          </thead>

          <tbody>
            {claimsData?.data && claimsData.data.length > 0 ? (
              claimsData.data.map((claim, index) => (
                <tr key={index} className="border-b border-gray-800 hover:bg-gray-900/50">
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-gray-400 font-medium">
                    {getSrNo(index)}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-white font-mono text-xs sm:text-sm">
                        {formatAddress(claim.user_address)}
                      </span>
                      <button
                        onClick={() => copyToClipboard(claim.user_address)}
                        className="p-1 hover:bg-gray-800 rounded transition-colors"
                        title="Copy address"
                      >
                        {copiedAddress === claim.user_address ? (
                          <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {claim.token_type}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-white text-xs sm:text-sm">
                    {claim.amount.toLocaleString()}
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-white font-medium text-xs sm:text-sm">
                    {claim.nova_amount.toLocaleString()} NOWA
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${
                        claim.status === "true"
                          ? "bg-green-500/10 text-green-400 border border-green-500/20"
                          : "bg-red-500/10 text-red-400 border border-red-500/20"
                      }`}
                    >
                      {claim.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-16">
                  <div className="text-gray-500 text-sm sm:text-base">
                    {debouncedSearch
                      ? `No results found for "${debouncedSearch}"`
                      : "No staking records found"}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {claimsData && claimsData.totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={claimsData.totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  );
};

export default UserDataTab;

import React, { useState } from 'react';
import { useStakes } from '../../../hooks/useWalletAPI';
import Pagination from '../common/Pagination';

const LogsTab: React.FC = () => {
    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 10;
    const [copiedAddress, setCopiedAddress] = useState<string | null>(null);
    const [copiedHash, setCopiedHash] = useState<string | null>(null);

    const { data, isLoading, error } = useStakes(currentPage, perPage);

    const truncateHash = (hash?: string) => {
        if (!hash) return "--"; // fallback display
        return `${hash.slice(0, 12)}...${hash.slice(-10)}`;
    };

    const truncateAddress = (address?: string) => {
        if (!address) return "--";
        return `${address.slice(0, 6)}...${address.slice(-4)}`;
    };


    const copyToClipboard = (text: string, type: 'address' | 'hash') => {
        navigator.clipboard.writeText(text);
        if (type === 'address') {
            setCopiedAddress(text);
            setTimeout(() => setCopiedAddress(null), 2000);
        } else {
            setCopiedHash(text);
            setTimeout(() => setCopiedHash(null), 2000);
        }
    };

    return (
        <div className="space-y-8">
            <h2 className="text-lg sm:text-xl font-bold text-white">Activity Logs</h2>

            <div className="bg-[#0F0F0F] rounded-lg border border-gray-800 overflow-hidden">
                {/* ✅ Responsive scroll container */}
                <div className="overflow-x-auto">
                    <table className="min-w-full text-xs sm:text-sm table-fixed">
                        <colgroup>
                            <col style={{ width: '8%' }} />
                            <col style={{ width: '20%' }} />
                            <col style={{ width: '18%' }} />
                            <col style={{ width: '15%' }} />
                            <col style={{ width: '15%' }} />
                        </colgroup>
                        <thead>
                            <tr className="border-b border-gray-800">
                                <th className="text-left pl-6 sm:pl-8 pr-4 sm:pr-6 py-3 sm:py-4 text-gray-400 font-medium whitespace-nowrap">
                                    Sr No
                                </th>
                                <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 font-medium whitespace-nowrap">
                                    Wallet
                                </th>
                                <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 font-medium whitespace-nowrap">
                                    NOWA Amount
                                </th>
                                <th className="text-left px-4 sm:px-6 py-3 sm:py-4 text-gray-400 font-medium whitespace-nowrap">
                                    Status
                                </th>
                                <th className="text-left px-4 sm:px-6 pr-8 sm:pr-32 py-3 sm:py-4 text-gray-400 font-medium whitespace-nowrap">
                                    Transaction Hash
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-16">
                                        <div className="flex flex-col items-center justify-center gap-3">
                                            <div className="w-8 h-8 border-4 border-gray-700 border-t-white rounded-full animate-spin"></div>
                                            <div className="text-gray-400">Loading...</div>
                                        </div>
                                    </td>
                                </tr>
                            ) : error ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-16 text-red-500">
                                        Error loading data
                                    </td>
                                </tr>
                            ) : !data || data.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-16 text-gray-500">
                                        No activity logs yet
                                    </td>
                                </tr>
                            ) : (
                                data.data.map((stake, index) => (
                                    <tr
                                        key={stake.transaction_hash + index}
                                        className="border-b border-gray-800 hover:bg-gray-900/50"
                                    >
                                        <td className="pl-6 sm:pl-8 pr-4 sm:pr-6 py-3 sm:py-4 text-gray-300">
                                            {(currentPage - 1) * perPage + index + 1}
                                        </td>
                                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                                            <div className="flex items-center justify-start gap-2">
                                                <span
                                                    className="text-gray-300 font-mono text-xs sm:text-sm truncate max-w-[100px] sm:max-w-[160px]"
                                                    title={stake.user_address}
                                                >
                                                    {truncateAddress(stake.user_address)}
                                                </span>

                                                <button
                                                    onClick={() => copyToClipboard(stake.user_address, 'address')}
                                                    className="p-1 hover:bg-gray-800 rounded transition-colors flex-shrink-0"
                                                    title="Copy address"
                                                >
                                                    {copiedAddress === stake.user_address ? (
                                                        <svg
                                                            className="w-4 h-4 text-green-400"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M5 13l4 4L19 7"
                                                            />
                                                        </svg>
                                                    ) : (
                                                        <svg
                                                            className="w-4 h-4 text-gray-400"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                                            />
                                                        </svg>
                                                    )}
                                                </button>
                                            </div>
                                        </td>


                                        <td className="px-4 sm:px-6 py-3 sm:py-4 text-white font-semibold text-xs sm:text-sm">
                                            {stake.nowa_amount.toLocaleString()}
                                        </td>
                                        <td className="px-4 sm:px-6 py-3 sm:py-4">
                                            <span
                                                className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] sm:text-xs font-medium ${stake.status === 'true'
                                                    ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                                                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                                    }`}
                                            >
                                                {stake.status}
                                            </span>
                                        </td>
                                        <td className="px-4 sm:px-6 pr-8 sm:pr-32 py-3 sm:py-4">
                                            <div className="flex items-center gap-2">
                                                <a
                                                    href={`https://etherscan.io/tx/${stake.transaction_hash}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-gray-300 font-mono text-xs sm:text-sm hover:text-blue-400 transition-colors break-all"
                                                >
                                                    {truncateHash(stake.transaction_hash)}
                                                </a>
                                                <button
                                                    onClick={() => copyToClipboard(stake.transaction_hash, 'hash')}
                                                    className="p-1 hover:bg-gray-800 rounded transition-colors flex-shrink-0"
                                                    title="Copy transaction hash"
                                                >
                                                    {copiedHash === stake.transaction_hash ? (
                                                        <svg
                                                            className="w-4 h-4 text-green-400"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M5 13l4 4L19 7"
                                                            />
                                                        </svg>
                                                    ) : (
                                                        <svg
                                                            className="w-4 h-4 text-gray-400"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <path
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                                strokeWidth={2}
                                                                d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                                            />
                                                        </svg>
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {data && data.totalPages > 1 && (
                    <Pagination
                        currentPage={currentPage}
                        totalPages={data.totalPages}
                        onPageChange={setCurrentPage}
                    />
                )}
            </div>
        </div>
    );
};

export default LogsTab;

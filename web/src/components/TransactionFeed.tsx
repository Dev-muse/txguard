import type { Transaction } from '../hooks/useTransactions';

interface Props {
  data: Transaction[] | undefined;
  isLoading: boolean;
  isError: boolean;
  onSelect: (id: string) => void;
  onUpdateStatus: (id: string, status: Transaction['status']) => void;
  mutationError?: Error | null;
  isMutating?: boolean;
}

export function TransactionFeed({ data, isLoading, isError, onSelect, onUpdateStatus, mutationError, isMutating }: Props) {
  if (isLoading) return <div className="p-4 text-gray-400">Loading transactions...</div>;
  if (isError) return <div className="p-4 text-red-400">Error connecting to edge pipeline.</div>;
  if (mutationError) return <div className="p-4 text-red-400">Failed to update status: {mutationError.message}</div>;
  if (!data?.length) return <div className="p-4 text-gray-400">No transactions recorded.</div>;

  return (
    <div className="overflow-x-auto border border-gray-800 rounded-lg bg-gray-900">
      <table className="w-full text-left text-sm text-gray-300">
        <thead className="bg-gray-950 text-gray-400 uppercase text-xs">
          <tr>
            <th className="p-3">Transaction ID</th>
            <th className="p-3">Amount</th>
            <th className="p-3">Risk Level</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {data.map((tx) => (
            <tr 
              key={tx.id} 
              onClick={() => onSelect(tx.id)}
              className="hover:bg-gray-800/50 cursor-pointer transition-colors"
            >
              <td className="p-3 font-mono text-xs">{tx.id.slice(0, 8)}...</td>
              <td className="p-3 font-semibold">${(tx.amount / 100).toFixed(2)}</td>
              <td className="p-3">
                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                  tx.riskLevel === 'critical' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                  tx.riskLevel === 'high' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                  'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {tx.riskLevel} ({tx.riskScore})
                </span>
              </td>
              <td className="p-3 capitalize">{tx.status}</td>
              <td className="p-3">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateStatus(tx.id, 'blocked');
                  }}
                  disabled={isMutating}
                  className="bg-red-600 hover:bg-red-700 text-white font-medium px-3 py-1 rounded text-xs transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isMutating ? 'Blocking...' : 'Block'}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
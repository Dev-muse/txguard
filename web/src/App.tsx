import { useState } from 'react';
import { TransactionFeed } from './components/TransactionFeed';
import { useTransactions } from './hooks/useTransactions';

export default function App() {
  const [riskFilter, setRiskFilter] = useState<string>('');
  const { data, isLoading, isError, updateStatus } = useTransactions({
    riskLevel: riskFilter || undefined,
  });

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-8">
      <header className="mb-8 border-b border-gray-800 pb-4">
        <h1 className="text-2xl font-bold tracking-tight text-white">TxGuard Dashboard</h1>
        <p className="text-sm text-gray-400">Real-time edge transaction inspection engine</p>
      </header>

      <main className="max-w-6xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <label htmlFor="risk-filter" className="text-sm font-medium text-gray-400">Filter by Risk:</label>
          <select
            id="risk-filter"
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="bg-gray-900 border border-gray-800 rounded px-3 py-1.5 text-sm text-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="">All Severities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
        </div>

        <TransactionFeed
          data={data}
          isLoading={isLoading}
          isError={isError}
          onSelect={(id) => console.log('Selected transaction:', id)}
          onUpdateStatus={(id, status) => updateStatus.mutate({ id, status })}
          mutationError={updateStatus.error}
          isMutating={updateStatus.isPending}
        />
      </main>
    </div>
  );
}
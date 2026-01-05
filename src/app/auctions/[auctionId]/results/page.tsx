'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { mockAuctionResults } from '@/data/mockAuctionData';

export default function AuctionResultsPage() {
  const params = useParams();
  const [results, setResults] = useState(mockAuctionResults);

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  };

  const exportToCSV = () => {
    let csv = 'Team,Player,Price,Role\n';
    results.teams.forEach(team => {
      team.players.forEach(player => {
        csv += `${team.team_name},"${player.first_name} ${player.last_name}",${player.sold_price},${player.batting_order}\n`;
      });
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'auction_results.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Auction Results</h1>
          <div className="flex justify-between items-center">
            <p className="text-gray-300">Final squad breakdown for all teams</p>
            <button
              onClick={exportToCSV}
              className="bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold px-6 py-2 rounded-lg hover:from-gold-600 hover:to-yellow-700 transition-all"
            >
              Export CSV
            </button>
          </div>
        </div>

        {/* Team Results */}
        <div className="space-y-6 mb-8">
          {results.teams.map((team, index) => (
            <div
              key={team.team_id}
              className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6 hover:border-gold-500 transition-all animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Team Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{team.team_name}</h2>
                  <p className="text-gray-400">{team.players_bought} players acquired</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">Total Spent</p>
                  <p className="text-3xl font-bold text-gold-500">{formatCurrency(team.purse_spent)}</p>
                  <p className="text-sm text-gray-400 mt-1">
                    Remaining: <span className="text-white font-semibold">{formatCurrency(team.purse_remaining)}</span>
                  </p>
                </div>
              </div>

              {/* Players Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left py-3 text-gray-400 font-semibold">Player</th>
                      <th className="text-left py-3 text-gray-400 font-semibold">Role</th>
                      <th className="text-left py-3 text-gray-400 font-semibold">Style</th>
                      <th className="text-right py-3 text-gray-400 font-semibold">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {team.players.map((player) => (
                      <tr key={player.id} className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors">
                        <td className="py-3">
                          <p className="text-white font-semibold">{player.first_name} {player.last_name}</p>
                        </td>
                        <td className="py-3">
                          <span className="text-sm bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                            {player.batting_order}
                          </span>
                        </td>
                        <td className="py-3 text-gray-300 text-sm">
                          {player.batting_hand} • {player.bowling_hand}
                        </td>
                        <td className="py-3 text-right">
                          <span className="text-white font-bold">{formatCurrency(player.sold_price || 0)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Unsold Players */}
        {results.unsold_players.length > 0 && (
          <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
            <h2 className="text-2xl font-bold text-white mb-4">Unsold Players</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.unsold_players.map((player) => (
                <div key={player.id} className="bg-slate-700/50 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">
                    {player.first_name} {player.last_name}
                  </p>
                  <p className="text-sm text-gray-400">{player.batting_order}</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Base Price: {formatCurrency(player.base_price)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .text-gold-500 {
          color: #ffd700;
        }
        .border-gold-500 {
          border-color: #ffd700;
        }
        .from-gold-500 {
          --tw-gradient-from: #ffd700;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}

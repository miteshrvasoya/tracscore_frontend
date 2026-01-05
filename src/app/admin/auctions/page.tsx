'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { mockAuctions } from '@/data/mockAuctionData';
import { Auction } from '@/services/auctionService';

export default function AdminAuctionsPage() {
  const [auctions, setAuctions] = useState<Auction[]>([]);

  useEffect(() => {
    // Use mock data for now
    setAuctions(mockAuctions);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-green-500 text-white';
      case 'upcoming': return 'bg-blue-500 text-white';
      case 'completed': return 'bg-gray-500 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <div className="mb-6">
          <Link 
            href="/"
            className="inline-flex items-center text-gray-300 hover:text-gold-500 transition-colors group"
          >
            <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Admin - Manage Auctions</h1>
            <p className="text-gray-300">Create, edit, and manage all auctions</p>
          </div>
          <Link 
            href="/admin/auctions/create"
            className="bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold px-6 py-3 rounded-lg hover:from-gold-600 hover:to-yellow-700 transition-all"
          >
            + Create New Auction
          </Link>
        </div>

        {/* Auctions Table */}
        <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-700/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Auction Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Tournament</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Teams</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Players</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Base Purse</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {auctions.map((auction) => (
                <tr key={auction.id} className="hover:bg-slate-700/30 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-white">{auction.auction_name}</p>
                      <p className="text-sm text-gray-400">
                        {new Date(auction.start_time).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{auction.tournament_name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(auction.status)}`}>
                      {auction.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-300">{auction.teams_count || 0}</td>
                  <td className="px-6 py-4 text-gray-300">{auction.players_count || 0}</td>
                  <td className="px-6 py-4 text-gray-300">{formatCurrency(auction.base_purse_per_team)}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <Link
                        href={`/auctions/${auction.id}`}
                        className="text-blue-400 hover:text-blue-300 text-sm font-medium"
                      >
                        View
                      </Link>
                      <span className="text-gray-600">|</span>
                      <button className="text-yellow-400 hover:text-yellow-300 text-sm font-medium">
                        Edit
                      </button>
                      <span className="text-gray-600">|</span>
                      <button className="text-red-400 hover:text-red-300 text-sm font-medium">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {auctions.length === 0 && (
          <div className="text-center py-20 bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl">
            <p className="text-gray-400 text-lg mb-4">No auctions found</p>
            <Link 
              href="/admin/auctions/create"
              className="inline-block bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold px-6 py-3 rounded-lg hover:from-gold-600 hover:to-yellow-700 transition-all"
            >
              Create Your First Auction
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        .text-gold-500 {
          color: #ffd700;
        }
        .hover\\:text-gold-500:hover {
          color: #ffd700;
        }
        .from-gold-500 {
          --tw-gradient-from: #ffd700;
        }
        .to-yellow-600 {
          --tw-gradient-to: #ca8a04;
        }
        .hover\\:from-gold-600:hover {
          --tw-gradient-from: #e6c200;
        }
        .hover\\:to-yellow-700:hover {
          --tw-gradient-to: #a16207;
        }
      `}</style>
    </div>
  );
}

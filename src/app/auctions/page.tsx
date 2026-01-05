'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { mockAuctions } from '@/data/mockAuctionData';
import { Auction } from '@/services/auctionService';

export default function AuctionsPage() {
  const [auctions, setAuctions] = useState<Auction[]>([]);
  const [filter, setFilter] = useState<'all' | 'live' | 'upcoming' | 'completed'>('all');

  useEffect(() => {
    // Use mock data for now
    setAuctions(mockAuctions);
  }, []);

  const filteredAuctions = auctions.filter(auction => 
    filter === 'all' || auction.status === filter
  );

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
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Cricket Auctions</h1>
          <p className="text-gray-300">Manage and participate in live player auctions</p>
        </div>

        {/* Filters */}
        <div className="flex gap-4 mb-8">
          {(['all', 'live', 'upcoming', 'completed'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                filter === status
                  ? 'bg-gold-500 text-slate-900'
                  : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Auctions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAuctions.map((auction) => (
            <Link 
              key={auction.id} 
              href={`/auctions/${auction.id}`}
              className="block group"
            >
              <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6 hover:border-gold-500 transition-all hover:transform hover:scale-105 cursor-pointer">
                {/* Status Badge */}
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusColor(auction.status)}`}>
                    {auction.status}
                  </span>
                  {auction.status === 'live' && (
                    <span className="flex items-center text-red-500">
                      <span className="animate-pulse mr-2">●</span>
                      LIVE
                    </span>
                  )}
                </div>

                {/* Auction Name */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold-500 transition-colors">
                  {auction.auction_name}
                </h3>

                {/* Tournament Name */}
                <p className="text-gray-400 text-sm mb-4">{auction.tournament_name}</p>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-gray-500 text-xs">Teams</p>
                    <p className="text-white font-bold">{auction.teams_count || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Players</p>
                    <p className="text-white font-bold">{auction.players_count || 0}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Base Purse</p>
                    <p className="text-white font-bold">{formatCurrency(auction.base_purse_per_team)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Type</p>
                    <p className="text-white font-bold capitalize">{auction.auction_type}</p>
                  </div>
                </div>

                {/* Date */}
                <div className="pt-4 border-t border-slate-700">
                  <p className="text-gray-500 text-xs">
                    {auction.status === 'completed' ? 'Ended' : 'Starts'} on{' '}
                    {new Date(auction.start_time).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>

                {/* CTA */}
                <div className="mt-4">
                  <button className="w-full bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold py-2 rounded-lg hover:from-gold-600 hover:to-yellow-700 transition-all">
                    {auction.status === 'live' ? 'Join Auction' : 
                     auction.status === 'upcoming' ? 'View Details' : 
                     'View Results'}
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredAuctions.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No {filter !== 'all' ? filter : ''} auctions found</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .bg-gold-500 {
          background-color: #ffd700;
        }
        .text-gold-500 {
          color: #ffd700;
        }
        .hover\\:text-gold-500:hover {
          color: #ffd700;
        }
        .border-gold-500 {
          border-color: #ffd700;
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

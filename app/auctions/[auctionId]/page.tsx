'use client';

import { useEffect, useState, useCallback } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { mockCurrentAuction, mockBids, auctionStats, interestingFacts } from '@/data/mockAuctionData';
import * as socketService from '@/services/socketService';
import * as biddingService from '@/services/biddingService';

export default function LiveAuctionPage() {
  const params = useParams();
  const auctionId = Number(params.auctionId);

  const [auction, setAuction] = useState(mockCurrentAuction.auction);
  const [teams, setTeams] = useState(mockCurrentAuction.teams);
  const [currentPlayer, setCurrentPlayer] = useState(mockCurrentAuction.current_player);
  const [bids, setBids] = useState(mockBids);
  const [timer, setTimer] = useState(60);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(teams[0]);
  
  // Authentication state
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Check authentication
  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      // Check if user has admin or organizer role
      const hasAdminAccess = parsedUser.role === 'admin' || parsedUser.role === 'organizer';
      setIsAdmin(hasAdminAccess);
    }
  }, []);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Socket connection
  useEffect(() => {
    const userId = 1; // Mock user ID
    const role = 'viewer'; // viewer, team_manager, admin

    const socket = socketService.connect(auctionId, userId, role);
    setIsConnected(true);

    // Listen to events
    socketService.on('BID_PLACED', (data) => {
      console.log('Bid placed:', data);
      // Update bids list
      setBids(prev => [data.data, ...prev].slice(0, 10));
      
      // Update current player bid
      if (data.data.auction_player_id === currentPlayer?.id) {
        setCurrentPlayer(prev => prev ? {...prev, current_bid: data.data.bid_amount} : null);
      }
    });

    socketService.on('PLAYER_SOLD', (data) => {
      console.log('Player sold:', data);
      // Update UI - show sold animation
      setTimer(60); // Reset timer for next player
    });

    socketService.on('PLAYER_NOMINATED', (data) => {
      console.log('Player nominated:', data);
      setCurrentPlayer(data.data.player);
      setBids([]);
      setTimer(60);
    });

    return () => {
      socketService.disconnect();
    };
  }, [auctionId]);

  const handlePlaceBid = async () => {
    if (!currentPlayer) return;

    const bidAmount = (currentPlayer.current_bid || currentPlayer.base_price) + auction.min_bid_increment;

    try {
      await biddingService.placeBid(auctionId, {
        auction_player_id: currentPlayer.id,
        team_id: selectedTeam.team_id,
        bid_amount: bidAmount,
        bidder_id: 1 // Mock bidder ID
      });
    } catch (error) {
      console.error('Bid failed:', error);
    }
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  };

  const getTimerColor = () => {
    if (timer > 30) return 'text-green-400';
    if (timer > 10) return 'text-yellow-400';
    return 'text-red-400 animate-pulse';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Navigation */}
        <div className="mb-4 flex gap-4">
          <Link 
            href="/"
            className="inline-flex items-center text-gray-300 hover:text-gold-500 transition-colors group"
          >
            <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
            Home
          </Link>
          <span className="text-gray-600">|</span>
          <Link 
            href="/auctions"
            className="inline-flex items-center text-gray-300 hover:text-gold-500 transition-colors group"
          >
            <span className="mr-2 transform group-hover:-translate-x-1 transition-transform">←</span>
            All Auctions
          </Link>
        </div>

        {/* Viewer Mode Banner */}
        {!isAdmin && (
          <div className="bg-blue-500/20 border border-blue-500 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">👁️</span>
                <div>
                  <p className="text-white font-bold">Viewer Mode</p>
                  <p className="text-sm text-gray-300">You're watching the auction. Only authorized teams can bid.</p>
                </div>
              </div>
              <Link 
                href="/login"
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Login to Bid
              </Link>
            </div>
          </div>
        )}

        {/* Admin Mode Banner */}
        {isAdmin && (
          <div className="bg-green-500/20 border border-green-500 rounded-xl p-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="text-3xl">⚡</span>
              <div>
                <p className="text-white font-bold">Admin Mode - Bidding Enabled</p>
                <p className="text-sm text-gray-300">You can place bids for any team</p>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-4 mb-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-white">{auction.auction_name}</h1>
              <p className="text-gray-400">Live Auction</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center text-green-400">
                <span className="animate-pulse mr-2">●</span>
                {isConnected ? 'Connected' : 'Connecting...'}
              </span>
              <span className={`text-4xl font-mono font-bold ${getTimerColor()}`}>
                {timer}s
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left Panel - Current Player */}
          <div className="lg:col-span-4">
            <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Current Player</h2>
              
              {currentPlayer ? (
                <div className="space-y-4">
                  {/* Player Photo */}
                  <div className="relative">
                    <div className="w-full h-64 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center">
                      <span className="text-6xl">👤</span>
                    </div>
                    <div className={`absolute top-2 right-2 px-3 py-1 rounded-full text-xs font-bold ${
                      currentPlayer.status === 'sold' ? 'bg-green-500' :
                      currentPlayer.status === 'bidding' ? 'bg-yellow-500 animate-pulse' :
                      'bg-gray-500'
                    }`}>
                      {currentPlayer.status.toUpperCase()}
                    </div>
                  </div>

                  {/* Player Info */}
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {currentPlayer.first_name} {currentPlayer.last_name}
                    </h3>
                    <p className="text-gray-400">{currentPlayer.batting_hand} • {currentPlayer.batting_order}</p>
                  </div>

                  {/* Prices */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Base Price:</span>
                      <span className="text-white font-bold">{formatCurrency(currentPlayer.base_price)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Current Bid:</span>
                      <span className="text-gold-500 font-bold text-xl">
                        {formatCurrency(currentPlayer.current_bid || currentPlayer.base_price)}
                      </span>
                    </div>
                  </div>

                  {/* Highest Bidder */}
                  {bids.length > 0 && (
                    <div className="bg-slate-700/50 rounded-lg p-3">
                      <p className="text-gray-400 text-sm mb-1">Highest Bidder</p>
                      <p className="text-white font-bold">{bids[0].team_name}</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-400 text-center py-10">Waiting for next player...</p>
              )}
            </div>
          </div>

          {/* Center Panel - Bidding Arena */}
          <div className="lg:col-span-5">
            <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Bidding Arena</h2>

              {/* Bid History */}
              <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                {bids.map((bid, index) => (
                  <div
                    key={bid.id}
                    className={`p-3 rounded-lg ${
                      index === 0 ? 'bg-gold-500/20 border border-gold-500' : 'bg-slate-700/50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-white">{bid.team_name}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(bid.bid_timestamp).toLocaleTimeString()}
                        </p>
                      </div>
                      <p className="text-xl font-bold text-gold-500">
                        {formatCurrency(bid.bid_amount)}
                      </p>
                    </div>
                  </div>
                ))}
                
                {bids.length === 0 && (
                  <p className="text-gray-400 text-center py-10">No bids yet. Place the first bid!</p>
                )}
              </div>

              {/* Bidding Controls - Admin Only */}
              {isAdmin ? (
                <div className="space-y-3">
                  <select
                    value={selectedTeam.team_id}
                    onChange={(e) => setSelectedTeam(teams.find(t => t.team_id === Number(e.target.value)) || teams[0])}
                    className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600"
                  >
                    {teams.map(team => (
                      <option key={team.team_id} value={team.team_id}>
                        {team.team_name} - {formatCurrency(team.remaining_purse)} left
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={handlePlaceBid}
                    disabled={!currentPlayer || currentPlayer.status !== 'bidding'}
                    className="w-full bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold py-4 rounded-lg hover:from-gold-600 hover:to-yellow-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-xl"
                  >
                    Place Bid +{formatCurrency(auction.min_bid_increment)}
                  </button>
                </div>
              ) : (
                <div className="text-center py-8 bg-slate-700/30 rounded-lg border-2 border-dashed border-slate-600">
                  <p className="text-gray-400 mb-3">🔒 Bidding Restricted</p>
                  <p className="text-sm text-gray-500 mb-4">Only authorized teams can place bids</p>
                  <Link 
                    href="/login"
                    className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    Login to Bid
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Teams */}
          <div className="lg:col-span-3">
            <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Teams</h2>
              
              <div className="space-y-3">
                {teams.map((team) => (
                  <div
                    key={team.team_id}
                    className="bg-slate-700/50 rounded-lg p-3"
                  >
                    <h3 className="font-bold text-white mb-2">{team.team_code}</h3>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Purse Left:</span>
                        <span className="text-white font-bold">
                          {formatCurrency(team.remaining_purse)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Players:</span>
                        <span className="text-white">{team.players_bought}/{team.players_bought + team.slots_remaining}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Overseas:</span>
                        <span className="text-white">{8 - team.overseas_slots_remaining}/8</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Auction Statistics & Interesting Facts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
          {/* Auction Statistics */}
          <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span>📊</span> Auction Statistics
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Players Nominated:</span>
                <span className="text-white font-bold">{auctionStats.total_players_nominated}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Players Sold:</span>
                <span className="text-green-400 font-bold">{auctionStats.players_sold}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Players Unsold:</span>
                <span className="text-red-400 font-bold">{auctionStats.players_unsold}</span>
              </div>
              <div className="border-t border-slate-700 pt-3 mt-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">Highest Bid:</span>
                  <span className="text-gold-500 font-bold">{formatCurrency(auctionStats.highest_bid)}</span>
                </div>
                <p className="text-xs text-gray-500">
                  {auctionStats.most_expensive_player.name} to {auctionStats.most_expensive_player.team}
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Average Bid:</span>
                <span className="text-white font-bold">{formatCurrency(auctionStats.avg_bid)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Total Spent:</span>
                <span className="text-white font-bold">{formatCurrency(auctionStats.total_money_spent)}</span>
              </div>
              <div className="border-t border-slate-700 pt-3 mt-3">
                <p className="text-sm text-gray-400 mb-2">⚡ Quickest Sale:</p>
                <p className="text-white font-semibold">{auctionStats.quickest_sale.player}</p>
                <p className="text-xs text-gray-500">{auctionStats.quickest_sale.time_taken}</p>
              </div>
            </div>
          </div>

          {/* Interesting Facts */}
          <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <span>✨</span> Interesting Facts
            </h2>
            <div className="space-y-4">
              {interestingFacts.map((fact) => (
                <div key={fact.id} className="bg-slate-700/50 rounded-lg p-4 border-l-4 border-gold-500">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{fact.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm text-white">{fact.fact}</p>
                      <span className="text-xs text-gray-500 mt-1 inline-block capitalize">
                        {fact.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .text-gold-500 {
          color: #ffd700;
        }
        .hover\\:text-gold-500:hover {
          color: #ffd700;
        }
        .bg-gold-500 {
          background-color: #ffd700;
        }
        .border-gold-500 {
          border-color: #ffd700;
        }
        .from-gold-500 {
          --tw-gradient-from: #ffd700;
        }
      `}</style>
    </div>
  );
}

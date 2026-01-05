'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import * as auctionService from '@/services/auctionService';

export default function CreateAuctionPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    auction_name: '',
    tournament_id: 1,
    auction_type: 'open' as 'open' | 'closed',
    start_time: '',
    base_purse_per_team: 100000000,
    min_bid_increment: 500000,
    max_players_per_team: 25,
    max_overseas_players: 8,
    team_ids: [] as number[],
    players: [] as Array<{ player_id: number; base_price: number }>,
    created_by: 1
  });

  const mockTeams = [
    { id: 1, name: 'Mumbai Indians' },
    { id: 2, name: 'Chennai Super Kings' },
    { id: 3, name: 'Royal Challengers Bangalore' },
    { id: 4, name: 'Kolkata Knight Riders' }
  ];

  const mockPlayers = [
    { id: 101, name: 'Virat Kohli', suggested_price: 2000000 },
    { id: 102, name: 'Jasprit Bumrah', suggested_price: 2000000 },
    { id: 103, name: 'Rashid Khan', suggested_price: 2000000 }
  ];

  const handleSubmit = async () => {
    try {
      await auctionService.createAuction(formData);
      router.push('/auctions');
    } catch (error) {
      console.error('Failed to create auction:', error);
    }
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Create New Auction</h1>
          <p className="text-gray-300">Step {step} of 3</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full transition-all ${
                  s <= step ? 'bg-gold-500' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg border border-slate-700 rounded-xl p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">Basic Information</h2>
              
              <div>
                <label className="block text-gray-300 mb-2">Auction Name *</label>
                <input
                  type="text"
                  value={formData.auction_name}
                  onChange={(e) => setFormData({...formData, auction_name: e.target.value})}
                  className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                  placeholder="e.g., IPL 2025 Mega Auction"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Auction Type *</label>
                <select
                  value={formData.auction_type}
                  onChange={(e) => setFormData({...formData, auction_type: e.target.value as 'open' | 'closed'})}
                  className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                >
                  <option value="open">Open Auction</option>
                  <option value="closed">Closed Auction</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 mb-2">Start Date & Time *</label>
                <input
                  type="datetime-local"
                  value={formData.start_time}
                  onChange={(e) => setFormData({...formData, start_time: e.target.value})}
                  className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-2">Base Purse per Team</label>
                  <input
                    type="number"
                    value={formData.base_purse_per_team}
                    onChange={(e) => setFormData({...formData, base_purse_per_team: Number(e.target.value)})}
                    className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                  />
                  <p className="text-sm text-gray-400 mt-1">{formatCurrency(formData.base_purse_per_team)}</p>
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Min Bid Increment</label>
                  <input
                    type="number"
                    value={formData.min_bid_increment}
                    onChange={(e) => setFormData({...formData, min_bid_increment: Number(e.target.value)})}
                    className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                  />
                  <p className="text-sm text-gray-400 mt-1">{formatCurrency(formData.min_bid_increment)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-300 mb-2">Max Players per Team</label>
                  <input
                    type="number"
                    value={formData.max_players_per_team}
                    onChange={(e) => setFormData({...formData, max_players_per_team: Number(e.target.value)})}
                    className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 mb-2">Max Overseas Players</label>
                  <input
                    type="number"
                    value={formData.max_overseas_players}
                    onChange={(e) => setFormData({...formData, max_overseas_players: Number(e.target.value)})}
                    className="w-full bg-slate-700 text-white rounded-lg p-3 border border-slate-600 focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Select Teams */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">Select Teams</h2>
              <p className="text-gray-400 mb-4">Choose at least 2 teams to participate</p>
              
              <div className="grid grid-cols-2 gap-4">
                {mockTeams.map((team) => (
                  <label
                    key={team.id}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.team_ids.includes(team.id)
                        ? 'border-gold-500 bg-gold-500/10'
                        : 'border-slate-600 bg-slate-700/50 hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.team_ids.includes(team.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({...formData, team_ids: [...formData.team_ids, team.id]});
                        } else {
                          setFormData({...formData, team_ids: formData.team_ids.filter(id => id !== team.id)});
                        }
                      }}
                      className="w-5 h-5"
                    />
                    <span className="text-white font-semibold">{team.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Select Players */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-white mb-4">Player Pool</h2>
              <p className="text-gray-400 mb-4">Select players and set base prices</p>
              
              <div className="space-y-3">
                {mockPlayers.map((player) => (
                  <div
                    key={player.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-slate-700/50 border border-slate-600"
                  >
                    <label className="flex items-center gap-3 flex-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.players.some(p => p.player_id === player.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFormData({
                              ...formData,
                              players: [...formData.players, { player_id: player.id, base_price: player.suggested_price }]
                            });
                          } else {
                            setFormData({
                              ...formData,
                              players: formData.players.filter(p => p.player_id !== player.id)
                            });
                          }
                        }}
                        className="w-5 h-5"
                      />
                      <span className="text-white font-semibold">{player.name}</span>
                    </label>
                    
                    {formData.players.some(p => p.player_id === player.id) && (
                      <input
                        type="number"
                        value={formData.players.find(p => p.player_id === player.id)?.base_price}
                        onChange={(e) => {
                          setFormData({
                            ...formData,
                            players: formData.players.map(p =>
                              p.player_id === player.id ? {...p, base_price: Number(e.target.value)} : p
                            )
                          });
                        }}
                        className="w-32 bg-slate-600 text-white rounded p-2 text-sm"
                        placeholder="Base price"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-700">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-6 py-2 rounded-lg bg-slate-700 text-white font-semibold hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Back
            </button>

            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold hover:from-gold-600 hover:to-yellow-700"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2 rounded-lg bg-gradient-to-r from-gold-500 to-yellow-600 text-slate-900 font-bold hover:from-gold-600 hover:to-yellow-700"
              >
                Create Auction
              </button>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .bg-gold-500 {
          background-color: #ffd700;
        }
        .border-gold-500 {
          border-color: #ffd700;
        }
        .focus\\:border-gold-500:focus {
          border-color: #ffd700;
        }
      `}</style>
    </div>
  );
}

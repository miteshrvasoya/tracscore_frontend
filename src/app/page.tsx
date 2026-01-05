'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const router = useRouter();

  const navigationCards = [
    {
      title: 'Cricket Auctions',
      description: 'Manage and participate in live player auctions',
      icon: '🏏',
      path: '/auctions',
      gradient: 'from-purple-600 to-blue-600',
      hoverGradient: 'hover:from-purple-700 hover:to-blue-700',
      stats: '3 Active Auctions'
    },
    {
      title: 'Admin Panel',
      description: 'Manage tournaments, teams, and auctions',
      icon: '⚙️',
      path: '/admin/auctions',
      gradient: 'from-orange-600 to-red-600',
      hoverGradient: 'hover:from-orange-700 hover:to-red-700',
      stats: 'Full Access'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-6">
      <div className="max-w-6xl w-full">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gold-400 to-yellow-500">
            TracScore
          </h1>
          <p className="text-2xl text-gray-300 mb-2">Cricket Management Platform</p>
          <p className="text-gray-400">Manage tournaments, auctions, and live matches</p>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {navigationCards.map((card, index) => (
            <Link
              key={card.path}
              href={card.path}
              className="block group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`bg-slate-800/50 backdrop-blur-lg border-2 border-slate-700 rounded-2xl p-8 hover:border-gold-500 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-gold-500/20`}>
                {/* Icon */}
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>

                {/* Title */}
                <h2 className="text-3xl font-bold text-white mb-3 group-hover:text-gold-400 transition-colors">
                  {card.title}
                </h2>

                {/* Description */}
                <p className="text-gray-400 mb-6 text-lg">
                  {card.description}
                </p>

                {/* Stats Badge */}
                <div className="inline-flex items-center px-4 py-2 bg-slate-700/50 rounded-full text-sm text-gray-300 mb-6">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  {card.stats}
                </div>

                {/* CTA Button */}
                <div className={`w-full bg-gradient-to-r ${card.gradient} ${card.hoverGradient} text-white font-bold py-4 rounded-xl transition-all duration-300 text-center`}>
                  Access Now →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 bg-slate-800/30 backdrop-blur-lg border border-slate-700 rounded-xl p-6">
          <div className="text-center">
            <p className="text-3xl font-bold text-gold-400">3</p>
            <p className="text-gray-400 text-sm">Active Auctions</p>
          </div>
          <div className="text-center border-l border-r border-slate-700">
            <p className="text-3xl font-bold text-gold-400">350</p>
            <p className="text-gray-400 text-sm">Players</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gold-400">10</p>
            <p className="text-gray-400 text-sm">Teams</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .text-gold-400 {
          color: #ffd700;
        }

        .text-gold-500 {
          color: #ffd700;
        }

        .bg-gold-400 {
          background-color: #ffd700;
        }

        .border-gold-500 {
          border-color: #ffd700;
        }

        .hover\\:text-gold-400:hover {
          color: #ffd700;
        }

        .from-gold-400 {
          --tw-gradient-from: #ffd700;
        }

        .to-yellow-500 {
          --tw-gradient-to: #eab308;
        }
      `}</style>
    </div>
  );
}

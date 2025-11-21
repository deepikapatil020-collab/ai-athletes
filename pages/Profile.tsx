import React from 'react';
import { MOCK_USER, AVAILABLE_BADGES } from '../constants';

export const Profile: React.FC = () => {
  const progressPercent = (MOCK_USER.xp % 1000) / 10; // Mock level logic

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header Card */}
      <div className="bg-surface rounded-2xl p-8 border border-slate-700 flex flex-col md:flex-row items-center md:items-start gap-8 mb-8">
        <div className="relative">
          <img src={MOCK_USER.avatarUrl} alt="Profile" className="w-32 h-32 rounded-full border-4 border-primary" />
          <div className="absolute -bottom-2 -right-2 bg-primary text-darker font-bold px-3 py-1 rounded-full border-4 border-surface">
            Lvl {MOCK_USER.level}
          </div>
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-bold text-white">{MOCK_USER.name}</h1>
          <p className="text-slate-400 mb-4">Elite Sprinter • {MOCK_USER.email}</p>
          
          {/* XP Bar */}
          <div className="mb-2 flex justify-between text-xs font-bold text-slate-400 uppercase">
             <span>Experience</span>
             <span>{MOCK_USER.xp} / {(Math.floor(MOCK_USER.xp/1000) + 1) * 1000} XP</span>
          </div>
          <div className="w-full bg-darker rounded-full h-3 overflow-hidden">
            <div className="bg-primary h-3 rounded-full" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <h2 className="text-xl font-bold text-white mb-6">Earned Badges</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {MOCK_USER.badges.map(badge => (
          <div key={badge.id} className="bg-gradient-to-br from-surface to-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center text-center shadow-lg hover:shadow-primary/10 transition-shadow">
            <div className="text-5xl mb-4 drop-shadow-lg">{badge.icon}</div>
            <h3 className="text-white font-bold mb-1">{badge.name}</h3>
            <p className="text-slate-400 text-xs">{badge.description}</p>
            <span className="mt-4 text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">{badge.unlockedAt}</span>
          </div>
        ))}
      </div>

      {/* Available Badges */}
      <h2 className="text-xl font-bold text-white mb-6 opacity-75">Available to Unlock</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {AVAILABLE_BADGES.map(badge => (
          <div key={badge.id} className="bg-surface/50 p-6 rounded-xl border border-slate-700/50 flex flex-col items-center text-center opacity-60 hover:opacity-100 transition-opacity">
            <div className="text-5xl mb-4 grayscale">{badge.icon}</div>
            <h3 className="text-white font-bold mb-1">{badge.name}</h3>
            <p className="text-slate-400 text-xs">{badge.description}</p>
            <span className="mt-4 text-xs border border-slate-600 text-slate-500 px-2 py-1 rounded">Locked</span>
          </div>
        ))}
      </div>
    </div>
  );
};
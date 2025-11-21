import React from 'react';
import { MOCK_LEADERBOARD } from '../constants';

export const Leaderboard: React.FC = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-white">Global Leaderboard</h1>
        <p className="text-slate-400 mt-2">Top performing athletes this week</p>
      </div>

      <div className="bg-surface border border-slate-700 rounded-xl overflow-hidden shadow-xl">
        <table className="w-full text-left">
          <thead className="bg-darker/50 text-slate-400 text-sm uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Rank</th>
              <th className="px-6 py-4">Athlete</th>
              <th className="px-6 py-4">Country</th>
              <th className="px-6 py-4">Score</th>
              <th className="px-6 py-4">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {MOCK_LEADERBOARD.map((entry) => (
              <tr key={entry.rank} className="hover:bg-slate-700/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${
                    entry.rank === 1 ? 'bg-yellow-500/20 text-yellow-500' :
                    entry.rank === 2 ? 'bg-slate-300/20 text-slate-300' :
                    entry.rank === 3 ? 'bg-orange-700/20 text-orange-400' :
                    'text-slate-500'
                  }`}>
                    {entry.rank}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={entry.avatarUrl} alt={entry.athleteName} className="w-10 h-10 rounded-full border-2 border-slate-700" />
                    <span className="text-white font-medium">{entry.athleteName}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-400">{entry.country}</td>
                <td className="px-6 py-4">
                  <span className="text-emerald-400 font-bold font-mono text-lg">{entry.score}</span>
                </td>
                <td className="px-6 py-4">
                  {entry.trend === 'UP' && <span className="text-green-500">▲</span>}
                  {entry.trend === 'DOWN' && <span className="text-red-500">▼</span>}
                  {entry.trend === 'STABLE' && <span className="text-slate-500">-</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
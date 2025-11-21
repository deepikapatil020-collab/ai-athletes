import React from 'react';
import { Link } from 'react-router-dom';
import { MOCK_USER } from '../constants';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis 
} from 'recharts';

const performanceData = [
  { name: 'Mon', speed: 6.5 },
  { name: 'Tue', speed: 7.2 },
  { name: 'Wed', speed: 6.8 },
  { name: 'Thu', speed: 8.4 },
  { name: 'Fri', speed: 7.9 },
  { name: 'Sat', speed: 8.8 },
  { name: 'Sun', speed: 9.2 },
];

const skillsData = [
  { subject: 'Speed', A: 120, fullMark: 150 },
  { subject: 'Power', A: 98, fullMark: 150 },
  { subject: 'Stamina', A: 86, fullMark: 150 },
  { subject: 'Technique', A: 99, fullMark: 150 },
  { subject: 'Agility', A: 85, fullMark: 150 },
  { subject: 'Reaction', A: 65, fullMark: 150 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="p-4 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Athlete Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, {MOCK_USER.name}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-surface px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-2">
            <span className="text-yellow-500 text-xl">★</span>
            <div className="flex flex-col">
              <span className="font-bold text-white leading-none">{MOCK_USER.xp} XP</span>
              <span className="text-xs text-slate-500">Lvl {MOCK_USER.level}</span>
            </div>
          </div>
          <Link to="/analyze" className="bg-primary hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg shadow-primary/20 flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New Analysis
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface p-6 rounded-xl border border-slate-700 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-24 h-24 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-slate-400 font-medium">Top Speed</h3>
            <span className="text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded text-xs font-bold border border-emerald-400/20">▲ 12%</span>
          </div>
          <p className="text-3xl font-bold text-white relative z-10">9.2 <span className="text-lg text-slate-500 font-normal">m/s</span></p>
        </div>

        <div className="bg-surface p-6 rounded-xl border border-slate-700 relative overflow-hidden group">
          <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-24 h-24 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-slate-400 font-medium">Technique Score</h3>
            <span className="text-blue-400 bg-blue-400/10 px-2 py-1 rounded text-xs font-bold border border-blue-400/20">Top 5%</span>
          </div>
          <p className="text-3xl font-bold text-white relative z-10">94 <span className="text-lg text-slate-500 font-normal">/100</span></p>
        </div>

        <div className="bg-surface p-6 rounded-xl border border-slate-700 relative overflow-hidden group">
           <div className="absolute right-0 top-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <svg className="w-24 h-24 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
          </div>
          <div className="flex items-center justify-between mb-4 relative z-10">
            <h3 className="text-slate-400 font-medium">Cheats Detected</h3>
            <span className="text-green-400 bg-green-400/10 px-2 py-1 rounded text-xs font-bold border border-green-400/20">Clean Streak</span>
          </div>
          <p className="text-3xl font-bold text-white relative z-10">0 <span className="text-lg text-slate-500 font-normal">last 30 days</span></p>
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-surface p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-primary rounded-full"></span>
            Performance Trend (Speed)
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} domain={[0, 10]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="speed" 
                  stroke="#10b981" 
                  strokeWidth={3} 
                  dot={{ fill: '#10b981', r: 4, strokeWidth: 0 }} 
                  activeDot={{ r: 8, stroke: '#1e293b', strokeWidth: 2 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Radar Chart */}
        <div className="bg-surface p-6 rounded-xl border border-slate-700">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <span className="w-1 h-6 bg-secondary rounded-full"></span>
            Athlete Attributes
          </h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillsData}>
                <PolarGrid stroke="#334155" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar
                  name="Mike"
                  dataKey="A"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
                <Tooltip 
                   contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc', borderRadius: '8px' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Badges */}
      <div className="bg-surface p-6 rounded-xl border border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span className="w-1 h-6 bg-yellow-500 rounded-full"></span>
            Recent Achievements
          </h3>
          <Link to="/profile" className="text-sm text-primary hover:text-emerald-400">View All</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_USER.badges.map((badge) => (
            <div key={badge.id} className="flex items-center gap-4 p-4 rounded-xl bg-darker/50 border border-slate-700/50 hover:border-primary/30 transition-colors">
              <div className="text-3xl bg-surface p-2 rounded-lg shadow-inner">{badge.icon}</div>
              <div>
                <h4 className="font-bold text-white text-sm">{badge.name}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{badge.description}</p>
              </div>
            </div>
          ))}
          <div className="p-4 rounded-xl border border-dashed border-slate-700 flex flex-col items-center justify-center text-slate-500 text-sm gap-2 bg-darker/20">
            <span className="text-2xl opacity-50">🎯</span>
            <span>Next: Iron Lungs</span>
            <div className="w-full h-1 bg-slate-700 rounded-full mt-1">
              <div className="w-3/4 h-full bg-slate-500 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
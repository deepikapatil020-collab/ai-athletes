import React, { useState, useEffect, useRef } from 'react';
import { processVideoAssessment } from '../services/mockAiService';
import { Assessment, BenchmarkData, TimelineSegment } from '../types';
import { Button } from '../components/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { MOCK_BENCHMARKS } from '../constants';

export const Analysis: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'IDLE' | 'UPLOADING' | 'PROCESSING' | 'COMPLETED'>('IDLE');
  const [result, setResult] = useState<Assessment | null>(null);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);
  
  // Benchmark State
  const [selectedAge, setSelectedAge] = useState('18-21');
  const [selectedGender, setSelectedGender] = useState('M');

  const addLog = (msg: string) => setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const startAnalysis = async () => {
    if (!file) return;
    setStatus('UPLOADING');
    setLogs([]);
    
    // Simulated Upload
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      if (p >= 100) {
        clearInterval(interval);
        setStatus('PROCESSING');
        startProcessingSimulation();
      }
      setProgress(p);
    }, 150);
  };

  const startProcessingSimulation = async () => {
    if (!file) return;
    
    const processingSteps = [
      { msg: 'Initializing CV pipeline...', delay: 500 },
      { msg: 'Detecting skeletal landmarks...', delay: 1000 },
      { msg: 'Analyzing temporal coherence...', delay: 2000 },
      { msg: 'Segmenting reps and phases...', delay: 3000 },
      { msg: 'Running anti-cheat heuristic model v4.2...', delay: 3500 },
    ];

    processingSteps.forEach(({ msg, delay }) => {
      setTimeout(() => addLog(msg), delay);
    });

    try {
      const assessment = await processVideoAssessment(file);
      setResult(assessment);
      setTimeout(() => {
        addLog('Analysis complete. Generative report ready.');
        setStatus('COMPLETED');
      }, 4000);
    } catch (error) {
      console.error(error);
      setStatus('IDLE');
    }
  };

  const reset = () => {
    setFile(null);
    setStatus('IDLE');
    setResult(null);
    setProgress(0);
    setLogs([]);
  };

  const benchmarkData = result ? [
    { name: 'You', value: result.speed, type: 'User' },
    { name: 'Avg', value: MOCK_BENCHMARKS[0].percentile50, type: 'Benchmark' },
    { name: 'Top 10%', value: MOCK_BENCHMARKS[0].percentile90, type: 'Benchmark' },
  ] : [];

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-white mb-8">AI Talent Assessment</h1>

      {status === 'IDLE' && (
        <div className="bg-surface border-2 border-dashed border-slate-600 rounded-2xl p-12 text-center hover:border-primary hover:bg-surface/50 transition-all group cursor-pointer relative">
           <input 
            type="file" 
            id="video-upload" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
            accept="video/*" 
            onChange={handleFileChange}
          />
          <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Upload Workout Video</h3>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">Drag and drop your workout video here, or click to browse. Supports MP4, MOV (Max 200MB)</p>
          
          {file && (
             <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg inline-block">
               <p className="text-primary font-medium flex items-center gap-2">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                 Ready to analyze: {file.name}
               </p>
             </div>
          )}
          
          {file && (
            <div className="relative z-20">
               <Button onClick={startAnalysis} size="lg" className="shadow-lg shadow-primary/25">Start AI Analysis</Button>
            </div>
          )}
        </div>
      )}

      {(status === 'UPLOADING' || status === 'PROCESSING') && (
        <div className="bg-surface border border-slate-700 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          {/* Scanning Effect Background */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_1px,#10b981_1px)] bg-[size:100%_4px] opacity-[0.02] pointer-events-none"></div>
          
          <div className="max-w-2xl mx-auto relative z-10">
            <div className="flex justify-between mb-2 text-sm font-medium">
              <span className="text-white font-mono">{status === 'UPLOADING' ? 'UPLOADING_DATA_STREAM...' : 'EXECUTING_CV_PIPELINE...'}</span>
              <span className="text-primary font-mono">{status === 'UPLOADING' ? progress : 'PROCESSING'}%</span>
            </div>
            <div className="w-full bg-darker rounded-full h-2 mb-8 overflow-hidden border border-slate-700">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${status === 'PROCESSING' ? 'bg-secondary animate-pulse' : 'bg-primary'}`}
                style={{ width: status === 'PROCESSING' ? '100%' : `${progress}%` }}
              ></div>
            </div>
            
            <div className="bg-darker p-6 rounded-xl border border-slate-700/80 font-mono text-xs text-emerald-500 h-64 overflow-y-auto shadow-inner custom-scrollbar">
              {logs.map((log, i) => (
                <div key={i} className="mb-2 opacity-0 animate-[fadeIn_0.2s_ease-out_forwards] border-l-2 border-emerald-500/30 pl-2">
                  <span className="text-slate-500 mr-2">{log.split(']')[0]}]</span>
                  {log.split(']')[1]}
                </div>
              ))}
              <div ref={logsEndRef} />
              {status === 'PROCESSING' && (
                <div className="animate-pulse">_</div>
              )}
            </div>
          </div>
        </div>
      )}

      {status === 'COMPLETED' && result && (
        <div className="space-y-8 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
               <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                 <span className="w-2 h-8 bg-primary rounded-sm"></span>
                 Analysis Report
               </h2>
               <p className="text-slate-400 text-sm mt-1">ID: {result.id} • {new Date(result.date).toLocaleDateString()}</p>
            </div>
            <div className="flex gap-2">
               <Button onClick={() => window.print()} variant="secondary" size="sm">Export PDF</Button>
               <Button onClick={reset} variant="primary" size="sm">New Analysis</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT COL: Video & Segmentation */}
            <div className="lg:col-span-2 space-y-6">
               {/* Video Player & Overlay */}
               <div className="bg-black rounded-xl overflow-hidden relative border border-slate-700 aspect-video group shadow-2xl">
                 <img src={result.thumbnailUrl} alt="Analysis frame" className="w-full h-full object-cover opacity-60" />
                 
                 {/* Simulated AI Overlay */}
                 <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-2 py-1 rounded text-[10px] font-mono text-primary border border-primary/30">
                      MODE: SKELETAL_TRACKING_V2
                    </div>
                    {/* Bounding Box Animation */}
                    <div className="absolute top-1/4 left-1/3 w-24 h-48 border border-primary/60 rounded-sm animate-pulse">
                      {/* Keypoints */}
                      <div className="absolute top-0 left-1/2 w-2 h-2 bg-primary rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_#10b981]"></div>
                      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full shadow-[0_0_5px_#10b981]"></div>
                      <div className="absolute top-1/4 right-1/4 w-2 h-2 bg-primary rounded-full shadow-[0_0_5px_#10b981]"></div>
                    </div>
                    {/* Scanner */}
                    <div className="absolute w-full h-[1px] bg-primary/50 shadow-[0_0_15px_rgba(16,185,129,0.8)] top-1/2 animate-scan"></div>
                 </div>
                 
                 <div className="absolute inset-0 flex items-center justify-center group-hover:opacity-100 opacity-0 transition-opacity bg-black/40 cursor-pointer">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors">
                      <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                 </div>
               </div>

               {/* Auto-Segmentation Timeline */}
               <div className="bg-surface p-4 rounded-xl border border-slate-700">
                 <div className="flex justify-between items-center mb-4">
                   <h3 className="font-bold text-white text-sm">Auto-Segmentation Timeline</h3>
                   <span className="text-xs text-slate-400">{result.segments.length} Events Detected</span>
                 </div>
                 
                 <div className="relative h-12 bg-darker rounded-lg w-full overflow-hidden flex items-center px-1">
                   {result.segments.map((seg, idx) => {
                     const totalDuration = result.segments[result.segments.length-1].endTime;
                     const widthPct = ((seg.endTime - seg.startTime) / totalDuration) * 100;
                     
                     let bgClass = 'bg-slate-700';
                     if (seg.type === 'REP') bgClass = 'bg-blue-500';
                     if (seg.type === 'CHEAT') bgClass = 'bg-red-500';
                     if (seg.type === 'REST') bgClass = 'bg-slate-800';
                     
                     return (
                       <div 
                          key={seg.id}
                          className={`${bgClass} h-8 rounded-sm mx-[1px] relative group cursor-pointer transition-all hover:h-10 hover:z-10 hover:brightness-110`}
                          style={{ width: `${widthPct}%` }}
                       >
                         <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-darker border border-slate-600 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-20 pointer-events-none shadow-xl">
                           <div className="font-bold">{seg.label}</div>
                           <div className="text-[10px] text-slate-400">{seg.startTime}s - {seg.endTime}s</div>
                         </div>
                       </div>
                     );
                   })}
                 </div>
                 <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-sm"></div> Good Rep</div>
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-sm"></div> Cheat/Fault</div>
                   <div className="flex items-center gap-1"><div className="w-3 h-3 bg-slate-800 rounded-sm"></div> Rest</div>
                 </div>
               </div>
            </div>

            {/* RIGHT COL: Metrics & Benchmarks */}
            <div className="space-y-6">
               {/* Score Card */}
               <div className="bg-gradient-to-br from-surface to-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
                 <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-slate-400 text-sm">Overall Form Score</p>
                      <h2 className="text-4xl font-bold text-white">{result.score}</h2>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-bold border ${result.score > 850 ? 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10' : 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10'}`}>
                      {result.score > 850 ? 'ELITE' : 'ADVANCED'}
                    </div>
                 </div>
                 <div className="w-full bg-darker h-2 rounded-full overflow-hidden">
                   <div className="bg-gradient-to-r from-primary to-emerald-300 h-full" style={{ width: `${result.score / 10}%` }}></div>
                 </div>
               </div>

               {/* Detection Alert */}
               {result.cheatDetected ? (
                 <div className="bg-red-900/10 border border-red-500/30 p-4 rounded-xl animate-pulse-slow">
                    <div className="flex items-center gap-2 mb-2">
                       <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                       <h3 className="font-bold text-red-400">Form Issues Detected</h3>
                    </div>
                    <ul className="list-disc list-inside text-sm text-red-200/80 space-y-1 ml-1">
                      {result.issues?.map((issue, i) => (
                        <li key={i}>{issue} <span className="text-xs opacity-60">({(result.cheatConfidence! * 100).toFixed(0)}% confidence)</span></li>
                      ))}
                    </ul>
                 </div>
               ) : (
                 <div className="bg-emerald-900/10 border border-emerald-500/30 p-4 rounded-xl">
                    <div className="flex items-center gap-2">
                       <svg className="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                       <h3 className="font-bold text-emerald-400">Clean Form</h3>
                    </div>
                    <p className="text-sm text-emerald-200/60 mt-1">No biomechanical deviations detected.</p>
                 </div>
               )}

               {/* Benchmarking */}
               <div className="bg-surface p-5 rounded-xl border border-slate-700">
                 <div className="flex items-center justify-between mb-4">
                   <h4 className="text-sm font-bold text-white">Benchmarking</h4>
                   <div className="flex gap-2">
                      <select 
                        value={selectedAge}
                        onChange={(e) => setSelectedAge(e.target.value)}
                        className="bg-darker border border-slate-600 text-xs text-slate-300 rounded px-2 py-1 outline-none focus:border-primary"
                      >
                        <option value="16-18">16-18</option>
                        <option value="18-21">18-21</option>
                        <option value="21+">21+</option>
                      </select>
                      <select 
                         value={selectedGender}
                         onChange={(e) => setSelectedGender(e.target.value)}
                         className="bg-darker border border-slate-600 text-xs text-slate-300 rounded px-2 py-1 outline-none focus:border-primary"
                      >
                        <option value="M">Male</option>
                        <option value="F">Female</option>
                      </select>
                   </div>
                 </div>
                 
                 <div className="h-48">
                   <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={benchmarkData} layout="vertical" margin={{top: 5, right: 30, left: 40, bottom: 5}}>
                        <XAxis type="number" hide />
                        <YAxis dataKey="name" type="category" width={100} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: 600}} axisLine={false} tickLine={false} />
                        <Tooltip cursor={{fill: 'transparent'}} contentStyle={{backgroundColor: '#0f172a', borderColor: '#334155', color: '#fff'}} />
                        <Bar dataKey="value" barSize={24} radius={[0, 4, 4, 0]}>
                          {benchmarkData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.type === 'User' ? '#10b981' : '#3b82f6'} />
                          ))}
                        </Bar>
                     </BarChart>
                   </ResponsiveContainer>
                 </div>
                 <p className="text-xs text-center text-slate-500 mt-2">Comparing Metric: Velocity (m/s)</p>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
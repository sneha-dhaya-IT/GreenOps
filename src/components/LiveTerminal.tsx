'use client';
import { Terminal, Circle } from 'lucide-react';

export default function LiveTerminal({ logs }: { logs: any[] }) {
  return (
    <div className="bg-black border border-slate-800 rounded-3xl overflow-hidden h-full flex flex-col">
      {/* Terminal Header */}
      <div className="bg-slate-900/50 p-4 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-emerald-500" />
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">Live Ingestion Stream</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
        </div>
      </div>

      {/* Scrolling Logs */}
      <div className="p-4 font-mono text-xs overflow-y-auto space-y-2 max-h-[300px] scrollbar-thin scrollbar-thumb-slate-700">
        {logs.slice(0, 10).map((log, i) => (
          <div key={i} className="flex gap-3 text-slate-500 hover:text-emerald-400 transition-colors cursor-default group">
            <span className="opacity-50 min-w-[70px]">{new Date(log.created_at).toLocaleTimeString().split(' ')[0]}</span>
            <span className="text-emerald-600 group-hover:text-emerald-400">POST</span>
            <span className="flex-1 truncate text-slate-400 group-hover:text-white">{log.endpoint}</span>
            <span className={log.execution_time_ms > 200 ? "text-yellow-500" : "text-slate-500"}>
              {log.execution_time_ms.toFixed(0)}ms
            </span>
          </div>
        ))}
        <div className="animate-pulse text-emerald-500 flex items-center gap-2 pt-2">
          <span className="text-lg">_</span> <span className="text-[10px] uppercase">Listening for events...</span>
        </div>
      </div>
    </div>
  );
}
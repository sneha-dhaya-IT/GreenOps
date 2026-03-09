'use client';
import { useState } from 'react';
import { BellRing, CheckCircle, AlertTriangle } from 'lucide-react';

export default function SystemCheck() {
  const [status, setStatus] = useState<'idle' | 'checking' | 'sent' | 'safe'>('idle');

  const runCheck = async () => {
    setStatus('checking');
    const res = await fetch('/api/check-alert', { method: 'POST' });
    const data = await res.json();
    
    if (data.status === 'Alert Sent') {
      setStatus('sent');
    } else {
      setStatus('safe');
    }
    
    // Reset after 3 seconds
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <button
      onClick={runCheck}
      disabled={status === 'checking'}
      className={`
        relative overflow-hidden group flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
        ${status === 'sent' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 
          status === 'safe' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 
          'bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700'}
      `}
    >
      {status === 'idle' && <><BellRing size={16} /> Run Compliance Check</>}
      {status === 'checking' && "Connecting to Resend..."}
      {status === 'sent' && <><AlertTriangle size={16} /> Alert Sent!</>}
      {status === 'safe' && <><CheckCircle size={16} /> System Nominal</>}
    </button>
  );
}
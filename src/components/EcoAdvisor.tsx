'use client';
import { useState } from 'react';
import { Sparkles, Bot, Loader2 } from 'lucide-react';

export default function EcoAdvisor({ logs }: { logs: any[] }) {
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Helper to prepare data for the AI
  const generateInsight = async () => {
    setLoading(true);
    
    // 1. Process data on client to save server bandwidth
    const totalMs = logs.reduce((acc, log) => acc + log.execution_time_ms, 0);
    const avgLatency = (totalMs / logs.length).toFixed(2);
    // Get top 3 slowest
    const topEndpoints = logs
      .sort((a, b) => b.execution_time_ms - a.execution_time_ms)
      .slice(0, 3)
      .map(l => ({ endpoint: l.endpoint, ms: l.execution_time_ms }));

    // 2. Call our API
    const res = await fetch('/api/advisor', {
      method: 'POST',
      body: JSON.stringify({
        metrics: { carbonGrams: (totalMs * 0.0001).toFixed(4), avgLatency }, // Simple calculation
        topEndpoints
      })
    });
    
    const data = await res.json();
    setAdvice(data.advice);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30 p-6 rounded-3xl relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-3 opacity-20">
        <Bot size={64} className="text-indigo-400" />
      </div>

      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <Sparkles className="text-yellow-400" size={20} />
          AI Eco-Advisor
        </h3>
        <p className="text-sm text-indigo-200 mt-2 mb-4">
          Generate an intelligent audit of your recent traffic logs.
        </p>

        {!advice && !loading && (
          <button 
            onClick={generateInsight}
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            <Bot size={16} /> Analyze Carbon Footprint
          </button>
        )}

        {loading && (
          <div className="flex items-center gap-2 text-indigo-300 text-sm animate-pulse">
            <Loader2 size={16} className="animate-spin" /> Consulting Gemini AI...
          </div>
        )}

        {advice && (
          <div className="mt-4 bg-indigo-950/50 p-4 rounded-xl border border-indigo-500/20">
             {/* Simple formatting for markdown-style response */}
            <div className="text-sm text-indigo-100 whitespace-pre-line leading-relaxed">
              {advice}
            </div>
            <button 
              onClick={generateInsight} 
              className="mt-4 text-xs text-indigo-400 hover:text-white underline"
            >
              Refresh Analysis
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
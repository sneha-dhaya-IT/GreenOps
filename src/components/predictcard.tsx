'use client';
import { useEffect, useState } from 'react';
import { BrainCircuit } from 'lucide-react';

export default function PredictCard() {
  const [prediction, setPrediction] = useState<any>(null);

  useEffect(() => {
    fetch('/api/predict').then(res => res.json()).then(data => setPrediction(data));
  }, []);

  return (
    <div className="p-8 rounded-3xl border border-purple-500/20 bg-purple-500/5 group">
      <div className="flex justify-between items-start mb-4">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500">ML Forecast</p>
        <BrainCircuit className="text-purple-400 animate-pulse" size={20} />
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-5xl font-black text-white">
          {prediction ? `${prediction.predictedNextMs}` : '...'}
        </span>
        <span className="text-sm font-medium text-slate-500">ms expected</span>
      </div>
      <p className="mt-6 text-sm text-slate-400">
        Our <span className="text-purple-400 font-semibold italic">Linear Regression model</span> analyzes recent traffic patterns to predict the carbon intensity of the next visitor session. 
        <br/><span className="text-xs text-purple-300/50 mt-2 block">Current Trend: {prediction?.currentTrend}</span>
      </p>
    </div>
  );
}
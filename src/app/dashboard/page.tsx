import { supabase } from '@/lib/supabase';
import { calculateCarbon } from '@/lib/carbon-engine';
import CarbonChart from '@/components/Carbonchart';
import PredictCard from '@/components/predictcard';
import { Leaf, Zap, ShieldCheck, Activity } from 'lucide-react'; // Install lucide-react
import { getLiveGridIntensity } from '@/lib/Grid-Api';
import EcoAdvisor from '@/components/EcoAdvisor';
import ReportButton from '@/components/ReportButton';
import SystemCheck from '@/components/SystemCheck';

export default async function DashboardPage() {
// 1. Fetch Local DB Logs (Parallel Fetching for performance)
  const logsPromise = supabase
    .from('carbon_logs')
    .select('*')
    .order('created_at', { ascending: true });

  // 2. Fetch External Grid Data
  const gridPromise = getLiveGridIntensity();

  // Wait for both to finish
  const [{ data: logs }, gridData] = await Promise.all([logsPromise, gridPromise]);

  const totalMs = logs?.reduce((acc, log) => acc + log.execution_time_ms, 0) || 0;
  const { carbonGrams } = calculateCarbon(totalMs);
  const avgLatency = logs?.length ? (totalMs / logs.length).toFixed(2) : 0;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 pb-20">
      {/* 1. WELCOME & IDEOLOGY SECTION */}
      <section className="bg-gradient-to-b from-emerald-900/20 to-transparent pt-16 pb-12 border-b border-emerald-500/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="max-w-2xl">
              <h1 className="text-5xl font-extrabold text-white tracking-tight mb-4">
                Welcome to <span className="text-emerald-400">GreenOps</span>
              </h1>
            
              <p className="text-lg text-slate-400 leading-relaxed">
                Software execution isn't "free" for the planet. Every API call and database query consumes electricity. 
                <span className="text-emerald-300 font-medium"> GreenOps transforms raw performance metrics into environmental intelligence</span>, 
                helping you build carbon-aware applications for a sustainable future.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full md:w-auto">
              <FeatureMiniCard icon={<Zap size={18}/>} title="Real-time Tracking" desc="Edge-level latency monitoring." />
              <FeatureMiniCard icon={<Leaf size={18}/>} title="Carbon Conversion" desc="SCI Standard calculations." />
              <FeatureMiniCard icon={<Activity size={18}/>} title="ML Forecasting" desc="Predictive emission peaks." />
              <FeatureMiniCard icon={<ShieldCheck size={18}/>} title="Secure Ledger" desc="Immutable usage logs." />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            <div className="lg:col-span-2">
                {/* Your Existing Charts */}
                <CarbonChart data={logs || []} />
            </div>
            
            {/* The AI Advisor sits on the side */}
            <div className="h-full">
                <EcoAdvisor logs={logs || []} />
            </div>
        </div>
      </section>
   
<header className="mb-10 flex flex-col md:flex-row justify-between items-end gap-4">
    
  <div>
    <h1 className="text-4xl font-extrabold text-white tracking-tight">GreenOps Dashboard</h1>
    <p className="text-slate-400 mt-2">Real-time Software Carbon Intensity (SCI) Monitoring</p>
  </div>
  
  
  <div className="flex items-center gap-3">
    <div className="flex items-center gap-3">
    <SystemCheck /> {/* New Alert Button */}
    </div>
    {/* The Report Button - Passes the logs data to it */}
    <ReportButton logs={logs || []} />
    
    <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full hidden md:block">
      <span className="text-emerald-400 text-sm font-medium">● System Live</span>
    </div>
  </div>
</header>

      <div className="mb-8 p-4 bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl border border-slate-700 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-full ${getGridColor(gridData.index)} bg-opacity-20`}>
           {/* Dynamic Icon based on intensity */}
           <div className={`w-3 h-3 rounded-full ${getGridColor(gridData.index, true)} animate-pulse`} />
        </div>
        <div>
           <h3 className="text-white font-bold">Live National Grid Status</h3>
           <p className="text-sm text-slate-400">
             Current Intensity: <span className="font-mono text-white">{gridData.actual} gCO2/kWh</span> 
             <span className="mx-2">•</span> 
             Status: <span className="uppercase font-bold">{gridData.index}</span>
           </p>
        </div>
      </div>
      <div className="hidden md:block text-right">
         <p className="text-xs text-slate-500">Source: Carbon Intensity API</p>
         <p className="text-xs text-slate-600">Updated every 30 mins</p>
      </div>
    </div>

      {/* 2. ENHANCED DASHBOARD METRICS */}
      <div className="max-w-7xl mx-auto px-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <InfoCard 
            title="Total Carbon Weight" 
            value={`${carbonGrams}g`} 
            unit="gCO2e"
            color="emerald"
            description="The estimated weight of carbon dioxide emitted into the atmosphere based on your server's total compute time and the global average grid intensity."
          />
          <InfoCard 
            title="Avg. Compute Cost" 
            value={`${avgLatency}`} 
            unit="ms"
            color="blue"
            description="The average time it takes for your server to respond. Lower latency doesn't just mean speed—it means less energy used per user request."
          />
          <PredictCard /> 
        </div>

        {/* 3. VISUAL ANALYSIS SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-white">Emission Intensity Over Time</h3>
              <p className="text-sm text-slate-500 mt-1">Visualization of energy spikes during peak traffic periods.</p>
            </div>
            <CarbonChart data={logs || []} />
          </div>

          <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-3xl">
            <h3 className="text-xl font-bold text-white mb-6">Hotspot Audit</h3>
            <p className="text-sm text-slate-500 mb-6">Top 5 endpoints contributing to your carbon footprint.</p>
            <ul className="space-y-6">
              {logs?.slice(-5).map((log, i) => (
                <li key={i} className="flex flex-col gap-1 border-l-2 border-emerald-500/30 pl-4">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{log.endpoint}</span>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-white">{log.execution_time_ms.toFixed(2)}ms</span>
                    <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">High Efficiency</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper for colors
function getGridColor(index: string, isText = false) {
  const map: any = {
    'very low': isText ? 'bg-emerald-400' : 'bg-emerald-500',
    'low': isText ? 'bg-emerald-400' : 'bg-emerald-500',
    'moderate': isText ? 'bg-yellow-400' : 'bg-yellow-500',
    'high': isText ? 'bg-orange-500' : 'bg-orange-600',
    'very high': isText ? 'bg-red-500' : 'bg-red-600',
  };
  return map[index] || 'bg-slate-500';
}

// UI HELPER COMPONENTS
function FeatureMiniCard({ icon, title, desc }: any) {
  return (
    <div className="flex items-start gap-3 p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-all cursor-default w-48">
      <div className="text-emerald-400">{icon}</div>
      <div>
        <p className="text-xs font-bold text-white">{title}</p>
        <p className="text-[10px] text-slate-500 line-clamp-1">{desc}</p>
      </div>
    </div>
  );
}

function InfoCard({ title, value, unit, description, color }: any) {
  const colors: any = {
    emerald: "border-emerald-500/20 text-emerald-400 bg-emerald-500/5",
    blue: "border-blue-500/20 text-blue-400 bg-blue-500/5"
  };
  return (
    <div className={`p-8 rounded-3xl border ${colors[color]} relative group`}>
      <p className="text-xs uppercase tracking-[0.2em] font-bold text-slate-500 mb-2">{title}</p>
      <div className="flex items-baseline gap-2">
        <span className="text-5xl font-black text-white">{value}</span>
        <span className="text-sm font-medium text-slate-500">{unit}</span>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-slate-400 opacity-80 group-hover:opacity-100 transition-opacity">
        {description}
      </p>
    </div>
  );
}


import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Cpu, 
  Activity, 
  Terminal, 
  Database, 
  Maximize2, 
  History,
  LayoutDashboard,
  BrainCircuit,
  MessageSquareDiff
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PATTERNS = [
  { id: 'debate', name: 'Adversarial Debate', icon: MessageSquareDiff, status: 'Active' },
  { id: 'orchestrator', name: 'Orchestrator-Workers', icon: BrainCircuit, status: 'Active' },
  { id: 'routing', name: 'Dynamic Routing', icon: Activity, status: 'Idle' },
  { id: 'parallel', name: 'Parallel Execution', icon: Cpu, status: 'Idle' }
];

const MetricCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="glass-pane p-6 flex flex-col gap-2 relative overflow-hidden group">
    <div className="flex justify-between items-start">
      <span className="text-dim text-sm font-medium uppercase tracking-wider">{label}</span>
      <Icon className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" style={{ color }} />
    </div>
    <div className="text-3xl font-bold tracking-tight">{value}</div>
    <div className="absolute inset-x-0 bottom-0 h-1 transition-all opacity-20 group-hover:opacity-50" style={{ background: color }} />
  </div>
);

const App: React.FC = () => {
  const [activePattern, setActivePattern] = useState('debate');

  return (
    <div className="min-h-screen flex p-4 gap-4 overflow-hidden">
      {/* Sidebar navigation */}
      <aside className="w-80 glass-pane p-6 flex flex-col gap-8 animate-fade">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-fuchsia-500 flex-center">
            <Cpu className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tighter gradient-text">AGENTICOS</h1>
        </div>

        <nav className="flex flex-col gap-2">
          <div className="text-dim text-xs font-bold uppercase px-2 mb-2 tracking-widest opacity-50">Patterns</div>
          {PATTERNS.map((p) => (
            <button
              key={p.id}
              onClick={() => setActivePattern(p.id)}
              className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 font-medium ${
                activePattern === p.id 
                  ? 'bg-gradient-to-r from-cyan-400/20 to-transparent border-l-4 border-cyan-400 text-white' 
                  : 'text-dim hover:bg-white/5 hover:text-white border-l-4 border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <p.icon className="w-4 h-4" />
                <span>{p.name}</span>
              </div>
              {p.status === 'Active' && (
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)] animate-pulse" />
              )}
            </button>
          ))}
        </nav>
        
        <div className="mt-auto px-2">
          <div className="glass-pane p-4 text-xs flex flex-col gap-2 bg-gradient-to-br from-fuchsia-500/10 to-transparent border-fuchsia-500/20">
            <div className="flex items-center gap-2 text-fuchsia-300 font-bold">
              <ShieldAlert className="w-3 h-3" />
              <span>SYSTEM OPERATIONAL</span>
            </div>
            <p className="opacity-60">Engine version 1.0.4-stable</p>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 flex flex-col gap-4">
        {/* Top Header Metrics */}
        <header className="grid grid-cols-4 gap-4 h-32 animate-fade">
          <MetricCard label="Active Agents" value="12" icon={BrainCircuit} color="#00f2ff" />
          <MetricCard label="Tasks Completed" value="842" icon={Activity} color="#ff00ea" />
          <MetricCard label="Avg Latency" value="1.2s" icon={Terminal} color="#fcd34d" />
          <MetricCard label="Cost Avoided" value="$14,204" icon={Database} color="#4ade80" />
        </header>

        {/* Visualizer Area */}
        <section className="flex-1 glass-pane relative flex overflow-hidden animate-fade" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.05),transparent)] pointer-events-none" />
          
          <div className="w-full flex-center p-12 text-center flex-col gap-4">
             <div className="w-24 h-24 rounded-full border-2 border-dashed border-cyan-400/30 flex-center animate-spin-slow">
               <BrainCircuit className="w-12 h-12 text-cyan-400 opacity-50" />
             </div>
             <h2 className="text-2xl font-bold tracking-tight opacity-80 uppercase tracking-widest">
                Flow Visualization: {activePattern.toUpperCase()}
             </h2>
             <p className="text-dim max-w-md">
                AetherFlow is connecting to the engine... Initializing adversarial nodes for multi-agent negotiation.
             </p>
          </div>

          <div className="absolute bottom-6 right-6 flex gap-2">
            <button className="glass-pane p-3 hover:bg-cyan-400/20 transition-colors">
              <Maximize2 className="w-5 h-5 text-cyan-400" />
            </button>
            <button className="glass-pane p-3 hover:bg-cyan-400/20 transition-colors">
              <History className="w-5 h-5 text-cyan-400" />
            </button>
          </div>
        </section>

        {/* Console / Output */}
        <footer className="h-48 glass-pane p-4 font-mono text-xs overflow-hidden flex flex-col gap-2 animate-fade" style={{ animationDelay: '0.2s' }}>
          <div className="flex justify-between items-center px-2 py-1 bg-white/5 border-b border-white/10 mb-2">
            <span className="text-dim font-bold tracking-widest uppercase">System Console</span>
            <span className="text-cyan-400 animate-pulse">● LIVE</span>
          </div>
          <div className="flex-1 p-2 space-y-1 opacity-80 overflow-y-auto">
            <p className="text-cyan-400">[09:24:12] [ENGINE] Initializing DebatePattern(advocates=['gpt-4o', 'claude-3-opus'], judge='gpt-4o')</p>
            <p className="text-fuchsia-400">[09:24:13] [TRACING] Step: Setup | Identifying positions...</p>
            <p>[09:24:14] [TRACING] Step: Arguing | Advocate A is forming opening argument...</p>
            <p>[09:24:15] [TRACING] Step: Arguing | Advocate B is forming opening argument...</p>
            <p className="text-emerald-400">[09:24:16] [ENGINE] 2 nodes finalized. Transitioning to Rebuttal round.</p>
          </div>
        </footer>
      </main>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}} />
    </div>
  );
};

export default App;

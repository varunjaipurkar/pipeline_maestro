import React from 'react';
import PipelineCard from '../../components/PipelineCard';
import { Search, Filter, Plus, Activity, CheckCircle2, XCircle, Clock, Sparkles, Brain, ArrowUpRight, Zap, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ pipelines, onSelectPipeline, onViewAll }) => {
  const recentPipelines = pipelines.slice(0, 3);

  const stats = [
    { label: 'Total Pipelines', value: pipelines.length.toString(), icon: <Activity size={20} />, color: 'var(--accent-primary)' },
    { label: 'Successful', value: pipelines.filter(p => p.status === 'success').length.toString(), icon: <CheckCircle2 size={20} />, color: 'var(--status-success)' },
    { label: 'Failed', value: pipelines.filter(p => p.status === 'failed').length.toString(), icon: <XCircle size={20} />, color: 'var(--status-error)' },
    { label: 'Running', value: pipelines.filter(p => p.status === 'running').length.toString(), icon: <Clock size={20} />, color: 'var(--status-info)' },
  ];

  return (
    <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '8px' }}>Pipeline Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Orchestrate and monitor your CI/CD workflows across all repositories.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={onViewAll} className="btn-primary" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={18} />
            View All Pipelines
          </button>
        </div>
      </header>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="glass" 
            style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '20px' }}
          >
            <div className="glass" style={{ padding: '12px', background: `${stat.color}10`, color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{stat.label}</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </section>

      <section className="glass" style={{ padding: '24px', position: 'relative', overflow: 'hidden', border: '1px solid rgba(99, 102, 241, 0.2)' }}>
        <div style={{ position: 'absolute', top: '-20px', right: '-20px', opacity: 0.05 }}>
          <Brain size={120} color="var(--accent-primary)" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <Sparkles size={20} color="var(--accent-primary)" />
          <h2 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Maestro AI Insights</h2>
          <span className="badge" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--accent-primary)' }}>Beta</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          {[
            { title: 'Optimization Tip', desc: 'Parallelizing your "Auth Module" tests could save 32s per run.', icon: <Zap size={16} /> },
            { title: 'Security Alert', desc: 'Found 3 outdated dependencies in "Backend API". Click to patch.', icon: <ShieldCheck size={16} /> },
            { title: 'Resource Insight', desc: 'Deployment memory usage is stable at 64% over the last 24h.', icon: <Cpu size={16} /> }
          ].map((insight, idx) => (
            <motion.div 
              whileHover={{ x: 5 }}
              key={idx} 
              style={{ 
                padding: '16px', 
                background: 'rgba(255,255,255,0.03)', 
                borderRadius: '12px', 
                border: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                cursor: 'pointer'
              }}
            >
              <div style={{ color: 'var(--accent-primary)', marginTop: '2px' }}>{insight.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', opacity: 0.6 }}>{insight.title}</span>
                  <ArrowUpRight size={14} opacity={0.4} />
                </div>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{insight.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>Recent Activity</h2>
      </div>

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
        {recentPipelines.map((pipeline, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            key={pipeline.name}
          >
            <PipelineCard {...pipeline} onClick={() => onSelectPipeline(pipeline)} />
          </motion.div>
        ))}
      </section>
    </div>
  );
};

export default Dashboard;

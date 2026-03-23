import React from 'react';
import { Play, MoreVertical, GitBranch, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const PipelineCard = ({ name, repo, branch, lastRun, status, duration, onClick }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'success': return <CheckCircle2 size={18} className="status-success" />;
      case 'failed': return <XCircle size={18} className="status-error" />;
      case 'running': return <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}><Clock size={18} className="status-running" /></motion.div>;
      default: return <AlertCircle size={18} className="status-pending" />;
    }
  };

  const getStatusClass = () => `status-badge status-${status}`;

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="glass glass-hover" 
      style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left', cursor: 'pointer' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div className="glass" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)' }}>
            <GitBranch size={20} color="var(--accent-primary)" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>{name}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{repo}</p>
          </div>
        </div>
        <button className="glass" style={{ padding: '6px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-secondary)' }}>
          <MoreVertical size={20} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <span className={getStatusClass()}>{status}</span>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={14} /> {duration}
        </span>
      </div>

      <div style={{ height: '1px', background: 'var(--border-glass)' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Branch: <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{branch}</span>
        </div>
        <button className="btn-primary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
          <Play size={14} />
          Run
        </button>
      </div>
    </motion.div>
  );
};

export default PipelineCard;

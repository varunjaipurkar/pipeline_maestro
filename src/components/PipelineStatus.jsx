import React from 'react';
import { Package, ShieldCheck, Rocket, ChevronRight, CheckCircle2, Clock, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const PipelineStatus = ({ stages, activeStage, isRunning, onRun }) => {
  const getIcon = (id, status) => {
    const color = status === 'success' ? 'var(--status-success)' : status === 'running' ? 'var(--accent-primary)' : 'var(--text-secondary)';
    switch (id) {
      case 'build': return <Package size={22} color={color} />;
      case 'test': return <ShieldCheck size={22} color={color} />;
      case 'deploy': return <Rocket size={22} color={color} />;
      default: return null;
    }
  };

  return (
    <div className="glass" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Pipeline Execution</h3>
        <button 
          className="btn-primary" 
          onClick={onRun} 
          disabled={isRunning}
          style={{ opacity: isRunning ? 0.5 : 1, cursor: isRunning ? 'not-allowed' : 'pointer' }}
        >
          {isRunning ? <Clock size={16} /> : <Play size={16} />}
          {isRunning ? 'Running...' : 'Run Pipeline'}
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        {stages.map((stage, i) => (
          <React.Fragment key={stage.id}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', zIndex: 1 }}>
              <motion.div 
                animate={stage.status === 'running' ? { scale: [1, 1.1, 1], boxShadow: ['0 0 0px 0px rgba(99,102,241,0)', '0 0 20px 5px rgba(99,102,241,0.3)', '0 0 0px 0px rgba(99,102,241,0)'] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className="glass" 
                style={{ 
                  width: '64px', height: '64px', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: stage.status === 'success' ? 'rgba(16,185,129,0.1)' : stage.status === 'running' ? 'rgba(99,102,241,0.1)' : 'rgba(255,255,255,0.05)',
                  border: stage.status === 'success' ? '1px solid rgba(16,185,129,0.3)' : stage.status === 'running' ? '1px solid rgba(99,102,241,0.3)' : '1px solid var(--border-glass)'
                }}
              >
                {stage.status === 'success' ? <CheckCircle2 size={24} className="status-success" /> : getIcon(stage.id, stage.status)}
              </motion.div>
              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: stage.status === 'pending' ? 'var(--text-secondary)' : 'var(--text-primary)' }}>{stage.label}</span>
              <span className={`status-badge status-${stage.status}`} style={{ fontSize: '0.65rem' }}>{stage.status}</span>
            </div>
            {i < stages.length - 1 && (
              <div style={{ flex: 1, height: '2px', background: 'var(--border-glass)', margin: '0 12px', marginTop: '-40px', position: 'relative' }}>
                {stage.status === 'success' && (
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    style={{ height: '100%', background: 'var(--status-success)' }}
                    transition={{ duration: 0.5 }}
                  />
                )}
                {stage.status === 'running' && (
                  <motion.div 
                    initial={{ left: 0 }}
                    animate={{ left: '100%' }}
                    style={{ width: '40px', height: '100%', background: 'var(--accent-primary)', position: 'absolute' }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default PipelineStatus;

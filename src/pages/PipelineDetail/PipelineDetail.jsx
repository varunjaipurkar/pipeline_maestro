import React from 'react';
import { usePipeline } from '../../hooks/usePipeline';
import PipelineStatus from '../../components/PipelineStatus';
import LogConsole from '../../components/LogConsole';
import { ChevronLeft, GitBranch, Clock, Calendar, Hash } from 'lucide-react';

const PipelineDetail = ({ pipeline, onBack, onStatusChange }) => {
  const { stages, activeStage, logs, isRunning, runPipeline } = usePipeline(onStatusChange);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button 
          onClick={onBack}
          className="glass glass-hover" 
          style={{ padding: '8px', border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '12px' }}>
            {pipeline.name}
            <span className={`status-badge status-${pipeline.status}`} style={{ fontSize: '0.75rem' }}>{pipeline.status}</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>{pipeline.repo} • {pipeline.branch}</p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <PipelineStatus 
            stages={stages} 
            activeStage={activeStage} 
            isRunning={isRunning} 
            onRun={runPipeline} 
          />
          <LogConsole logs={logs} activeStage={activeStage} />
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass" style={{ padding: '20px' }}>
            <h4 style={{ marginBottom: '16px', fontSize: '1rem', fontWeight: 600 }}>Pipeline Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Hash size={14}/> Run ID</span>
                    <span style={{ fontWeight: 500 }}>#42881</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Clock size={14}/> Duration</span>
                    <span style={{ fontWeight: 500 }}>{pipeline.duration}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                    <span style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '8px' }}><Calendar size={14}/> Triggered</span>
                    <span style={{ fontWeight: 500 }}>2h ago</span>
                </div>
            </div>
          </div>

          <div className="glass" style={{ padding: '20px' }}>
            <h4 style={{ marginBottom: '16px', fontSize: '1rem', fontWeight: 600 }}>Git Commit</h4>
            <div style={{ 
                padding: '12px', 
                background: 'rgba(255,255,255,0.03)', 
                borderRadius: '8px',
                fontSize: '0.8125rem',
                border: '1px solid var(--border-glass)'
            }}>
                <div style={{ fontWeight: 600, marginBottom: '4px' }}>feat: add auth layer</div>
                <div style={{ opacity: 0.6 }}>7e2a9b1 • Varun</div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PipelineDetail;

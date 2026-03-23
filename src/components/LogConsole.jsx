import React, { useEffect, useRef, useState } from 'react';
import { Terminal, Download, Search, Settings, Brain, Sparkles, Loader2, X } from 'lucide-react';

const LogConsole = ({ logs, activeStage }) => {
  const scrollRef = useRef(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);

  const handleAnalyze = () => {
    if (logs.length === 0) return;
    setIsAnalyzing(true);
    setAiAnalysis(null);
    
    // Simulate AI analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setAiAnalysis({
        summary: "Pipeline orchestration is optimal. Minor dependency warnings detected in build stage.",
        insights: [
          "Parallelizing test suites could reduce total duration by 40s.",
          "NPM cache miss detected; check runner configuration for speedup.",
          "Memory usage peaked at 78% during deployment - consider scaling."
        ]
      });
    }, 2000);
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="glass" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '400px', 
      overflow: 'hidden',
      background: 'rgba(5, 5, 10, 0.8)',
      border: '1px solid rgba(255, 255, 255, 0.05)'
    }}>
      <header style={{ 
        padding: '12px 20px', 
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.02)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Terminal size={18} color="var(--accent-primary)" />
          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Pipeline Logs {activeStage && `- ${activeStage.toUpperCase()}`}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button 
            onClick={handleAnalyze} 
            disabled={isAnalyzing || logs.length === 0}
            className="glass glass-hover" 
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px', 
              padding: '6px 12px', 
              fontSize: '0.75rem', 
              color: 'var(--accent-primary)',
              cursor: logs.length === 0 ? 'not-allowed' : 'pointer',
              border: 'none',
              opacity: logs.length === 0 ? 0.5 : 1
            }}
          >
            {isAnalyzing ? <Loader2 size={14} className="spin" /> : <Brain size={14} />}
            Maestro AI
          </button>
          <button style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Search size={16} /></button>
          <button style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Download size={16} /></button>
          <button style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><Settings size={16} /></button>
        </div>
      </header>

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {aiAnalysis && (
          <div className="glass" style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            width: '320px',
            zIndex: 10,
            padding: '20px',
            background: 'rgba(15, 15, 25, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid var(--accent-primary)',
            boxShadow: '0 8px 32px rgba(99, 102, 241, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
                <Sparkles size={16} />
                <span style={{ fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase' }}>Maestro AI Insight</span>
              </div>
              <X size={16} color="var(--text-secondary)" cursor="pointer" onClick={() => setAiAnalysis(null)} />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', lineHeight: '1.4' }}>{aiAnalysis.summary}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {aiAnalysis.insights.map((insight, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  <div style={{ minWidth: '4px', height: '4px', borderRadius: '50%', background: 'var(--accent-primary)', marginTop: '6px' }} />
                  {insight}
                </div>
              ))}
            </div>
          </div>
        )}

        <div 
          ref={scrollRef}
          style={{ 
            flex: 1, 
            padding: '20px', 
            overflowY: 'auto', 
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.8125rem',
            lineHeight: '1.6',
            color: 'var(--text-secondary)'
          }}
        >
        {logs.length === 0 ? (
          <div style={{ opacity: 0.3, textAlign: 'center', marginTop: '40px' }}>No logs available. Start the pipeline to see execution details.</div>
        ) : (
          logs.map((log, i) => (
            <div key={i} style={{ 
              display: 'flex', 
              gap: '12px',
              borderLeft: log.includes('PASS') ? '2px solid var(--status-success)' : log.includes('error') ? '2px solid var(--status-error)' : '2px solid transparent',
              paddingLeft: '8px',
              marginBottom: '4px'
            }}>
              <span style={{ opacity: 0.4, minWidth: '85px', userSelect: 'none' }}>[{i + 1}]</span>
              <span style={{ color: log.includes('PASS') ? 'var(--status-success)' : log.includes('>') ? 'var(--accent-primary)' : 'inherit' }}>{log}</span>
            </div>
          ))
        )}
      </div>
    </div>
  </div>
  );
};

export default LogConsole;

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Auth from './pages/Auth/Auth';
import Dashboard from './pages/Dashboard/Dashboard';
import Pipelines from './pages/Pipelines/Pipelines';
import PipelineDetail from './pages/PipelineDetail/PipelineDetail';
import Repositories from './pages/Repositories/Repositories';
import Logs from './pages/Logs/Logs';
import Settings from './pages/Settings/Settings';

const INITIAL_PIPELINES = [
  { name: 'Backend API Service', repo: 'github.com/maestro/api-core', branch: 'main', duration: '2m 45s', status: 'success' },
  { name: 'Web Portal Frontend', repo: 'github.com/maestro/portal-ui', branch: 'develop', duration: '1m 20s', status: 'running' },
  { name: 'Data Processor', repo: 'github.com/maestro/data-worker', branch: 'feature/v2', duration: '3m 10s', status: 'failed' },
  { name: 'Auth Module', repo: 'github.com/maestro/auth-lib', branch: 'main', duration: '45s', status: 'success' },
  { name: 'Mobile App CI', repo: 'github.com/maestro/app-ios', branch: 'main', duration: '5m 12s', status: 'pending' },
  { name: 'Analytics Service', repo: 'github.com/maestro/analytics', branch: 'main', duration: '3m 22s', status: 'success' },
];

function App() {
  const [pipelines, setPipelines] = useState(() => {
    const saved = localStorage.getItem('maestro_pipelines');
    return saved ? JSON.parse(saved) : INITIAL_PIPELINES;
  });
  const [selectedPipeline, setSelectedPipeline] = useState(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('maestro_auth') === 'true';
  });
  
  const [newPipeline, setNewPipeline] = useState({ name: '', repo: '', branch: 'main' });

  useEffect(() => {
    localStorage.setItem('maestro_pipelines', JSON.stringify(pipelines));
  }, [pipelines]);
  
  useEffect(() => {
    localStorage.setItem('maestro_auth', isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPipelines(current => {
        let changed = false;
        const updated = current.map(p => {
          if (p.status === 'running') {
            if (Math.random() > 0.8) {
              changed = true;
              return { ...p, status: Math.random() > 0.9 ? 'failed' : 'success' };
            }
            changed = true;
            let timeParts = p.duration.split(' ');
            let ms = timeParts.length === 2 ? parseInt(timeParts[0]) * 60 + parseInt(timeParts[1]) : 0;
            if (p.duration === '-') ms = 0;
            ms += 3;
            return { ...p, duration: `${Math.floor(ms/60)}m ${ms%60}s` };
          } else if (p.status === 'pending' || p.status === 'failed') {
            if (Math.random() > 0.95) {
              changed = true;
              return { ...p, status: 'running', duration: '0m 1s' };
            }
          }
          return p;
        });
        return changed ? updated : current;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleCreatePipeline = () => {
    if (!newPipeline.name || !newPipeline.repo) return;
    const p = { ...newPipeline, duration: '-', status: 'pending' };
    setPipelines([p, ...pipelines]);
    setIsModalOpen(false);
    setNewPipeline({ name: '', repo: '', branch: 'main' });
  };

  const updateStatus = (name, status) => {
    setPipelines(prev => prev.map(p => p.name === name ? { ...p, status } : p));
    if (selectedPipeline?.name === name) {
        setSelectedPipeline(prev => ({ ...prev, status }));
    }
  };

  const renderContent = () => {
    if (selectedPipeline) {
      return (
        <PipelineDetail 
          pipeline={selectedPipeline} 
          onBack={() => setSelectedPipeline(null)} 
          onStatusChange={(status) => updateStatus(selectedPipeline.name, status)}
        />
      );
    }

    switch (activeView) {
      case 'dashboard':
        return <Dashboard pipelines={pipelines} onSelectPipeline={setSelectedPipeline} onViewAll={() => setActiveView('pipelines')} />;
      case 'pipelines':
        return <Pipelines pipelines={pipelines} onSelectPipeline={setSelectedPipeline} onNewPipeline={() => setIsModalOpen(true)} />;
      case 'repositories':
        return <Repositories />;
      case 'logs':
        return <Logs />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard pipelines={pipelines} onSelectPipeline={setSelectedPipeline} onViewAll={() => setActiveView('pipelines')} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: 'transparent' }}>
        <Auth onLogin={() => setIsAuthenticated(true)} />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: 'transparent' }}>
      <Sidebar 
        activeView={selectedPipeline ? 'pipelines' : activeView} 
        onViewChange={(view) => {
            setSelectedPipeline(null);
            setActiveView(view);
        }} 
        onNewPipeline={() => setIsModalOpen(true)}
        onSignOut={() => setIsAuthenticated(false)}
      />
      <main style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
        {renderContent()}
      </main>

      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
        }}>
          <div className="glass" style={{ width: '400px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700 }}>New Pipeline</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Pipeline Name</label>
              <input 
                className="glass" 
                style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', outline: 'none', color: 'white' }} 
                placeholder="e.g. Auth Service" 
                value={newPipeline.name}
                onChange={(e) => setNewPipeline({ ...newPipeline, name: e.target.value })}
              />
              <label style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Repository URL</label>
              <input 
                className="glass" 
                style={{ padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)', outline: 'none', color: 'white' }} 
                placeholder="github.com/..." 
                value={newPipeline.repo}
                onChange={(e) => setNewPipeline({ ...newPipeline, repo: e.target.value })}
              />
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <button 
                className="btn-primary" 
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={handleCreatePipeline}
              >Create</button>
              <button 
                className="glass glass-hover" 
                style={{ flex: 1, color: 'white', padding: '10px', border: 'none', cursor: 'pointer' }}
                onClick={() => setIsModalOpen(false)}
              >Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

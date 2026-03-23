import React, { useState } from 'react';
import { GitBranch, Globe, Lock, Plus, ExternalLink, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const Repositories = () => {
  const [syncing, setSyncing] = useState({});

  const handleSync = (name) => {
    setSyncing(prev => ({ ...prev, [name]: true }));
    setTimeout(() => {
      setSyncing(prev => ({ ...prev, [name]: false }));
    }, 1500);
  };

  const repos = [
    { name: 'maestro-api-core', provider: 'GitHub', type: 'Private', status: 'Connected', lastSync: '10m ago' },
    { name: 'maestro-portal-ui', provider: 'GitHub', type: 'Public', status: 'Connected', lastSync: '2h ago' },
    { name: 'maestro-data-worker', provider: 'GitLab', type: 'Private', status: 'Action Required', lastSync: '1d ago' },
    { name: 'maestro-auth-lib', provider: 'GitHub', type: 'Private', status: 'Connected', lastSync: '5m ago' },
  ];

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '8px' }}>Source Control</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage and synchronize your Git repositories across different providers.</p>
        </div>
        <button className="btn-primary">
          <Plus size={18} />
          Connect Repository
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
        {repos.map((repo, i) => (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={repo.name}
            className="glass glass-hover"
            style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="glass" style={{ padding: '10px', background: 'rgba(255,255,255,0.05)' }}>
                  <GitBranch size={20} color="var(--accent-primary)" />
                </div>
                <div>
                  <h3 style={{ fontWeight: 600 }}>{repo.name}</h3>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{repo.provider} • {repo.type}</p>
                </div>
              </div>
              <span className="badge" style={{
                background: repo.status === 'Connected' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                color: repo.status === 'Connected' ? 'var(--status-success)' : 'var(--status-error)',
                border: `1px solid ${repo.status === 'Connected' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`
              }}>
                {repo.status}
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Last synced: {repo.lastSync}</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => handleSync(repo.name)}
                  className="glass glass-hover"
                  style={{ padding: '8px', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                >
                  <RefreshCw size={16} className={syncing[repo.name] ? "spin" : ""} />
                </button>
                <button className="glass glass-hover" style={{ padding: '8px', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  <ExternalLink size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Repositories;

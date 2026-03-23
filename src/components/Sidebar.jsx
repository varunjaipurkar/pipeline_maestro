import React from 'react';
import { LayoutDashboard, GitBranch, Activity, Settings, PlusCircle, Terminal, LogOut } from 'lucide-react';

const Sidebar = ({ activeView, onViewChange, onNewPipeline, onSignOut }) => {
  const menuItems = [
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { id: 'pipelines', icon: <Activity size={20} />, label: 'Pipelines' },
    { id: 'repositories', icon: <GitBranch size={20} />, label: 'Repositories' },
    { id: 'logs', icon: <Terminal size={20} />, label: 'Logs' },
    { id: 'settings', icon: <Settings size={20} />, label: 'Settings' },
  ];

  return (
    <aside className="glass" style={{
      width: '280px',
      height: 'calc(100vh - 40px)',
      margin: '20px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '32px',
      position: 'sticky',
      top: '20px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div className="glass" style={{
          width: '40px',
          height: '40px',
          background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white'
        }}>
          <Activity size={24} />
        </div>
        <h2 className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: 700 }}>Maestro</h2>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        {menuItems.map((item) => (
          <div 
            key={item.id} 
            onClick={() => onViewChange(item.id)}
            className={activeView === item.id ? "" : "glass-hover"} 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: '10px',
              cursor: 'pointer',
              background: activeView === item.id ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
              color: activeView === item.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
              transition: 'all 0.2s ease',
              border: activeView === item.id ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent'
            }}
          >
            {item.icon}
            <span style={{ fontWeight: 500 }}>{item.label}</span>
          </div>
        ))}
      </nav>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <button onClick={onNewPipeline} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
          <PlusCircle size={18} />
          New Pipeline
        </button>
        <button onClick={onSignOut} className="glass glass-hover" style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--text-secondary)', border: 'none', background: 'transparent', cursor: 'pointer' }}>
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

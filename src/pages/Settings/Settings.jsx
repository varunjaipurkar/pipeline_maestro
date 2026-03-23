import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, Cpu, Zap, CreditCard, User, Save } from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = () => {
  const [settingsState, setSettingsState] = React.useState({
    'Enable AI Log Analysis': true,
    'Predictive Failure Alerts': true,
    'AI Optimization Suite': false,
    'Email Alerts on Failure': true,
    'Two-Factor Authentication': true
  });

  const toggleSetting = (label) => {
    setSettingsState(prev => ({ ...prev, [label]: !prev[label] }));
  };

  const sections = [
    {
      id: 'general',
      title: 'General Settings',
      icon: <SettingsIcon size={20} />,
      fields: [
        { label: 'Platform Name', value: 'Pipeline Maestro', type: 'text' },
        { label: 'Default Branch', value: 'main', type: 'text' },
      ]
    },
    {
      id: 'ai',
      title: 'Maestro AI Configuration',
      icon: <Cpu size={20} />,
      fields: [
        { label: 'Enable AI Log Analysis', type: 'toggle' },
        { label: 'Predictive Failure Alerts', type: 'toggle' },
        { label: 'AI Optimization Suite', type: 'toggle' },
      ]
    },
    {
      id: 'notifications',
      title: 'Notifications & Webhooks',
      icon: <Bell size={20} />,
      fields: [
        { label: 'Email Alerts on Failure', type: 'toggle' },
        { label: 'Slack Integration', value: 'Connected', type: 'status' },
      ]
    },
    {
      id: 'security',
      title: 'Security & Access',
      icon: <Shield size={20} />,
      fields: [
        { label: 'API Key Management', value: 'View Keys', type: 'link' },
        { label: 'Two-Factor Authentication', type: 'toggle' },
      ]
    }
  ];

  return (
    <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '8px' }}>Project Settings</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Configure your CI/CD orchestration parameters, AI features, and system integrations.</p>
        </div>
        <button className="btn-primary">
          <Save size={18} />
          Save Changes
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(450px, 1fr))', gap: '24px' }}>
        {sections.map((section, i) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            key={section.id}
            className="glass"
            style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '16px' }}>
              <div className="glass" style={{ padding: '8px', background: 'rgba(255,255,255,0.05)', color: 'var(--accent-primary)' }}>
                {section.icon}
              </div>
              <h3 style={{ fontWeight: 600 }}>{section.title}</h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {section.fields.map((field, fIdx) => (
                <div key={fIdx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{field.label}</span>
                  {field.type === 'toggle' ? (
                    <div
                      onClick={() => toggleSetting(field.label)}
                      className="glass"
                      style={{
                        width: '40px',
                        height: '20px',
                        borderRadius: '10px',
                        background: settingsState[field.label] ? 'var(--accent-primary)' : 'rgba(255,255,255,0.1)',
                        position: 'relative',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{
                        width: '16px',
                        height: '16px',
                        borderRadius: '50%',
                        background: 'white',
                        position: 'absolute',
                        left: settingsState[field.label] ? '22px' : '2px',
                        top: '2px',
                        transition: 'all 0.2s ease'
                      }} />
                    </div>
                  ) : field.type === 'text' ? (
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: 500 }}>{field.value}</span>
                  ) : (
                    <span style={{
                      fontSize: '0.75rem',
                      padding: '4px 10px',
                      borderRadius: '20px',
                      background: 'rgba(99, 102, 241, 0.1)',
                      color: 'var(--accent-primary)',
                      fontWeight: 600
                    }}>
                      {field.value}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Settings;

import React, { useState } from 'react';
import { Activity, Mail, Lock, Play } from 'lucide-react';
import { motion } from 'framer-motion';

const Auth = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    }
  };

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: 'transparent' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass"
        style={{ width: '400px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div className="glass" style={{
            width: '64px', height: '64px',
            background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
            borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
            boxShadow: '0 8px 32px rgba(139, 92, 246, 0.4)'
          }}>
            <Activity size={32} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h2 className="gradient-text" style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: '8px' }}>Maestro</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Welcome back. Please enter your details.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Email</label>
            <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', gap: '12px', background: 'rgba(255,255,255,0.02)' }}>
              <Mail size={18} color="var(--text-secondary)" />
              <input
                type="email"
                placeholder="developer@maestro.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '100%' }}
                required
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Password</label>
            <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '12px 16px', gap: '12px', background: 'rgba(255,255,255,0.02)' }}>
              <Lock size={18} color="var(--text-secondary)" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '100%' }}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '8px' }}>
            Sign In
            <Play size={16} style={{ marginLeft: '4px' }} />
          </button>
        </form>

        <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;

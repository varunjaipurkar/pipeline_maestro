import React, { useState } from 'react';
import PipelineCard from '../../components/PipelineCard';
import { Search, Filter, Activity, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const Pipelines = ({ pipelines, onSelectPipeline, onNewPipeline }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredPipelines = pipelines.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.repo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.875rem', fontWeight: 700, marginBottom: '8px' }}>All Pipelines</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Manage, trigger, and monitor all your CI/CD pipelines.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '8px 16px', gap: '12px' }}>
            <Search size={18} color="var(--text-secondary)" />
            <input 
              type="text" 
              placeholder="Search pipelines..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', outline: 'none', width: '240px' }}
            />
          </div>
          <button className="glass glass-hover" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--text-primary)' }}>
            <Filter size={18} />
            Filter
          </button>
          <button onClick={onNewPipeline} className="btn-primary" style={{ padding: '8px 16px' }}>
            <Plus size={18} />
            New Pipeline
          </button>
        </div>
      </header>

      {filteredPipelines.length === 0 ? (
        <div style={{ padding: '64px', textAlign: 'center', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <Activity size={48} opacity={0.5} />
            <p>No pipelines found matching your search.</p>
        </div>
      ) : (
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
            {filteredPipelines.map((pipeline, i) => (
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                key={pipeline.name}
            >
                <PipelineCard {...pipeline} onClick={() => onSelectPipeline(pipeline)} />
            </motion.div>
            ))}
        </section>
      )}
    </div>
  );
};

export default Pipelines;

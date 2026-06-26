import React, { useState } from 'react';
import { useRoadmapStore } from '../../store/useRoadmapStore.js';

export default function RoadmapControls() {
  const { milestones, addMilestone } = useRoadmapStore();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Core');
  const [prereq, setPrereq] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addMilestone(title, category, prereq || null);
    setTitle('');
    setPrereq('');
  };

  return (
    <div style={{
      width: '100%',
      maxWidth: '1024px',
      background: 'linear-gradient(135deg, rgba(15,23,42,0.4) 0%, rgba(3,7,18,0.6) 100%)',
      border: '1px solid rgba(99, 102, 241, 0.15)',
      padding: '28px',
      borderRadius: '24px',
      marginBottom: '24px',
      boxSizing: 'border-box',
      backdropFilter: 'blur(16px)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
    }}>
      <div style={{ marginBottom: '20px' }}>
        <h2 style={{ margin: '0', fontSize: '16px', fontWeight: '700', color: '#f1f5f9', letterSpacing: '-0.3px' }}>Path Configuration Architecture</h2>
        <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#64748b', lineHeight: '1.4' }}>Create new custom track pathways, assign categorizations, and link node tree dependencies instantly.</p>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', alignItems: 'end' }}>
        <div>
          <label style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: '700', color: '#818cf8', display: 'block', marginBottom: '8px', letterSpacing: '0.5px' }}>Milestone Name</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., State Architecture" className="custom-field" />
        </div>

        <div>
          <label style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: '700', color: '#818cf8', display: 'block', marginBottom: '8px', letterSpacing: '0.5px' }}>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="custom-field" style={{ height: '44px', cursor: 'pointer' }}>
            <option value="Core">Core Foundations</option>
            <option value="Language">Language Core</option>
            <option value="Tools">Development Tools</option>
            <option value="Frameworks">UI Frameworks</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: '700', color: '#818cf8', display: 'block', marginBottom: '8px', letterSpacing: '0.5px' }}>Prerequisite Lock Node</label>
          <select value={prereq} onChange={(e) => setPrereq(e.target.value)} className="custom-field" style={{ height: '44px', cursor: 'pointer', color: prereq ? '#f1f5f9' : '#475569' }}>
            <option value="">None (Root Node)</option>
            {Object.values(milestones).map((m) => (
              <option key={m.id} value={m.id}>{m.title}</option>
            ))}
          </select>
        </div>

        <button 
          type="submit" 
          style={{ 
            width: '100%', height: '44px', 
            background: 'linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)', 
            color: '#ffffff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', 
            fontSize: '13px', fontWeight: '700', cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onMouseEnter={(e) => { e.target.style.transform = 'translateY(-1px)'; e.target.style.boxShadow = '0 6px 20px rgba(79, 70, 229, 0.6)'; }}
          onMouseLeave={(e) => { e.target.style.transform = 'none'; e.target.style.boxShadow = '0 4px 15px rgba(79, 70, 229, 0.4)'; }}
        >
          + Append Milestone
        </button>
      </form>
    </div>
  );
}
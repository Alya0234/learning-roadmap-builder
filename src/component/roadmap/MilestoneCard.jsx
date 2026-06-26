import React, { useEffect, useRef } from 'react';
import { useRoadmapStore } from '../../store/useRoadmapStore.js';
import { gsap } from 'gsap';

export default function MilestoneCard({ milestone }) {
  const completeMilestone = useRoadmapStore((state) => state.completeMilestone);
  const cardRef = useRef(null);
  const { id, title, category, status, x, y } = milestone;

  // GSAP: Play a smooth pop elastic frame effect when unlocked
  useEffect(() => {
    if (status === 'unlocked' && cardRef.current) {
      gsap.fromTo(cardRef.current,
        { scale: 0.9, opacity: 0, y: y + 10 },
        { scale: 1, opacity: 1, y: y, duration: 0.5, ease: 'back.out(1.5)' }
      );
    }
  }, [status, y]);

  const getCategoryStyles = (cat) => {
    const configurations = {
      Core: { bg: 'rgba(99,102,241,0.08)', text: '#818cf8', border: 'rgba(99,102,241,0.2)' },
      Language: { bg: 'rgba(251,191,36,0.08)', text: '#fbbf24', border: 'rgba(251,191,36,0.2)' },
      Tools: { bg: 'rgba(192,132,252,0.08)', text: '#c084fc', border: 'rgba(192,132,252,0.2)' },
      Frameworks: { bg: 'rgba(34,211,238,0.08)', text: '#22d3ee', border: 'rgba(34,211,238,0.2)' }
    };
    return configurations[cat] || { bg: '#1e293b', text: '#94a3b8', border: '#334155' };
  };

  const cat = getCategoryStyles(category);

  // Core configuration style maps based entirely on graph status criteria
  const getCardStyle = () => {
    const base = { position: 'absolute', top: `${y}px`, left: `${x}px`, width: '230px', padding: '18px', borderRadius: '16px', boxSizing: 'border-box', zIndex: 10, transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', backdropFilter: 'blur(8px)' };
    
    if (status === 'completed') return { ...base, border: '1px solid rgba(16,185,129,0.4)', background: 'rgba(15,23,42,0.7)', boxShadow: '0 0 20px rgba(16,185,129,0.08)' };
    if (status === 'unlocked') return { ...base, border: '1px solid rgba(6,182,212,0.4)', background: '#0f172a', cursor: 'pointer', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.5), 0 0 20px rgba(6,182,212,0.05)' };
    
    return { ...base, border: '1px solid rgba(255,255,255,0.03)', background: 'rgba(3,7,18,0.4)', opacity: 0.3, pointerEvents: 'none' };
  };

  return (
    <div 
      ref={cardRef} 
      style={getCardStyle()}
      onMouseEnter={(e) => { if (status === 'unlocked') { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.7)'; } }}
      onMouseLeave={(e) => { if (status === 'unlocked') { e.currentTarget.style.transform = 'none'; e.currentTarget.style.borderColor = 'rgba(6,182,212,0.4)'; } }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '6px', background: cat.bg, color: cat.text, border: `1px solid ${cat.border}` }}>
          {category}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: status === 'completed' ? '#10b981' : status === 'unlocked' ? '#06b6d4' : '#475569', boxShadow: status !== 'locked' ? `0 0 8px ${status === 'completed' ? '#10b981' : '#06b6d4'}` : 'none' }} />
          <span style={{ fontSize: '10px', textTransform: 'uppercase', fontFamily: 'monospace', color: '#64748b', fontWeight: 'bold' }}>{status}</span>
        </div>
      </div>

      <h3 style={{ margin: '0 0 16px 0', fontSize: '14px', fontWeight: '700', color: '#f1f5f9', lineHeight: '1.4', trackingLetter: '-0.2px' }}>{title}</h3>

      {status === 'unlocked' && (
        <button 
          onClick={() => completeMilestone(id)}
          style={{ width: '100%', padding: '8px 0', fontSize: '12px', background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)', color: '#ffffff', border: 'none', borderRadius: '10px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(6,182,212,0.3)', transition: 'all 0.2s' }}
          onMouseEnter={(e) => e.target.style.opacity = '0.9'}
          onMouseLeave={(e) => e.target.style.opacity = '1'}
        >
          Mark Complete
        </button>
      )}

      {status === 'completed' && (
        <div style={{ textAlign: 'center', padding: '6px 0', fontSize: '12px', color: '#10b981', fontWeight: '700', background: 'rgba(16,185,129,0.05)', borderRadius: '10px', border: '1px solid rgba(16,185,129,0.1)' }}>
          ✓ Achieved
        </div>
      )}
    </div>
  );
}
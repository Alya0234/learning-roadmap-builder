import React, { useEffect, useRef } from 'react';
import { useRoadmapStore } from '../store/useRoadmapStore.js';
import MilestoneCard from '../component/roadmap/MilestoneCard.jsx';
import DependencyLine from '../component/roadmap/DependencyLine.jsx';
import RoadmapControls from '../component/roadmap/RoadmapControls.jsx';
import { gsap } from 'gsap';

export default function RoadmapCanvas() {
  const { milestones, dependencies, activeFilter, setFilter } = useRoadmapStore();
  const counterRef = useRef(null);
  const barRef = useRef(null);

  const total = Object.keys(milestones).length;
  const completed = Object.values(milestones).filter(m => m.status === 'completed').length;
  const progressPercent = total > 0 ? Math.round((completed / total) * 100) : 0;

  useEffect(() => {
    const ctx = { val: parseInt(counterRef.current?.innerText || '0', 10) };
    
    gsap.to(ctx, {
      val: progressPercent,
      duration: 0.8,
      ease: 'power3.out',
      onUpdate: () => {
        if (counterRef.current) counterRef.current.innerText = `${Math.floor(ctx.val)}%`;
      }
    });

    gsap.to(barRef.current, {
      width: `${progressPercent}%`,
      duration: 0.9,
      ease: 'power2.out'
    });
  }, [progressPercent]);

  const filteredMilestones = Object.values(milestones).filter(
    (m) => activeFilter === 'All' || m.category === activeFilter
  );

  const filters = ['All', 'Core', 'Language', 'Tools', 'Frameworks'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 20px', minHeight: '100vh', boxSizing: 'border-box' }}>
      
      {/* Analytics Dashboard Panel Component */}
      <div className="dashboard-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
        <div style={{ gridColumn: 'span 2' }}>
          <div style={{ fontSize: '11px', color: '#6366f1', fontWeight: '800', letterSpacing: '1.5px', textTransform: 'uppercase', marginBottom: '6px' }}>Interactive Journey Engine</div>
          <h1 style={{ margin: '0', fontSize: '32px', fontWeight: '800', color: '#ffffff', letterSpacing: '-0.5px' }}>Visual Learning Path Builder</h1>
          <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: '#94a3b8', lineHeight: '1.6' }}>
            Trace curriculum node requirements, resolve dynamic dependencies, and unlock structural learning paths smoothly inside an interactive workspace.
          </p>
        </div>

        {/* Path Progression Summary Ring Widget */}
        <div style={{ background: 'rgba(2, 6, 23, 0.5)', border: '1px solid rgba(99, 102, 241, 0.15)', padding: '24px', borderRadius: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: '11px', color: '#94a3b8', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Path Progression</span>
          <span ref={counterRef} style={{ fontSize: '46px', fontWeight: '900', color: '#10b981', margin: '4px 0', textShadow: '0 0 25px rgba(16,185,129,0.25)' }}>0%</span>
          <div style={{ width: '100%', background: '#1e293b', height: '6px', borderRadius: '9999px', overflow: 'hidden', position: 'relative', border: '1px solid #0f172a' }}>
            <div ref={barRef} style={{ width: '0%', height: '100%', background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)', boxShadow: '0 0 10px rgba(16,185,129,0.4)' }} />
          </div>
        </div>
      </div>

      <RoadmapControls />

      {/* Technology Categorization Filter Navigation System */}
      <div style={{ width: '100%', maxWidth: '1024px', marginBottom: '24px', display: 'flex', gap: '6px', background: 'rgba(15, 23, 42, 0.4)', border: '1px solid rgba(99, 102, 241, 0.12)', padding: '6px', borderRadius: '16px', overflowX: 'auto', backdropFilter: 'blur(8px)' }}>
        {filters.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            style={{
              padding: '8px 24px', fontSize: '12px', fontWeight: '600', borderRadius: '12px', border: 'none', cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              background: activeFilter === cat ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
              color: activeFilter === cat ? '#ffffff' : '#64748b',
              border: activeFilter === cat ? '1px solid rgba(99, 102, 241, 0.25)' : '1px solid transparent'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Primary SVG Graphic Canvas board area */}
      <div className="canvas-area">
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', minWidth: '950px', minHeight: '550px' }}>
          <defs>
            <linearGradient id="neonCyanGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="neonEmeraldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
          </defs>
          {dependencies.map((dep, index) => {
            const fromNode = milestones[dep.from];
            const toNode = milestones[dep.to];
            if (!fromNode || !toNode) return null;

            const visible = (activeFilter === 'All' || fromNode.category === activeFilter) &&
                            (activeFilter === 'All' || toNode.category === activeFilter);
            if (!visible) return null;
            return <DependencyLine key={index} fromNode={fromNode} toNode={toNode} />;
          })}
        </svg>

        <div style={{ position: 'absolute', inset: 0, minWidth: '950px', minHeight: '550px' }}>
          {filteredMilestones.map((m) => (
            <MilestoneCard key={m.id} milestone={m} />
          ))}
        </div>
      </div>
    </div>
  );
}
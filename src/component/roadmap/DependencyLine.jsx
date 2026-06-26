import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function DependencyLine({ fromNode, toNode }) {
  const pathRef = useRef(null);
  const isActive = fromNode.status === 'completed';

  useEffect(() => {
    if (pathRef.current) {
      const pathLength = pathRef.current.getTotalLength();
      
      if (isActive) {
        gsap.fromTo(pathRef.current, 
          { strokeDasharray: pathLength, strokeDashoffset: pathLength },
          { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }
        );
      } else {
        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        });
      }
    }
  }, [isActive, fromNode.x, fromNode.y, toNode.x, toNode.y]);

  const x1 = fromNode.x + 230; // Linked from right perimeter point boundary offsets
  const y1 = fromNode.y + 45;  
  const x2 = toNode.x;         
  const y2 = toNode.y + 45;

  const pathData = `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;

  return (
    <g>
      {/* Structural base pathway trace anchor layer */}
      <path d={pathData} fill="none" stroke="#1e293b" strokeWidth={2.5} opacity={0.6} />
      
      {/* Colored dynamic tracker overlay line path connector */}
      <path
        ref={pathRef}
        d={pathData}
        fill="none"
        stroke={fromNode.status === 'completed' ? 'url(#neonEmeraldGradient)' : 'url(#neonCyanGradient)'}
        strokeWidth={2.5}
        opacity={isActive ? 1 : 0.25}
      />
    </g>
  );
}
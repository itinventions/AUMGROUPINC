import React, { useState } from 'react';

interface MacroInspectProps {
  src: string;
  alt: string;
  className?: string;
  children?: React.ReactNode;
}

export function MacroInspect({ src, alt, className = '', children }: MacroInspectProps) {
  const [active, setActive] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setPos({ x, y });
  };

  return (
    <div
      className={`macro-inspect-wrap ${className}`.trim()}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={handleMouseMove}
    >
      {children || <img src={src} alt={alt} className="macro-base-img" loading="lazy" decoding="async" />}

      {active && (
        <div
          className="macro-loupe"
          aria-hidden="true"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            backgroundImage: `url(${src})`,
            backgroundPosition: `${pos.x}% ${pos.y}%`,
          }}
        />
      )}
    </div>
  );
}

import React, { useRef } from 'react';
import { useAnimationController, useInViewport } from '../context/AnimationController';

export type LightingTone = 'diamond' | 'gold' | 'silver' | 'emerald' | 'spotlight' | 'none';

interface LivingPhotoProps {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  altHoverSrc?: string;
  lighting?: LightingTone;
  cameraMode?: 'drift' | 'float' | 'zoom' | 'none';
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  children?: React.ReactNode;
}

export function LivingPhoto({
  src,
  srcSet,
  sizes,
  alt,
  altHoverSrc,
  lighting = 'spotlight',
  cameraMode = 'drift',
  className = '',
  imgClassName = '',
  loading = 'lazy',
  fetchPriority,
  children,
}: LivingPhotoProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const { isAmbientRunning } = useAnimationController();
  const inView = useInViewport(wrapRef);
  const active = isAmbientRunning && inView;

  return (
    <div
      ref={wrapRef}
      className={`living-photo living-camera-${cameraMode} ${
        active ? 'is-living-active' : 'is-living-paused'
      } ${className}`.trim()}
    >
      <img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        className={`living-photo-base ${imgClassName}`.trim()}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
      />

      {altHoverSrc && (
        <img
          src={altHoverSrc}
          alt=""
          aria-hidden="true"
          className="living-photo-alt"
          loading="lazy"
          decoding="async"
        />
      )}

      {lighting !== 'none' && (
        <>
          <span className={`living-lighting-layer living-light-${lighting}`} aria-hidden="true" />
          <span className="living-metallic-sweep" aria-hidden="true" />
        </>
      )}

      {children}
    </div>
  );
}

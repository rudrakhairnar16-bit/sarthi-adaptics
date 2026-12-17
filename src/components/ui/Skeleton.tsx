/**
 * Skeleton — Sarthi UI Component
 * Reusable loading placeholder with pulse animation.
 * Theme/high-contrast aware via design-token colors.
 */

'use client';

type SkeletonRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';

interface SkeletonProps {
  className?: string;
  /** Pulse animation (reduced-motion respected via globals.css) */
  animate?: boolean;
  width?: string | number;
  height?: string | number;
  rounded?: SkeletonRadius;
  'aria-label'?: string;
}

const RADIUS: Record<SkeletonRadius, string> = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  full: 'rounded-full',
};

function toPx(value: string | number | undefined): string | undefined {
  if (value === undefined) return undefined;
  return typeof value === 'number' ? `${value}px` : value;
}

export function Skeleton({
  className = '',
  animate = true,
  width,
  height,
  rounded = 'lg',
  'aria-label': ariaLabel,
}: SkeletonProps) {
  return (
    <div
      className={[
        'bg-[var(--color-bg-secondary)] border border-transparent',
        animate ? 'animate-pulse' : '',
        RADIUS[rounded],
        width ? `w-[${toPx(width)}]` : 'w-full',
        height ? `h-[${toPx(height)}]` : 'h-8',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      aria-hidden={ariaLabel ? 'false' : 'true'}
      aria-label={ariaLabel}
    />
  );
}

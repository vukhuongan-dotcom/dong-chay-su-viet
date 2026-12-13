'use client';

import { withBasePath } from '@/lib/assetPath';

export interface EntityAvatarProps {
  src: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
  className?: string;
}

export function EntityAvatar({
  src,
  name,
  size = 'sm',
  priority = false,
  className = '',
}: EntityAvatarProps) {
  const resolvedSrc = withBasePath(src);

  if (size === 'sm') {
    return (
      <span
        className={`inline-flex h-7 w-7 shrink-0 overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={`Chân dung ${name}`}
          loading="eager"
          decoding="async"
          className="entity-avatar-img h-full w-full object-cover object-top"
        />
      </span>
    );
  }

  if (size === 'md') {
    return (
      <span
        className={`inline-flex h-[52px] w-[52px] shrink-0 overflow-hidden rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={`Chân dung ${name}`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="entity-avatar-img h-full w-full rounded-[4px] object-cover object-top"
        />
      </span>
    );
  }

  return (
    <div
      className={`h-20 w-20 shrink-0 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-panel)] sm:h-[88px] sm:w-[88px] ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-[4px] border border-[var(--border-subtle)]">
        <img
          src={resolvedSrc}
          alt={`Chân dung ${name}`}
          loading="eager"
          decoding="async"
          className="entity-avatar-img h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

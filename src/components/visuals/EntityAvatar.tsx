'use client';

import { withBasePath } from '@/lib/assetPath';
import { toEntityThumbSrc } from '@/lib/version';

export interface EntityAvatarProps {
  src: string;
  thumbSrc?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}

export function EntityAvatar({
  src,
  thumbSrc,
  name,
  size = 'sm',
  priority = false,
  decorative = false,
  className = '',
}: EntityAvatarProps) {
  const resolvedSrc =
    size === 'lg'
      ? withBasePath(src)
      : withBasePath(thumbSrc ?? toEntityThumbSrc(src));
  const altText = decorative ? '' : `Chân dung ${name}`;
  const loadingAttr = priority ? 'eager' : 'lazy';

  if (size === 'sm') {
    return (
      <span
        className={`inline-flex h-7 w-7 shrink-0 overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] ${className}`}
      >
        <img
          src={resolvedSrc}
          alt={altText}
          width={28}
          height={28}
          loading={loadingAttr}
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
          alt={altText}
          width={52}
          height={52}
          loading={loadingAttr}
          decoding="async"
          className="entity-avatar-img h-full w-full rounded-[4px] object-cover object-top"
        />
      </span>
    );
  }

  return (
    <div
      className={`h-20 w-20 shrink-0 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1 shadow-[var(--shadow-panel)] sm:h-24 sm:w-24 md:h-36 md:w-36 ${className}`}
    >
      <div className="h-full w-full overflow-hidden rounded-[4px] border border-[var(--border-subtle)]">
        <img
          src={resolvedSrc}
          alt={altText}
          width={144}
          height={144}
          loading={loadingAttr}
          decoding="async"
          className="entity-avatar-img h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

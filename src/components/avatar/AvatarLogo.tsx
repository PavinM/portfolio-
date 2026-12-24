import { useState } from 'react';

interface AvatarLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function AvatarLogo({ size = 'sm', className = '' }: AvatarLogoProps) {
  const [failed, setFailed] = useState(false);

  const dims =
    size === 'sm'
      ? 'h-8 w-8'
      : size === 'md'
        ? 'h-9 w-9'
        : 'h-12 w-12';

  if (failed) {
    return (
      <span
        className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[11px] font-bold tracking-tight text-white ring-2 ring-[#BFDBFE] ${className}`}
        aria-hidden="true"
      >
        PM
      </span>
    );
  }

  return (
    <span
      className={`relative inline-flex ${dims} shrink-0 overflow-hidden rounded-full bg-[#EFF6FF] ring-2 ring-[#BFDBFE]/80 shadow-[0_2px_8px_-2px_rgba(37,99,235,0.28)] ${className}`}
    >
      <img
        src="/avatar-logo.png?v=3"
        alt="Pavin M avatar logo"
        className="h-full w-full object-cover object-center scale-[1.12]"
        loading="eager"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

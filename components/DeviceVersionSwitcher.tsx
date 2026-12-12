'use client';

import Link from 'next/link';
import { LayoutGrid, Monitor, Tablet, Smartphone } from 'lucide-react';
import { type DeviceEdition, type PageSlug, buildEditionHref } from '@/lib/site-data';

interface DeviceVersionSwitcherProps {
  currentEdition: DeviceEdition | 'auto';
  pageSlug: PageSlug;
  variant?: 'dock' | 'footer';
}

const EDITION_ITEMS: Array<{
  id: DeviceEdition | 'auto';
  label: string;
  basePath: string;
}> = [
  { id: 'auto', label: 'Auto', basePath: '' },
  { id: 'desktop', label: 'Desktop', basePath: '/desktop' },
  { id: 'tablet', label: 'Tablet', basePath: '/tablet' },
  { id: 'mobile', label: 'Mobile', basePath: '/mobile' },
];

function renderIcon(id: DeviceEdition | 'auto') {
  switch (id) {
    case 'desktop':
      return <Monitor className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'tablet':
      return <Tablet className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    case 'mobile':
      return <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    default:
      return <LayoutGrid className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
  }
}

export function DeviceVersionSwitcher({
  currentEdition,
  pageSlug,
  variant = 'footer',
}: DeviceVersionSwitcherProps) {
  const pagePath = pageSlug === 'home' ? '/' : `/${pageSlug}`;

  if (variant === 'dock') {
    return (
      <nav
        aria-label="Device layout version switcher"
        className="hidden md:flex fixed bottom-4 right-4 z-40 items-center gap-1 p-1 rounded-[10px] bg-surface-container-lowest/95 backdrop-blur-sm border border-outline-variant shadow-sm"
      >
        {EDITION_ITEMS.map((item) => {
          const isActive = currentEdition === item.id;
          const href = buildEditionHref(item.basePath, pagePath);
          return (
            <Link
              key={item.id}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[7px] text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
              }`}
            >
              {renderIcon(item.id)}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Switch device version"
      className="flex flex-wrap items-center gap-1.5"
    >
      <span className="text-[12px] leading-[16px] font-medium text-secondary mr-1 whitespace-nowrap shrink-0">
        Layout Version:
      </span>
      <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-[8px] bg-surface-container border border-outline-variant">
        {EDITION_ITEMS.map((item) => {
          const isActive = currentEdition === item.id;
          const href = buildEditionHref(item.basePath, pagePath);
          return (
            <Link
              key={item.id}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[6px] text-[12px] leading-[16px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isActive
                  ? 'bg-primary text-on-primary'
                  : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
              }`}
            >
              {renderIcon(item.id)}
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

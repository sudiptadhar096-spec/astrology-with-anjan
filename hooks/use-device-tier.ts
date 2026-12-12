'use client';

import { useSyncExternalStore } from 'react';
import type { DeviceEdition } from '@/lib/site-data';

function subscribe(callback: () => void) {
  const mobileMql = window.matchMedia('(max-width: 767px)');
  const tabletMql = window.matchMedia('(min-width: 768px) and (max-width: 1023px)');
  mobileMql.addEventListener('change', callback);
  tabletMql.addEventListener('change', callback);
  return () => {
    mobileMql.removeEventListener('change', callback);
    tabletMql.removeEventListener('change', callback);
  };
}

function getSnapshot(): DeviceEdition {
  if (window.innerWidth < 768) return 'mobile';
  if (window.innerWidth < 1024) return 'tablet';
  return 'desktop';
}

function getServerSnapshot(): DeviceEdition {
  return 'desktop';
}

export function useDeviceTier(): DeviceEdition {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

import type { ReactNode } from 'react';
import { type DeviceEdition, type PageSlug } from '@/lib/site-data';
import { DeviceVersionSwitcher } from '@/components/DeviceVersionSwitcher';

interface ForcedEditionFrameProps {
  edition: DeviceEdition;
  pageSlug: PageSlug;
  children: ReactNode;
}

export function ForcedEditionFrame({
  edition,
  pageSlug,
  children,
}: ForcedEditionFrameProps) {
  if (edition === 'mobile') {
    return (
      <div className="min-h-screen bg-surface-container flex flex-col items-center">
        <div className="w-full max-w-[430px] min-h-screen bg-surface md:border-x md:border-outline-variant flex flex-col">
          {children}
        </div>
        <DeviceVersionSwitcher
          currentEdition="mobile"
          pageSlug={pageSlug}
          variant="dock"
        />
      </div>
    );
  }

  if (edition === 'tablet') {
    return (
      <div className="min-h-screen bg-surface-container flex flex-col items-center">
        <div className="w-full max-w-[834px] min-h-screen bg-surface lg:border-x lg:border-outline-variant flex flex-col">
          {children}
        </div>
        <DeviceVersionSwitcher
          currentEdition="tablet"
          pageSlug={pageSlug}
          variant="dock"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {children}
      <DeviceVersionSwitcher
        currentEdition="desktop"
        pageSlug={pageSlug}
        variant="dock"
      />
    </div>
  );
}

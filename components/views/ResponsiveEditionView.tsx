'use client';

import { useDeviceTier } from '@/hooks/use-device-tier';
import { type PageSlug, REMEDY_PAGES } from '@/lib/site-data';
import { DeviceVersionSwitcher } from '@/components/DeviceVersionSwitcher';
import {
  DesktopHomeView,
  DesktopContactView,
  DesktopRemedyView,
} from '@/components/views/DesktopViews';
import {
  TabletHomeView,
  TabletContactView,
  TabletRemedyView,
} from '@/components/views/TabletViews';
import {
  MobileHomeView,
  MobileContactView,
  MobileRemedyView,
} from '@/components/views/MobileViews';

interface ResponsiveEditionViewProps {
  pageSlug: PageSlug;
}

export function ResponsiveEditionView({ pageSlug }: ResponsiveEditionViewProps) {
  const edition = useDeviceTier();

  const renderView = () => {
    if (pageSlug === 'home') {
      if (edition === 'mobile') return <MobileHomeView switcherEdition="auto" />;
      if (edition === 'tablet') return <TabletHomeView switcherEdition="auto" />;
      return <DesktopHomeView switcherEdition="auto" />;
    }

    if (pageSlug === 'contact') {
      if (edition === 'mobile') return <MobileContactView switcherEdition="auto" />;
      if (edition === 'tablet') return <TabletContactView switcherEdition="auto" />;
      return <DesktopContactView switcherEdition="auto" />;
    }

    const content = REMEDY_PAGES[pageSlug];
    if (edition === 'mobile') {
      return <MobileRemedyView content={content} switcherEdition="auto" />;
    }
    if (edition === 'tablet') {
      return <TabletRemedyView content={content} switcherEdition="auto" />;
    }
    return <DesktopRemedyView content={content} switcherEdition="auto" />;
  };

  return (
    <>
      {renderView()}
      <DeviceVersionSwitcher currentEdition="auto" pageSlug={pageSlug} variant="dock" />
    </>
  );
}

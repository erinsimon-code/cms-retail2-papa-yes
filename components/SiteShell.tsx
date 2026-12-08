import type { ReactNode } from 'react';
import AnnouncementBar from '@/components/AnnouncementBar';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';

// Announcement bar + header + page + footer. Used by every page except /verify.
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--py-paper)', color: 'var(--py-ink)' }}>
      <AnnouncementBar />
      <SiteNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

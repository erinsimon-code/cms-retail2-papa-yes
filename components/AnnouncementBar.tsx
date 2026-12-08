import { siteConfig } from '@/lib/siteConfig';

export default function AnnouncementBar() {
  return (
    <div className="dark-surface px-4 py-2 text-center" style={{ background: 'var(--py-dark)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
      <p className="text-[11px] sm:text-xs font-bold tracking-wide" style={{ color: 'var(--py-accent)' }}>
        {siteConfig.announcement}
      </p>
    </div>
  );
}

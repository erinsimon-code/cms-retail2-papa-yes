// Papa Yes Shop design tokens. Values live in app/globals.css (:root); these reference them.
export const DARK = 'var(--py-dark)';
export const DARK_2 = 'var(--py-dark-2)';
export const INK = 'var(--py-ink)';
export const ACCENT = 'var(--py-accent)';
export const ACCENT_HOVER = 'var(--py-accent-hover)';
export const RED = 'var(--py-red)';
export const MUTED = 'var(--py-muted)';
export const BORDER = 'var(--py-border)';
export const PAPER = 'var(--py-paper)';
export const WHITE = 'var(--py-white)';

export const inputStyle = {
  background: WHITE,
  border: `1px solid ${BORDER}`,
  color: INK,
  width: '100%',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '14px',
} as const;

export const labelStyle = {
  color: MUTED,
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};

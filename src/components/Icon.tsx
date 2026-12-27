// آیکون‌های خطی سایت
const PATHS = {
  home: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  doc: '<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 13h7 M9 17h7"/>',
  box: '<path d="M12 3l9 5v8l-9 5-9-5V8z M3 8l9 5 9-5 M12 13v8"/>',
  text: '<path d="M4 6h16M4 12h16M4 18h10"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6 M16 4a4 4 0 0 1 0 8 M18 15c3 .5 4 3 4 6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  up: '<path d="M12 16V4M7 9l5-5 5 5 M4 20h16"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  story: '<circle cx="12" cy="12" r="9" stroke-dasharray="11 3"/><path d="M12 8v8M8 12h8"/>',
  out: '<path d="M15 4h4v16h-4 M11 8l-4 4 4 4 M7 12h9"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  send: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z M9 13l8-6"/>',
  whatsapp: '<path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8.4 19z"/><path d="M9 8.5c-.5 1 0 2.6 1.8 4.4s3.4 2.3 4.4 1.8l.6-1.1-2-1-.9.9c-.9-.3-2.1-1.5-2.4-2.4l.9-.9-1-2z"/>',
  bale: '<path d="M20 11.5a8 8 0 0 1-12 7L4 20l1.3-3.7A8 8 0 1 1 20 11.5z M9 11.5l2 2 4-4"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  price: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  truck: '<path d="M14 16V6H3v10h2M14 9h4l3 4v3h-2M9 16h6"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/>',
  medal: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  grip: '<circle cx="9" cy="6" r="1.3"/><circle cx="15" cy="6" r="1.3"/><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="12" r="1.3"/><circle cx="9" cy="18" r="1.3"/><circle cx="15" cy="18" r="1.3"/>',
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, size = 20, stroke = 1.6, className }: { name: IconName; size?: number; stroke?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className} style={{ flex: 'none' }} dangerouslySetInnerHTML={{ __html: PATHS[name] }} />
  );
}

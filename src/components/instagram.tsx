export const instagramUrl = "https://www.instagram.com/kingsparkacademy/";

export function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="18" cy="6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

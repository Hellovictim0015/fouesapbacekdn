/** Small shared pieces of the public site (logo, Play arrow, JSON-LD). Server-safe: no client JS. */

/** FocusX logo (phone with an X). Used on the lime tiles too, so the colours are fixed to the logo sheet. */
export const Bolt = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
    <rect x="37" y="18" width="46" height="84" rx="13" fill="#0a1a12" stroke="#effff4" strokeWidth="6" />
    <path d="M49 47l22 22M71 47L49 69" stroke="#c8f560" strokeWidth="9" strokeLinecap="round" />
    <circle cx="60" cy="90" r="3.5" fill="#effff4" />
  </svg>
);

export const PlayArrow = ({ color = "#0a1a12", size = 26 }: { color?: string; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={color}><path d="M6 3.5v17l14-8.5z" /></svg>
);

/** Structured data for search engines. `<` is escaped so the JSON can never close the script tag. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

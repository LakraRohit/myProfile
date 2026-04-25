/**
 * StarfieldBackground
 *
 * Three absolutely-positioned div layers with CSS radial-gradient dot patterns,
 * each animated at different speeds (20s, 35s, 50s) for a parallax depth effect.
 * Intended to be placed as a fixed/absolute background behind page content.
 */
export function StarfieldBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Layer 1 — slow (20s) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(1px 1px at 10% 20%, rgba(255,255,255,0.8) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 30% 60%, rgba(0,245,255,0.6) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 50% 10%, rgba(255,255,255,0.7) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 70% 80%, rgba(255,255,255,0.5) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 90% 40%, rgba(0,245,255,0.4) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 20% 90%, rgba(255,255,255,0.6) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 60% 50%, rgba(255,0,255,0.3) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 80% 15%, rgba(255,255,255,0.8) 0%, transparent 100%)',
          ].join(', '),
          backgroundSize: '200px 200px',
          animation: 'starfield-scroll 20s linear infinite',
          opacity: 0.6,
        }}
      />

      {/* Layer 2 — medium (35s) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(1px 1px at 15% 35%, rgba(255,255,255,0.7) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 40% 75%, rgba(0,245,255,0.5) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 65% 25%, rgba(255,255,255,0.6) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 85% 55%, rgba(255,0,255,0.4) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 25% 65%, rgba(255,255,255,0.5) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 55% 45%, rgba(0,245,255,0.3) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 75% 85%, rgba(255,255,255,0.7) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 95% 15%, rgba(255,255,255,0.4) 0%, transparent 100%)',
          ].join(', '),
          backgroundSize: '150px 150px',
          animation: 'starfield-scroll 35s linear infinite reverse',
          opacity: 0.4,
        }}
      />

      {/* Layer 3 — fast (50s) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: [
            'radial-gradient(1px 1px at 5% 50%, rgba(255,255,255,0.6) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 35% 15%, rgba(0,245,255,0.4) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 60% 70%, rgba(255,255,255,0.5) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 80% 30%, rgba(255,0,255,0.3) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 45% 90%, rgba(255,255,255,0.7) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 70% 5%, rgba(0,245,255,0.5) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 90% 70%, rgba(255,255,255,0.4) 0%, transparent 100%)',
            'radial-gradient(1px 1px at 20% 40%, rgba(255,255,255,0.6) 0%, transparent 100%)',
          ].join(', '),
          backgroundSize: '100px 100px',
          animation: 'starfield-scroll 50s linear infinite',
          opacity: 0.3,
        }}
      />
    </div>
  );
}

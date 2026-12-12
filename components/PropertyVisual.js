/**
 * Decorative cover art for a property.
 *
 * The demo ships without photos, so each listing gets a generated gradient
 * scene (sky, sun, rooftops) tinted by the property's `hue` value. It is
 * pure CSS/SVG — no image requests, so it is fast and never breaks.
 * The wrapper carries role="img" with a label for screen readers.
 */
export default function PropertyVisual({ property, large = false }) {
  const { hue, title, area, city } = property;
  return (
    <div
      className={`property-visual${large ? " property-visual--large" : ""}`}
      role="img"
      aria-label={`Illustration for ${title}, ${area}, ${city}`}
      style={{
        background: `linear-gradient(160deg, hsl(${hue} 65% 72%) 0%, hsl(${hue} 60% 52%) 55%, hsl(${hue} 55% 38%) 100%)`,
      }}
    >
      <svg viewBox="0 0 400 225" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <circle cx="322" cy="52" r="26" fill="hsl(45 95% 72%)" opacity="0.95" />
        <g fill={`hsl(${hue} 45% 30%)`}>
          <rect x="18" y="128" width="72" height="97" rx="3" />
          <rect x="104" y="98" width="88" height="127" rx="3" />
          <rect x="206" y="140" width="64" height="85" rx="3" />
          <rect x="284" y="112" width="92" height="113" rx="3" />
        </g>
        <g fill="hsl(45 95% 78%)">
          {[
            [34, 146], [58, 146], [34, 172], [58, 172],
            [122, 118], [148, 118], [122, 146], [148, 146], [122, 174], [148, 174],
            [222, 158], [222, 184],
            [302, 132], [330, 132], [302, 160], [330, 160], [302, 188],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="13" height="16" rx="2" />
          ))}
        </g>
        <rect x="0" y="216" width="400" height="9" fill={`hsl(${hue} 50% 24%)`} />
      </svg>
    </div>
  );
}

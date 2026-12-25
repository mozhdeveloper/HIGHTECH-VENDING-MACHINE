// The unbranded machine photos with a logo set onto the side panel in perspective.
// To change the logo everywhere it is drawn live, replace the files in public/brand.

export type Finish = "black" | "blue";

// x, y: centre of the logo on the side panel. width: panel width available. All in photo pixels.
const PHOTOS = {
  black: { src: "/brand/machine-black.webp", w: 820, h: 1130, x: 677, y: 490, width: 152, slope: 0.12, squeeze: 0.62 },
  blue: { src: "/brand/machine-blue.webp", w: 1040, h: 1600, x: 886, y: 660, width: 192, slope: 0.13, squeeze: 0.6 },
} as const;

export default function BrandedMachine({
  finish,
  logo = "/brand/logo-stacked-white.svg",
  label,
  className,
}: {
  finish: Finish;
  logo?: string;
  label: string;
  className?: string;
}) {
  const p = PHOTOS[finish];
  // The logo is laid out in a 100 × 100 box, then sheared and squeezed onto the panel.
  const sx = p.width / 100;
  const sy = sx / p.squeeze;
  const matrix = `matrix(${sx} ${sx * p.slope} 0 ${sy} ${p.x - 50 * sx} ${p.y - 50 * sy - 50 * sx * p.slope})`;
  return (
    <svg viewBox={`0 0 ${p.w} ${p.h}`} role="img" aria-label={label} className={className}>
      <image href={p.src} width={p.w} height={p.h} />
      <image href={logo} width="100" height="100" transform={matrix} preserveAspectRatio="xMidYMid meet" />
      {finish === "black" && (
        <image href="/brand/logo-stacked-white.svg" x="463" y="936" width="74" height="74" />
      )}
    </svg>
  );
}

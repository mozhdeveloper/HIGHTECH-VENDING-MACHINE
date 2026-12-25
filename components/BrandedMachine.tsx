import { LOGO_MATRIX, PANELS, PHOTO, SMALL_LOGO } from "@/lib/machineArt";

/** A machine in any color, with an optional wrap (from wrapMachine) and logo. */
export default function BrandedMachine({
  color,
  wrap,
  logo,
  label,
  className,
}: {
  color: string;
  wrap?: string | null;
  logo: string | null;
  label: string;
  className?: string;
}) {
  return (
    <svg viewBox={`0 0 ${PHOTO.w} ${PHOTO.h}`} role="img" aria-label={label} className={className}>
      <path d={PANELS} fill={color} className="transition-[fill] duration-300" />
      {wrap && <image href={wrap} width={PHOTO.w} height={PHOTO.h} />}
      <image href={PHOTO.src} width={PHOTO.w} height={PHOTO.h} />
      {logo && (
        <>
          <image href={logo} width="100" height="100" transform={`matrix(${LOGO_MATRIX.join(" ")})`} />
          <image href={logo} x={SMALL_LOGO.x} y={SMALL_LOGO.y} width={SMALL_LOGO.size} height={SMALL_LOGO.size} />
        </>
      )}
    </svg>
  );
}

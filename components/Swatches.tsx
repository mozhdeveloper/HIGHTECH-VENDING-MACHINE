import type { MachineColor } from "@/data/colors";

export default function Swatches({
  colors,
  value,
  onChange,
  children,
}: {
  colors: MachineColor[];
  value: string;
  onChange: (hex: string) => void;
  children?: React.ReactNode;
}) {
  return (
    <div role="group" aria-label="Machine color" className="flex flex-wrap gap-2.5">
      {colors.map((c) => (
        <button
          key={c.hex}
          type="button"
          title={c.name}
          aria-label={c.name}
          aria-pressed={value === c.hex}
          onClick={() => onChange(c.hex)}
          className="swatch"
          style={{ backgroundColor: c.hex }}
        />
      ))}
      {children}
    </div>
  );
}

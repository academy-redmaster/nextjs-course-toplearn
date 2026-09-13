import { cn } from "@/lib/utils";

function Monogram({ initials, color, className }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-full font-medium text-white",
        className,
      )}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
export default Monogram

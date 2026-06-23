import { AlertTriangle } from "lucide-react";

export function SafetyBanner({ warnings }: { warnings: string[] }) {
  if (!warnings.length) return null;
  return (
    <div className="rounded-lg border border-safety/40 bg-safety/15 p-4">
      <div className="flex items-center gap-2 font-display text-sm font-bold text-safety-foreground">
        <AlertTriangle className="h-5 w-5 text-safety" />
        CẢNH BÁO AN TOÀN
      </div>
      <ul className="mt-2 space-y-1.5 text-sm text-foreground/90">
        {warnings.map((w, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-safety" />
            <span>{w}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

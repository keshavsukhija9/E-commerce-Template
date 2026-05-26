export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      <div className="h-px flex-1 max-w-16" style={{ background: "#C49A3C" }} />
      <div className="w-1.5 h-1.5 rotate-45" style={{ background: "#C49A3C" }} />
      <div className="h-px flex-1 max-w-16" style={{ background: "#C49A3C" }} />
    </div>
  );
}

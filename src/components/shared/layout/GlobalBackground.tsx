export default function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-50 overflow-hidden bg-background"
    >
      <div className="absolute top-[10%] left-1/2 h-87.5 w-175 -translate-x-1/2 rounded-full bg-primary/10 opacity-50 blur-[120px]" />
    </div>
  );
}

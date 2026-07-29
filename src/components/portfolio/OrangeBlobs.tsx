export function OrangeBlobs({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute -left-32 top-10 h-[420px] w-[420px] animate-float-slow rounded-full bg-primary/30 blur-[120px]" />
      <div className="absolute right-[-8rem] top-40 h-[520px] w-[520px] animate-blob rounded-full bg-accent/20 blur-[140px]" />
      <div className="absolute bottom-[-6rem] left-1/3 h-[380px] w-[380px] animate-float-slow rounded-full bg-primary/15 blur-[110px]" />
    </div>
  );
}

export function GridBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.05]"
      aria-hidden
      style={{
        backgroundImage:
          "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
        backgroundSize: "72px 72px",
        maskImage: "radial-gradient(ellipse at 50% 30%, black 40%, transparent 75%)",
      }}
    />
  );
}

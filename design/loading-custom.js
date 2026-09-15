const Loading = () => {
  return (
    <main className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background">
      {/* background lines */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        <div className="absolute left-0 top-1/3 h-px w-full -translate-x-full animate-[slide-in-from-left_2.5s_ease-in-out_infinite] bg-border" />
        <div className="absolute left-0 top-2/3 h-px w-full translate-x-full animate-[slide-in-from-right_3s_ease-in-out_infinite] bg-border" />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Main mark */}
        <div className="relative">
          {/* Rotating square */}
          <div className="absolute -inset-8 animate-[spin_8s_linear_infinite] border border-border/60" />

          {/* rotating square */}
          <div className="absolute -inset-5 animate-[spin_5s_linear_infinite_reverse] border border-primary/20" />

          {/* Logo */}
          <div className="relative flex size-28 items-center justify-center overflow-hidden">
            <span className="font-fraunces text-7xl font-medium -tracking-widest">
              RB
            </span>

            {/* Scanning light */}
            <div className="absolute inset-y-0 -left-full w-1/2 skew-x-[-20deg] animate-[translate-x_1.6s_ease-in-out_infinite] bg-linear-to-r from-transparent via-primary/20 to-transparent" />
          </div>
        </div>

        {/* Brand */}
        <div className="mt-16 overflow-hidden">
          <div className="animate-pulse font-fraunces text-2xl tracking-[-0.04em]">
            RedBlog
          </div>
        </div>

        {/* Loading dot */}
        <div className="mt-8 flex w-64 items-center gap-4">
          <div className="h-px flex-1 overflow-hidden bg-border">
            <div className="h-full w-1/2 animate-[translate-x_1.4s_ease-in-out_infinite] bg-foreground" />
          </div>

          <span className="w-8 text-right font-mono text-[10px] tabular-nums text-muted-foreground">
            <span className="animate-pulse">•••</span>
          </span>
        </div>

        {/* Status */}
        <div className="mt-4 flex items-center gap-2">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
          </span>

          <span className="text-[9px] font-medium uppercase tracking-[0.35em] text-muted-foreground">
            RedBlog - A modern reading journal
          </span>
        </div>
      </div>
    </main>
  );
};

export default Loading;

export default function SpinnerComponent() {
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-5">
      <div className="relative size-14">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-primary/10 border-t-primary border-r-primary/60" />
        <div className="absolute inset-2 animate-[spin_1.5s_linear_infinite_reverse] rounded-full border-2 border-primary/20 border-b-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-2 animate-pulse rounded-full bg-primary" />
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
        <span>Loading</span>
        <span className="flex gap-0.5">
          <span className="animate-bounce [animation-delay:0ms]">.</span>
          <span className="animate-bounce [animation-delay:150ms]">.</span>
          <span className="animate-bounce [animation-delay:300ms]">.</span>
        </span>
      </div>
    </div>
  );
}

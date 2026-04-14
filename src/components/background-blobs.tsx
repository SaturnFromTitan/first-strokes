export function BackgroundBlobs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div
        className="bg-primary animate-drift absolute -top-32 -left-32 h-[38rem] w-[38rem] rounded-full opacity-30 blur-2xl"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="bg-sunshine animate-drift absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full opacity-40 blur-2xl"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="bg-primary animate-drift absolute -bottom-40 left-1/4 h-[30rem] w-[30rem] rounded-full opacity-30 blur-2xl"
        style={{ animationDelay: "-12s" }}
      />
    </div>
  );
}

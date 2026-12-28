/** The homepage hero's glows and grid, faded to plain black below the first screen. */
export default function BlogBackdrop() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-screen overflow-hidden [mask-image:linear-gradient(black_55%,transparent)]"
    >
      <div className="absolute left-1/4 top-10 h-[20rem] w-[20rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[80px] sm:h-[34rem] sm:w-[34rem] sm:blur-[150px]" />
      <div className="absolute right-0 top-1/3 h-[16rem] w-[16rem] rounded-full bg-[rgba(108,92,231,0.15)] blur-[70px] sm:h-[28rem] sm:w-[28rem] sm:blur-[140px]" />
      <div className="absolute -inset-10 hidden bg-[linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] bg-[size:64px_64px] opacity-[0.025] sm:block" />
    </div>
  );
}

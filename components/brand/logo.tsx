export function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    // The supplied brand file, with the black field removed so it can sit on the header.
    <img src="/brand/mark.png" alt="" width={64} height={64} className={`object-contain ${className}`} />
  );
}

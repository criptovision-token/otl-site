export function LogoFilm() {
  return (
    <figure className="w-full">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#071018] shadow-[0_24px_70px_rgba(7,16,24,0.28)]">
        <video
          className="aspect-square w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/brand/mark.png"
          aria-label="A light crosses three glass blocks, then settles into the OrionTrustLabs mark"
        >
          <source src="/brand/form.mp4?v=3" type="video/mp4" />
        </video>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-muted">
        One signal crosses the chain. The record of it settles into the mark.
      </figcaption>
    </figure>
  );
}

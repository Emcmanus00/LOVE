import { ReactNode } from "react";
import Image from "next/image";

/* Small red verified seal — minimal checkmark, no screaming text. */
export function VerifiedSeal({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-verified-red text-white shadow-[0_1px_3px_rgba(0,0,0,0.3)] ${className}`}
      aria-label="Verified"
    >
      <svg viewBox="0 0 24 24" className="w-[60%] h-[60%]" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 12.5l4.5 4.5L19 7" />
      </svg>
    </span>
  );
}

/* Rotated inked stamp (mono, uppercase). */
export function Stamp({
  children,
  className = "",
  rotate = -3,
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <span
      className={`stamp inline-block border-2 border-ink/85 text-ink/85 px-2 py-1 text-[10px] sm:text-xs rounded-sm ${className}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {children}
    </span>
  );
}

/* Handwritten marker caption. */
export function MarkerCaption({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span className={`hand block text-ink text-lg sm:text-xl leading-none truncate ${className}`}>
      {children}
    </span>
  );
}

/* Mono photo-booth metadata. */
export function BoothMeta({ children }: { children: ReactNode }) {
  return <span className="mono text-[10px] tracking-[0.18em] uppercase text-slate">{children}</span>;
}

/* A piece of tape holding a polaroid to the page. */
export function Tape({ className = "", rotate = -4 }: { className?: string; rotate?: number }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute z-20 h-6 w-20 bg-[#e8e0cc]/70 backdrop-blur-[1px] shadow-[0_1px_2px_rgba(0,0,0,0.12)] ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        maskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)",
        WebkitMaskImage: "linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)",
      }}
    />
  );
}

/* The photographic window: real image + emulsion shadow + film grain. */
function Photo({
  src,
  alt,
  fake = false,
  sizes = "(max-width: 768px) 60vw, 260px",
  priority = false,
  focal = "50% 30%",
}: {
  src: string;
  alt: string;
  fake?: boolean;
  sizes?: string;
  priority?: boolean;
  focal?: string;
}) {
  return (
    <div className="photo relative w-full h-full overflow-hidden bg-ink/10">
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={{ objectPosition: focal }}
        className={`object-cover ${fake ? "photo-fake" : "photo-real"}`}
      />
      <span aria-hidden="true" className="photo-grain" />
      <span aria-hidden="true" className="photo-emulsion" />
    </div>
  );
}

/* A single polaroid frame with a real photo. */
export function Polaroid({
  src,
  alt,
  caption,
  rotate = -2,
  className = "",
  fake = false,
  tape = false,
  seal = false,
  note,
  sizes,
  priority = false,
  focal,
}: {
  src: string;
  alt: string;
  caption?: ReactNode;
  rotate?: number;
  className?: string;
  fake?: boolean;
  tape?: boolean;
  seal?: boolean;
  note?: string;
  sizes?: string;
  priority?: boolean;
  focal?: string;
}) {
  return (
    <div className={`relative ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      {tape && <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={rotate * -2} />}
      <figure className="polaroid p-2.5 pb-11 relative">
        <div className="aspect-square w-full">
          <Photo src={src} alt={alt} fake={fake} sizes={sizes} priority={priority} focal={focal} />
        </div>
        {seal && (
          <VerifiedSeal className="absolute w-7 h-7 -bottom-2 -right-2 z-10 border-2 border-polaroid" />
        )}
        {note && (
          <span className="absolute top-4 right-4 z-10 stamp text-[9px] px-1.5 py-0.5 border-2 border-verified-red text-verified-red bg-polaroid/80 -rotate-6">
            {note}
          </span>
        )}
        {caption && (
          <figcaption className="absolute bottom-2.5 left-0 right-0 text-center px-3">{caption}</figcaption>
        )}
      </figure>
    </div>
  );
}

/* Vertical photo-booth strip of real photos. */
export function PhotoStrip({
  photos,
  className = "",
  rotate = 0,
  priority = false,
  frameAspect = "1 / 1",
}: {
  photos: { src: string; alt: string; focal?: string }[];
  className?: string;
  rotate?: number;
  priority?: boolean;
  frameAspect?: string;
}) {
  return (
    <div className={`relative ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      <Tape className="-top-3 left-1/2 -translate-x-1/2" rotate={-6} />
      <div className="polaroid p-2.5 pb-3">
        <div className="flex flex-col gap-1.5">
          {photos.map((p, i) => (
            <div key={i} className="relative w-full" style={{ aspectRatio: frameAspect }}>
              <Photo
                src={p.src}
                alt={p.alt}
                focal={p.focal}
                sizes="(max-width: 768px) 55vw, 260px"
                priority={priority && i === 0}
              />
              <span className="absolute bottom-1.5 left-2 z-10 mono text-[8px] tracking-[0.2em] uppercase text-white/85 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between gap-1 px-0.5 whitespace-nowrap">
          <span className="mono text-[8px] tracking-[0.15em] uppercase text-slate">#0001</span>
          <span className="inline-flex items-center gap-1">
            <VerifiedSeal className="w-2.5 h-2.5" />
            <span className="mono text-[8px] tracking-[0.15em] uppercase text-slate">Verified</span>
          </span>
        </div>
      </div>
    </div>
  );
}

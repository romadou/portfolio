interface ProfilePhotoProps {
  src: string
  alt: string
}

export default function ProfilePhoto({ src, alt }: ProfilePhotoProps) {
  return (
    <div className="relative z-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 -z-10 rounded-full bg-rose/10 blur-2xl"
      />
      <div className="surface-card glow-effect group relative size-64 overflow-hidden rounded-2xl p-2 transition-all duration-500 hover:border-rose/40 md:size-80">
        <img
          className="h-full w-full rounded-xl object-cover grayscale transition-all duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
          src={src}
          alt={alt}
          width={320}
          height={320}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}

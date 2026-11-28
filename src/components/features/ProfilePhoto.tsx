interface ProfilePhotoProps {
  src: string
  alt: string
}

export default function ProfilePhoto({ src, alt }: ProfilePhotoProps) {
  return (
    <div className="hairline glow-effect group relative z-10 size-64 overflow-hidden rounded-xl bg-surface-variant/20 p-2 md:size-80">
      <img
        className="h-full w-full rounded-xl object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
        src={src}
        alt={alt}
        width={320}
        height={320}
        loading="lazy"
        decoding="async"
      />
    </div>
  )
}

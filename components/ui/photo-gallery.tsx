import Image from "next/image";

export function PhotoGallery({
  images,
  alt,
  className,
}: {
  images: string[];
  alt: string;
  className?: string;
}) {
  if (!images.length) return null;

  const [cover, ...rest] = images;

  return (
    <div className={className}>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
        <Image
          src={cover}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 66vw"
          priority
        />
      </div>
      {rest.length > 0 && (
        <div className="mt-2 grid grid-cols-3 gap-2">
          {rest.map((src, i) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <Image
                src={src}
                alt={`${alt} — photo ${i + 2}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 33vw, 22vw"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import Image from "next/image";

export function StayGallery({ images }: { images: { src: string; alt: string }[] }) {
  if (images.length === 0) return null;
  const [cover, ...rest] = images;
  return (
    <div className="mt-6">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
        <Image src={cover.src} alt={cover.alt} fill className="object-cover" sizes="(min-width: 1024px) 60vw, 100vw" />
      </div>
      <p className="mt-3 text-xs text-charcoal/55">{cover.alt}</p>
      {rest.length > 0 ? (
        <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
          {rest.map((image) => (
            <li key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src={image.src} alt={image.alt} fill className="object-cover" sizes="(min-width: 768px) 20vw, 50vw" />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

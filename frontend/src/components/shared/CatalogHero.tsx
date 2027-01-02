import { Bricolage_Grotesque } from "next/font/google";
import Image from "next/image";

const display = Bricolage_Grotesque({ subsets: ["latin"], display: "swap" });

export function catalogFontClass() {
  return display.className;
}

export function CatalogHero({
  title,
  text,
  image,
  alt,
}: {
  title: string;
  text: string;
  image: string;
  alt: string;
}) {
  return (
    <header className="relative flex h-[46svh] min-h-80 items-end justify-center overflow-hidden">
      <Image src={image} alt={alt} fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/10" />
      <div className="relative px-5 pb-8 text-center text-white">
        <h1 className="text-4xl font-extrabold leading-none tracking-tight md:text-6xl">{title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm md:text-base">{text}</p>
      </div>
    </header>
  );
}

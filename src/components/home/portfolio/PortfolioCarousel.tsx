"use client";

import React, { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  images?: string[];
};

const defaultImages = [
  "/LeadConverter2.png",
  "/Melody-Masters-Portfolio.png",
  "/Remec-Portfolio.png",
  "/Therafarma-Portfolio.png",
  "/BeEconomy-Portfolio.png",
];

const routeForImage = (src: string) => {
  const s = src.toLowerCase();
  if (s.includes("therafarma")) return "/portfolios/therafarma";
  if (s.includes("remec") || s.includes("remec-portfolio")) return "/portfolios/remec";
  if (s.includes("melody") || s.includes("melody-masters")) return "/portfolios/melody-masters";
  if (s.includes("leadconverter")) return "/portfolios/leadconverter";
  if (s.includes("beeconomy") || s.includes("beenance")) return "/portfolios/beeconomy";
  return "/portfolios";
};

const PortfolioCarousel: React.FC<Props> = ({ images = defaultImages }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [isPlaying, setIsPlaying] = useState(true);
  const autoplayDelay = 3000; // ms

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  // Autoplay effect
  useEffect(() => {
    if (!emblaApi || !isPlaying) return;
    const id = setInterval(() => {
      if (emblaApi) emblaApi.scrollNext();
    }, autoplayDelay);
    return () => clearInterval(id);
  }, [emblaApi, isPlaying]);

  return (
    <div className="relative" onMouseEnter={() => setIsPlaying(false)} onMouseLeave={() => setIsPlaying(true)}>
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {images.map((src, idx) => (
            <div key={idx} className="min-w-full px-2">
              <Link href={routeForImage(src)} className="block">
                <div className="rounded-md lg:rounded-xl bg-foreground/10 shadow-2xl ring-1 ring-border overflow-hidden">
                  <Image
                    src={src}
                    alt={`portfolio-${idx}`}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 left-2 transform -translate-y-1/2">
        <button
          onClick={scrollPrev}
          aria-label="Previous"
          className="p-2 rounded-full bg-neutral-900/60 hover:bg-neutral-900/80 z-50 pointer-events-auto"
        >
          ‹
        </button>
      </div>
      <div className="absolute top-1/2 right-2 transform -translate-y-1/2">
        <button
          onClick={scrollNext}
          aria-label="Next"
          className="p-2 rounded-full bg-neutral-900/60 hover:bg-neutral-900/80 z-50 pointer-events-auto"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default PortfolioCarousel;

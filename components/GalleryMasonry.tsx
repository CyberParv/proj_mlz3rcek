'use client';

import { useState } from 'react';
import Image from 'next/image';

interface GalleryImage {
  url: string;
  alt: string;
  caption?: string;
}

interface GalleryMasonryProps {
  headline: string;
  subheadline?: string;
  images: GalleryImage[];
}

export default function GalleryMasonry({
  headline = 'Portfolio highlights',
  subheadline = 'A selection of recent weddings, portraits, and brand work.',
  images = [
    { url: '/images/gallery.jpg', alt: 'Wedding embrace', caption: 'Golden hour vows' },
    { url: '/images/gallery.jpg', alt: 'Editorial portrait', caption: 'Studio portrait series' },
    { url: '/images/gallery.jpg', alt: 'Brand detail', caption: 'Boutique product story' },
    { url: '/images/gallery.jpg', alt: 'Couple walking', caption: 'Coastal session' },
    { url: '/images/gallery.jpg', alt: 'Architectural lines', caption: 'Modern venue' },
    { url: '/images/gallery.jpg', alt: 'Quiet moment', caption: 'Soft light portrait' },
  ],
}: Partial<GalleryMasonryProps>) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map(function(img, i) {
            return (
              <div
                key={i}
                className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl"
                onClick={function() { setSelectedImage(img); }}
              >
                <Image src={img.url} alt={img.alt} fill className="object-cover transition-transform duration-300 group-hover:scale-105" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <div className="absolute inset-0 bg-black/0 transition-all group-hover:bg-black/30" />
                {img.caption && (
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full p-4 transition-transform group-hover:translate-y-0">
                    <p className="text-sm text-white">{img.caption}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={function() { setSelectedImage(null); }}
          >
            <Image src={selectedImage.url} alt={selectedImage.alt} width={1600} height={900} className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain" />
          </div>
        )}
      </div>
    </section>
  );
}

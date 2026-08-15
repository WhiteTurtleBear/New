'use client';

import Image from 'next/image';

interface Photo {
  id: number;
  title: string;
  src: string;
  thumb: string;
}

interface GalleryProps {
  photos: Photo[];
  onPhotoClick: (id: number) => void;
}

export default function Gallery({ photos, onPhotoClick }: GalleryProps) {
  return (
    <div className="px-4 pb-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => onPhotoClick(photo.id)}
              className="group relative h-64 sm:h-72 rounded-lg overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <Image
                src={photo.thumb}
                alt={photo.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                  <p className="text-lg font-semibold">{photo.title}</p>
                  <p className="text-sm mt-2">Click to view</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

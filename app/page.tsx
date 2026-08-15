'use client';

import { useState } from 'react';
import Gallery from '@/components/Gallery';
import Lightbox from '@/components/Lightbox';

interface Photo {
  id: number;
  title: string;
  src: string;
  thumb: string;
}

// Sample photo data - replace with your actual photos
const PHOTOS: Photo[] = [
  {
    id: 1,
    title: 'Beautiful Moment',
    src: '/photos/photo1.jpg',
    thumb: '/photos/photo1-thumb.jpg',
  },
  {
    id: 2,
    title: 'Lovely Day',
    src: '/photos/photo2.jpg',
    thumb: '/photos/photo2-thumb.jpg',
  },
  {
    id: 3,
    title: 'Happy Times',
    src: '/photos/photo3.jpg',
    thumb: '/photos/photo3-thumb.jpg',
  },
  {
    id: 4,
    title: 'Special Moment',
    src: '/photos/photo4.jpg',
    thumb: '/photos/photo4-thumb.jpg',
  },
  {
    id: 5,
    title: 'Joy',
    src: '/photos/photo5.jpg',
    thumb: '/photos/photo5-thumb.jpg',
  },
  {
    id: 6,
    title: 'Memories',
    src: '/photos/photo6.jpg',
    thumb: '/photos/photo6-thumb.jpg',
  },
];

export default function Home() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedPhoto = PHOTOS.find((p) => p.id === selectedId);

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Header */}
      <div className="pt-16 pb-12 text-center px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Family Memories
        </h1>
        <p className="text-xl text-gray-300">
          Cherished moments with our little one
        </p>
      </div>

      {/* Gallery */}
      <Gallery photos={PHOTOS} onPhotoClick={setSelectedId} />

      {/* Lightbox */}
      {selectedPhoto && (
        <Lightbox
          photo={selectedPhoto}
          onClose={() => setSelectedId(null)}
          onPrev={() => {
            const prevId = selectedId - 1;
            if (prevId > 0) {
              setSelectedId(prevId);
            }
          }}
          onNext={() => {
            const nextId = selectedId + 1;
            if (nextId <= PHOTOS.length) {
              setSelectedId(nextId);
            }
          }}
        />
      )}
    </main>
  );
}

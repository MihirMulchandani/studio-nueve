import React from 'react';

// Placeholder data for gallery images using Picsum and Unsplash source URL structure
const GALLERY_IMAGES = [
  { id: 1, src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=800&auto=format&fit=crop", cat: "Hair" },
  { id: 2, src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?q=80&w=800&auto=format&fit=crop", cat: "Interior" },
  { id: 3, src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop", cat: "Styling" },
  { id: 4, src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=800&auto=format&fit=crop", cat: "Hair" },
  { id: 5, src: "https://images.unsplash.com/photo-1596178060810-726437eb92b8?q=80&w=800&auto=format&fit=crop", cat: "Skin" },
  { id: 6, src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop", cat: "Hair" },
  { id: 7, src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?q=80&w=800&auto=format&fit=crop", cat: "Process" },
  { id: 8, src: "https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?q=80&w=800&auto=format&fit=crop", cat: "Men" },
  { id: 9, src: "https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?q=80&w=800&auto=format&fit=crop", cat: "Interior" },
];

const Gallery: React.FC = () => {
  return (
    <div className="bg-nueve-bg dark:bg-nueve-dark-bg min-h-screen transition-colors">
       <div className="pt-12 pb-16 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-6xl text-nueve-text dark:text-nueve-dark-text mb-4">Lookbook</h1>
        <p className="text-nueve-secondary dark:text-nueve-dark-secondary">
          A glimpse into our world.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
          {GALLERY_IMAGES.map((img) => (
            <div key={img.id} className="relative group aspect-square overflow-hidden bg-gray-200 dark:bg-gray-800">
              <img 
                src={img.src} 
                alt={`Studio Nueve ${img.cat}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
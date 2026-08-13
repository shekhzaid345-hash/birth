import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, X, Maximize2, Upload, CheckCircle2, Image as ImageIcon } from 'lucide-react';

interface PhotoItem {
  id: number;
  title: string;
  defaultPath: string;
  caption: string;
}

const INITIAL_PHOTOS: PhotoItem[] = [
  { id: 1, title: 'Memory 1', defaultPath: '/photo1.jpg', caption: 'Sumaiya ❤️' },
  { id: 2, title: 'Memory 2', defaultPath: '/photo2.jpg', caption: 'Beautiful Moments ✨' },
  { id: 3, title: 'Memory 3', defaultPath: '/photo3.jpg', caption: 'Always Smiling 😊' },
  { id: 4, title: 'Memory 4', defaultPath: '/photo4.jpg', caption: 'Precious Memories 💖' },
];

export const PhotoGallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [photoErrors, setPhotoErrors] = useState<Record<number, boolean>>({});
  const [customPhotos, setCustomPhotos] = useState<Record<number, string>>({});

  // Load custom photos from localStorage if uploaded on device
  useEffect(() => {
    try {
      const saved1 = localStorage.getItem('sumaiya_photo_1');
      const saved2 = localStorage.getItem('sumaiya_photo_2');
      const saved3 = localStorage.getItem('sumaiya_photo_3');
      const saved4 = localStorage.getItem('sumaiya_photo_4');
      
      const loaded: Record<number, string> = {};
      if (saved1) loaded[1] = saved1;
      if (saved2) loaded[2] = saved2;
      if (saved3) loaded[3] = saved3;
      if (saved4) loaded[4] = saved4;

      if (Object.keys(loaded).length > 0) {
        setCustomPhotos(loaded);
      }
    } catch {
      // localStorage read error fallback
    }
  }, []);

  const handleFileUpload = (id: number, file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        setCustomPhotos((prev) => ({ ...prev, [id]: result }));
        setPhotoErrors((prev) => ({ ...prev, [id]: false }));
        try {
          localStorage.setItem(`sumaiya_photo_${id}`, result);
        } catch {
          // localStorage save fail ignore
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const getPhotoSrc = (item: PhotoItem) => {
    if (customPhotos[item.id]) {
      return customPhotos[item.id];
    }
    return item.defaultPath;
  };

  return (
    <section id="photo-gallery" className="py-16 sm:py-24 px-4 sm:px-8 max-w-6xl mx-auto relative z-10">
      {/* Title */}
      <div className="text-center mb-12 sm:mb-16 space-y-3">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold tracking-wider uppercase"
        >
          <Heart size={14} className="fill-rose-400 text-rose-400" />
          <span>Original Photos</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-playfair text-3xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-rose-100 to-amber-200"
        >
          Beautiful Memories ❤️
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-slate-400 text-sm sm:text-base max-w-md mx-auto"
        >
          Cherished moments that make this day so special
        </motion.p>
      </div>

      {/* Responsive 2x2 Grid on Desktop / 1-Column or 2-Column on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
        {INITIAL_PHOTOS.map((item, index) => {
          const src = getPhotoSrc(item);
          const hasError = photoErrors[item.id];

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl p-3 sm:p-4 glass-card border border-rose-500/20 shadow-xl hover:border-rose-400/40 hover:shadow-2xl hover:shadow-rose-900/30 transition-all duration-500"
            >
              {/* Decorative Floating Hearts on Container */}
              <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-300 text-sm shadow-md pointer-events-none group-hover:scale-110 transition-transform">
                ❤️
              </div>

              {/* Photo Container */}
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-slate-900/80 border border-slate-800/80 flex items-center justify-center group-hover:shadow-inner transition-all">
                {!hasError ? (
                  <img
                    src={src}
                    alt={`Sumaiya ${item.title}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={() => {
                      setPhotoErrors((prev) => ({ ...prev, [item.id]: true }));
                    }}
                  />
                ) : (
                  /* Placeholder UI if file is not found at /photoX.jpg */
                  <div className="p-6 text-center space-y-4 flex flex-col items-center justify-center h-full w-full bg-slate-950/60">
                    <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                      <ImageIcon size={32} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-rose-200 text-base mb-1">
                        Photo {item.id} - Original Photo
                      </h4>
                      <p className="text-xs text-slate-400 mb-4 px-2">
                        Place original <code className="text-amber-300 font-mono">photo{item.id}.jpg</code> in <code className="text-rose-300 font-mono">public/</code> folder or upload directly below:
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 text-white text-xs font-medium cursor-pointer shadow-md hover:brightness-110 active:scale-95 transition-all">
                      <Upload size={16} />
                      <span>Upload Photo {item.id}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleFileUpload(item.id, file);
                        }}
                      />
                    </label>
                  </div>
                )}

                {/* Overlaid Actions Bar on Hover */}
                {!hasError && (
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between text-white">
                      <span className="font-playfair font-medium text-sm text-rose-200">
                        {item.caption}
                      </span>
                      <button
                        onClick={() => setSelectedPhoto(src)}
                        className="p-2 rounded-xl bg-white/20 backdrop-blur-md hover:bg-rose-500 text-white transition-colors cursor-pointer"
                        title="View Fullsize"
                      >
                        <Maximize2 size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Caption & Controls below photo */}
              <div className="mt-3 px-2 flex items-center justify-between">
                <span className="font-playfair text-slate-200 text-sm font-semibold tracking-wide">
                  {item.caption}
                </span>

                <div className="flex items-center gap-2">
                  <label
                    title="Change or upload original photo file"
                    className="text-xs text-slate-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer transition-colors py-1 px-2 rounded-lg hover:bg-white/5"
                  >
                    <Upload size={12} />
                    <span className="hidden sm:inline">Change</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileUpload(item.id, file);
                      }}
                    />
                  </label>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden glass-card border border-rose-500/30 p-2 shadow-2xl"
            >
              <img
                src={selectedPhoto}
                alt="Sumaiya original full view"
                className="max-h-[85vh] w-auto object-contain rounded-2xl mx-auto"
              />
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-900/80 border border-white/20 text-white flex items-center justify-center hover:bg-rose-600 transition-colors cursor-pointer shadow-lg"
              >
                <X size={20} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

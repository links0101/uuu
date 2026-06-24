// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { ArrowLeft, X, ChevronLeft, ChevronRight, Heart, Camera } from 'lucide-react';

export default function Gallery(props) {
  const {
    $w
  } = props;
  const [selectedImage, setSelectedImage] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [{
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=1000&fit=crop&q=80',
    caption: '海滨日落'
  }, {
    src: 'https://images.unsplash.com/photo-1529636798458-92182e662785?w=800&h=600&fit=crop&q=80',
    caption: '沙滩漫步'
  }, {
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=800&fit=crop&q=80',
    caption: '婚礼准备'
  }, {
    src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&h=600&fit=crop&q=80',
    caption: '海滨仪式'
  }, {
    src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&h=1000&fit=crop&q=80',
    caption: '浪漫时刻'
  }, {
    src: 'https://images.unsplash.com/photo-1508219803418-5f1f89469b50?w=800&h=600&fit=crop&q=80',
    caption: '鼓浪屿风光'
  }, {
    src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&h=800&fit=crop&q=80',
    caption: '婚礼花艺'
  }, {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop&q=80',
    caption: '晚宴布置'
  }, {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop&q=80',
    caption: '海滨夜景'
  }];
  const navigateBack = () => {
    if ($w?.utils?.navigateBack) {
      $w.utils.navigateBack();
    }
  };
  const openLightbox = index => {
    setCurrentIndex(index);
    setSelectedImage(images[index]);
  };
  const nextImage = () => {
    const next = (currentIndex + 1) % images.length;
    setCurrentIndex(next);
    setSelectedImage(images[next]);
  };
  const prevImage = () => {
    const prev = (currentIndex - 1 + images.length) % images.length;
    setCurrentIndex(prev);
    setSelectedImage(images[prev]);
  };
  return <div className="min-h-screen bg-[#FDFBF8] text-[#1A1A1A]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FDFBF8]/90 backdrop-blur-xl border-b border-[rgba(182,152,113,0.1)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button onClick={navigateBack} className="flex items-center gap-2 text-[#6B6B6B] hover:text-[#B69871] transition-colors">
            <ArrowLeft size={20} />
            <span className="text-sm">返回</span>
          </button>
          <h1 className="font-serif text-xl">婚礼相册</h1>
          <div className="w-16" />
        </div>
      </header>

      {/* Gallery Grid */}
      <main className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <span className="font-mono text-xs tracking-widest uppercase text-[#B69871] mb-4 block">Gallery</span>
          <h2 className="font-serif text-3xl md:text-4xl mb-4">美好瞬间</h2>
          <p className="text-[#6B6B6B] text-sm max-w-md mx-auto">
            记录我们爱情旅程中的每一个珍贵时刻，从相识到相守，从法庭到海边。
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {images.map((image, index) => <button key={index} onClick={() => openLightbox(index)} className={`group relative overflow-hidden rounded-2xl skeleton-border ${index === 0 || index === 4 || index === 8 ? 'md:col-span-2 md:row-span-2' : ''}`}>
              <div className={`${index === 0 || index === 4 || index === 8 ? 'aspect-[16/10]' : 'aspect-square'}`}>
                <img src={image.src} alt={image.caption} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{image.caption}</p>
              </div>
            </button>)}
        </div>
      </main>

      {/* Lightbox */}
      {selectedImage && <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button onClick={() => setSelectedImage(null)} className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <X size={24} className="text-white" />
          </button>

          <button onClick={prevImage} className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <ChevronLeft size={24} className="text-white" />
          </button>

          <button onClick={nextImage} className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
            <ChevronRight size={24} className="text-white" />
          </button>

          <div className="max-w-5xl max-h-[80vh] px-16">
            <img src={selectedImage.src} alt={selectedImage.caption} className="max-w-full max-h-[75vh] object-contain rounded-lg" />
            <p className="text-white text-center mt-4 text-lg">{selectedImage.caption}</p>
          </div>
        </div>}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-[rgba(182,152,113,0.1)]">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-mono text-xs text-[#9A9A9A]">陈律 & 林律 · 2026.09.20 · 厦门鼓浪屿</p>
        </div>
      </footer>
    </div>;
}
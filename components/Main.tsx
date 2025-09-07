'use client';

import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

// Sale banner data
const saleBanners = [
  {
    id: 1,
    image:
      'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=1200&h=500&fit=crop',
    title: '8th Anniversary Sale',
    subtitle: 'Offers up to 50%-80% OFF',
    dateRange: '19th Aug - 25th Aug',
    categories: 'Kids | Gadgets | Gym | Car | Couples',
    bgColor: 'from-red-600 to-red-800',
  },
  {
    id: 2,
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=500&fit=crop',
    title: 'Mega Summer Sale',
    subtitle: 'Up to 70% OFF Everything',
    dateRange: '1st Sep - 10th Sep',
    categories: 'Electronics | Fashion | Home | Sports',
    bgColor: 'from-blue-600 to-blue-800',
  },
  {
    id: 3,
    image:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop',
    title: 'Flash Deal Weekend',
    subtitle: 'Limited Time Offers up to 60% OFF',
    dateRange: '15th Sep - 17th Sep',
    categories: 'Mobiles | Laptops | Accessories | Gaming',
    bgColor: 'from-purple-600 to-purple-800',
  },
];

export default function ImageGallery() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-slide functionality
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % saleBanners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % saleBanners.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + saleBanners.length) % saleBanners.length);
  };

  return (
    <div className="relative w-full h-[70vh] min-h-[500px] overflow-hidden">
      {/* Slider Container */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {saleBanners.map((banner) => (
          <div key={banner.id} className="w-full flex-shrink-0 relative h-full">
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${banner.image})` }}
            />
            {/* Overlay */}
            <div
              className={`absolute inset-0 bg-gradient-to-r ${banner.bgColor} opacity-85`}
            />

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl text-white">
                  <h1 className="text-5xl md:text-7xl font-bold mb-4 leading-tight">
                    {banner.title}
                  </h1>
                  <h2 className="text-2xl md:text-4xl font-semibold mb-6">
                    {banner.subtitle}
                  </h2>
                  <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-8 py-4 mb-6">
                    <span className="text-xl font-medium">{banner.dateRange}</span>
                  </div>
                  <p className="text-xl md:text-2xl mb-8 opacity-90">
                    {banner.categories}
                  </p>
                  <button className="bg-white text-gray-900 font-bold py-4 px-10 rounded-full text-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg">
                    ORDER NOW
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-4 transition-all duration-200 hover:scale-110 z-20"
      >
        <FiChevronLeft size={28} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-4 transition-all duration-200 hover:scale-110 z-20"
      >
        <FiChevronRight size={28} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-4 z-20">
        {saleBanners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-4 h-4 rounded-full transition-all duration-200 ${
              currentSlide === index
                ? 'bg-white scale-125 shadow-lg'
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

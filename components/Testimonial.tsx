'use client';

import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

// Testimonials data
const testimonials = [
  {
    id: 1,
    name: 'Darshana B.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'My husband loved it.. Looking very nice ..... First i open the box and seeing the product i was thought that i got...'
  },
  {
    id: 2,
    name: 'Maryam A.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Looking very nice ..... First i open the box and seeing the product i was thought that i got...'
  },
  {
    id: 3,
    name: 'Mr S.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Forever'
  },
  {
    id: 4,
    name: 'Anand R.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Ye achhi product hai. Superb quality per ek suggestion hai ke aisi full without break glass ka b...'
  },
  {
    id: 5,
    name: 'Sreha D.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Loved the product, the customisation is done very well. Very unique and a good option for...'
  },
  {
    id: 6,
    name: 'Priya K.',
    image: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'The gift was a hit! Amazing quality and the personalization was perfect for the occasion.'
  },
  {
    id: 7,
    name: 'Rahul M.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'Really impressed with the delivery speed and the product quality. Highly recommend!'
  },
  {
    id: 8,
    name: 'Neha S.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop&crop=face',
    rating: 5,
    review: 'The customization options are fantastic. Made my gift truly special!'
  }
];

export default function TestimonialsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  // Handle responsive items per view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
      setCurrentIndex(0); // Reset to start on resize
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - itemsPerView;
      return prev < maxIndex ? prev + 1 : prev;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
  };

  // Star Rating Component
  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex justify-center space-x-1 mb-3">
        {[...Array(5)].map((_, index) => (
          <FaStar
            key={index}
            className={`w-4 h-4 ${
              index < rating ? 'text-pink-500' : 'text-gray-300'
            }`}
          />
        ))}
      </div>
    );
  };

  // Determine if the right arrow should be shown
  const showRightArrow = currentIndex < testimonials.length - itemsPerView;

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials Slider */}
        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 p-3 bg-white text-gray-700 rounded-full shadow-lg hover:bg-gray-50 hover:scale-110 transition-all duration-200"
          >
            <FiChevronLeft size={20} />
          </button>
          
          {showRightArrow && (
            <button
              onClick={nextSlide}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 p-3 bg-white text-gray-700 rounded-full shadow-lg hover:bg-gray-50 hover:scale-110 transition-all duration-200"
            >
              <FiChevronRight size={20} />
            </button>
          )}

          {/* Testimonials Container */}
          <div className="overflow-hidden px-8">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                width: `${(testimonials.length * 100) / itemsPerView}%`
              }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="px-3"
                  style={{ width: `${100 / testimonials.length}%` }}
                >
                  <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300 max-w-sm mx-auto h-80 flex flex-col">
                    {/* Customer Image */}
                    <div className="flex justify-center mb-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-pink-100"
                      />
                    </div>

                    {/* Star Rating */}
                    <StarRating rating={testimonial.rating} />

                    {/* Customer Name */}
                    <h3 className="text-lg font-semibold text-gray-900 text-center mb-3">
                      {testimonial.name}
                    </h3>

                    {/* Review Text */}
                    <p className="text-gray-600 text-center text-sm leading-relaxed flex-grow flex items-center justify-center">
                      "{testimonial.review}"
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
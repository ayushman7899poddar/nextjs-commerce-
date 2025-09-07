"use client";

import React from "react";
import { HiChevronRight } from "react-icons/hi";

const GiftCategoriesDisplay = () => {
  const categories = [
    {
      id: 1,
      name: "LAMPS",
      discount: "45% OFF",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=520&h=380&fit=crop",
      items: [
        {
          name: "Table Lamp",
          discount: "35% OFF",
          image: "https://cdn-icons-png.flaticon.com/512/32/32177.png",
          bg: "bg-yellow-100",
        },
        {
          name: "Night Light",
          discount: "28% OFF",
          image: "https://cdn-icons-png.flaticon.com/512/254/254092.png",
          bg: "bg-pink-100",
        },
        {
          name: "Desk Lamp",
          discount: "42% OFF",
          image: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
          bg: "bg-purple-100",
        },
      ],
    },
    {
      id: 2,
      name: "CLOCKS",
      discount: "52% OFF",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=520&h=380&fit=crop",
      items: [
        {
          name: "Wall Clock",
          discount: "48% OFF",
          image: "https://cdn-icons-png.flaticon.com/512/61/61088.png",
          bg: "bg-green-100",
        },
        {
          name: "Desk Clock",
          discount: "35% OFF",
          image: "https://cdn-icons-png.flaticon.com/512/61/61927.png",
          bg: "bg-blue-100",
        },
        {
          name: "Alarm Clock",
          discount: "30% OFF",
          image: "https://cdn-icons-png.flaticon.com/512/725/725643.png",
          bg: "bg-red-100",
        },
      ],
    },
  ];

  return (
    <div className="bg-white py-12 px-4 space-y-12">
      <h2 className="text-center text-3xl md:text-4xl font-bold text-gray-800 mb-12">
        Shop by <span className="text-orange-600">Category</span>
      </h2>

      {categories.map((category) => (
        <div
          key={category.id}
          className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12"
        >
          {/* Left major image (kept neutral) */}
          <div className="relative rounded-2xl overflow-hidden group cursor-pointer h-[460px] flex items-center justify-center bg-gray-100">
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-contain"
              loading="lazy"
            />
            <div className="absolute top-4 left-4 bg-orange-500 text-white text-sm font-bold px-4 py-2 rounded-lg shadow-lg">
              {category.discount}
            </div>
            <div className="absolute bottom-6 left-4 right-4">
              <div className="text-white font-bold text-2xl md:text-3xl drop-shadow-lg mb-2">
                PERSONALIZED
              </div>
              <div className="text-white font-bold text-2xl md:text-3xl drop-shadow-lg mb-4">
                {category.name}
              </div>
              <button className="text-white text-sm font-semibold hover:underline flex items-center">
                SHOP NOW <HiChevronRight className="ml-1 w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right side items with colorful backgrounds */}
          <div className="grid grid-rows-2 gap-4 h-[460px]">
            <div className="grid grid-cols-2 gap-4 h-full">
              {category.items.slice(0, 2).map((item, idx) => (
                <div
                  key={idx}
                  className={`relative rounded-2xl p-4 flex flex-col justify-between shadow-md hover:shadow-lg transition-all duration-300 h-full ${item.bg}`}
                >
                  <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md">
                    {item.discount}
                  </div>
                  <div className="flex justify-center items-center flex-1 py-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-28 w-28 object-contain"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <h3 className="font-bold text-gray-800 text-sm mb-1 uppercase">
                      {item.name}
                    </h3>
                    <button className="text-xs font-bold text-gray-800 hover:text-orange-600 flex items-center justify-center transition-colors">
                      SHOP NOW <HiChevronRight className="ml-1 w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div
              className={`relative rounded-2xl p-6 flex items-center justify-between shadow-md hover:shadow-lg transition-all duration-300 h-full ${
                category.items[2].bg
              }`}
            >
              <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-lg shadow-md">
                {category.items[2].discount}
              </div>
              <div className="flex-1 text-center pr-4">
                <h3 className="font-bold text-gray-800 text-lg mb-2 uppercase">
                  {category.items[2].name}
                </h3>
                <button className="text-sm font-bold text-gray-800 hover:text-orange-600 flex items-center justify-center transition-colors">
                  SHOP NOW <HiChevronRight className="ml-1 w-4 h-4" />
                </button>
              </div>
              <div className="flex justify-center items-center">
                <img
                  src={category.items[2].image}
                  alt={category.items[2].name}
                  className="h-32 w-40 object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default GiftCategoriesDisplay;
  
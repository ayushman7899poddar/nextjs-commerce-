"use client";
import React from "react";
import Button from "../app/custom/Button";

const CategoryDisplay = () => {
  const categories = [
    {
      id: 1,
      discount: "65% Off",
      delivery: "Estimated Delivery 5-7 days",
      description: "Personalized LED Table Lamp with Name",
      oldPrice: "₹1,299.00",
      price: "₹449.00",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300&auto=format&fit=crop&q=60", // Table Lamp
    },
    {
      id: 2,
      discount: "58% Off",
      delivery: "Estimated Delivery 5-7 days",
      description: "Customized Wooden Wall Clock with Photo",
      oldPrice: "₹899.00",
      price: "₹379.00",
      image:
        "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=300&auto=format&fit=crop&q=60", // Wall Clock
    },
    {
      id: 7,
      discount: "70% Off",
      delivery: "Estimated Delivery 5-7 days",
      description: "Multi-compartment Bamboo Desk Organizer",
      oldPrice: "₹999.00",
      price: "₹299.00",
      image:
        "https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=300&auto=format&fit=crop&q=60", // Bamboo Organizer
    },
    {
      id: 8,
      discount: "63% Off",
      delivery: "Estimated Delivery 5-7 days",
      description: "Personalized Photo Keychain with LED Light",
      oldPrice: "₹399.00",
      price: "₹149.00",
      image:
        "https://images.unsplash.com/photo-1553775282-20af80779df7?w=300&auto=format&fit=crop&q=60", // LED Keychain
    },


  ];

  return (
    <div className="bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">
          Festival <span className="text-orange-500">Deals</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
  key={category.id}
  className="relative bg-white rounded-xl border shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
>
  {/* Discount badge */}
  <span className="absolute top-3 left-3 bg-pink-600 text-white text-xs font-bold px-3 py-1 rounded-md z-10 shadow-lg">
    {category.discount}
  </span>

  {/* Image */}
  <div className="relative overflow-hidden">
    <img
      src={category.image}
      alt={category.description}
      className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
    />
    <div className="absolute inset-0 bg-black opacity-0 hover:opacity-10 transition-opacity duration-300" />
  </div>

  {/* Content */}
  <div className="flex flex-col flex-grow p-4 justify-between">
    <div>
      <p className="text-xs text-gray-500 mb-2">{category.delivery}</p>
      <h3 className="text-sm font-medium text-gray-800 mb-3 line-clamp-2 leading-tight">
        {category.description}
      </h3>

      <div className="flex items-center gap-2 mb-4">
        <p className="text-sm text-gray-400 line-through">{category.oldPrice}</p>
        <p className="text-lg font-bold text-red-600">{category.price}</p>
      </div>
    </div>

    {/* Button Row (always at bottom) */}
    <div className="mt-auto flex justify-between gap-2 pt-2">
      <Button>
        Add to Cart
      </Button>
      <Button >
        Buy Now
      </Button>
    </div>
  </div>
</div>

          ))}

        </div>

        {/* View More Button */}
        <div className="text-center mt-3">
          <button className="bg-orange-400 hover:bg-orange-500 text-white  px-3 py-1 rounded-full transition-colors duration-200 shadow-lg hover:shadow-xl">
            View All Categories
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoryDisplay;
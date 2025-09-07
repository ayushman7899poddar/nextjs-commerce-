"use client";
import React from 'react';
import { ChevronRight } from 'lucide-react';

const ProfessionalSections: React.FC = () => {
  const professions = [
    {
      id: 1,
      title: "TEACHER'S",
      subtitle: "Who inspire the future",
      bgColor: "bg-gradient-to-br from-pink-400 to-pink-600",
      textColor: "text-white",
      image: {
        type: "toy-blocks",
        mainColor: "#60A5FA",
        accentColor: "#3B82F6"
      }
    },
    {
      id: 2,
      title: "PARENT'S",
      subtitle: "Designed for Family Bonding",
      bgColor: "bg-gradient-to-br from-amber-700 to-amber-900",
      textColor: "text-white",
      image: {
        type: "puzzle-toy",
        mainColor: "#FBBF24",
        accentColor: "#F59E0B"
      }
    },
    {
      id: 3,
      title: "CHILD'S",
      subtitle: "Tailored for Wonder",
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-700",
      textColor: "text-white",
      image: {
        type: "gift-box",
        mainColor: "#A855F7",
        accentColor: "#9333EA"
      }
    },
    {
      id: 4,
      title: "STUDENT'S",
      subtitle: "Crafted for Learning & Beyond",
      bgColor: "bg-gradient-to-br from-yellow-400 to-orange-500",
      textColor: "text-white",
      image: {
        type: "3d-printer",
        mainColor: "#64748B",
        accentColor: "#475569"
      }
    }
  ];

  const renderToyImage = (imageData: any) => {
    switch (imageData.type) {
      case "toy-blocks":
        return (
          <div className="relative w-32 h-40 mx-auto">
            <svg viewBox="0 0 128 160" className="w-full h-full">
              {/* Shopping bag base */}
              <path d="M20 50 L108 50 L108 140 L20 140 Z" fill={imageData.mainColor} />
              <path d="M20 50 L108 50 L100 42 L28 42 Z" fill={imageData.accentColor} />
              
              {/* Handle */}
              <path d="M40 42 Q40 25 50 25 L78 25 Q88 25 88 42" 
                    stroke="#1F2937" strokeWidth="3" fill="none" />
              
              {/* Building blocks pattern */}
              <rect x="30" y="65" width="15" height="15" fill="#EF4444" rx="2" />
              <rect x="50" y="65" width="15" height="15" fill="#10B981" rx="2" />
              <rect x="70" y="65" width="15" height="15" fill="#F59E0B" rx="2" />
              <rect x="30" y="85" width="15" height="15" fill="#8B5CF6" rx="2" />
              <rect x="50" y="85" width="15" height="15" fill="#EF4444" rx="2" />
              <rect x="70" y="85" width="15" height="15" fill="#06B6D4" rx="2" />
              
              {/* Stethoscope-like toy doctor kit */}
              <circle cx="40" cy="110" r="8" fill="#374151" />
              <path d="M48 110 Q70 100 85 115" stroke="#374151" strokeWidth="3" fill="none" />
              <circle cx="85" cy="115" r="5" fill="#374151" />
            </svg>
          </div>
        );
      
      case "puzzle-toy":
        return (
          <div className="relative w-32 h-40 mx-auto">
            <svg viewBox="0 0 128 160" className="w-full h-full">
              {/* Apron shape */}
              <path d="M30 40 L98 40 L98 50 Q98 55 93 55 L35 55 Q30 55 30 50 Z" fill={imageData.accentColor} />
              <rect x="35" y="55" width="58" height="85" rx="5" fill="white" />
              <path d="M35 55 L93 55 L88 50 L40 50 Z" fill={imageData.mainColor} />
              
              {/* Apron strings */}
              <path d="M40 50 Q40 30 50 25 L78 25 Q88 30 88 50" 
                    stroke={imageData.accentColor} strokeWidth="2" fill="none" />
              
              {/* Puzzle pieces pattern */}
              <g transform="translate(45, 70)">
                <path d="M0 0 L15 0 Q20 0 20 5 L20 15 Q15 15 10 15 Q5 15 0 15 Z" fill="#EF4444" />
                <path d="M20 0 L35 0 L35 15 Q30 20 25 15 L20 15 Q25 10 20 5 Z" fill="#10B981" />
                <path d="M0 15 Q5 20 10 15 L20 15 Q25 20 30 15 L35 15 L35 30 L0 30 Z" fill="#F59E0B" />
              </g>
              
              {/* Kitchen utensils */}
              <rect x="50" y="110" width="2" height="20" fill="#6B7280" />
              <ellipse cx="51" cy="107" rx="3" ry="2" fill="#6B7280" />
              <rect x="60" y="110" width="2" height="20" fill="#6B7280" />
              <rect x="58" y="107" width="6" height="3" rx="1" fill="#6B7280" />
            </svg>
          </div>
        );
      
      case "gift-box":
        return (
          <div className="relative w-32 h-40 mx-auto">
            <svg viewBox="0 0 128 160" className="w-full h-full">
              {/* Gift tag base */}
              <rect x="25" y="40" width="78" height="100" rx="8" fill="white" />
              <rect x="25" y="40" width="78" height="20" fill={imageData.mainColor} />
              
              {/* Gift tag hole */}
              <circle cx="95" cy="50" r="6" fill="white" />
              <circle cx="95" cy="50" r="3" fill={imageData.mainColor} />
              
              {/* Gift box in the tag */}
              <g transform="translate(45, 70)">
                <rect x="0" y="20" width="38" height="25" fill={imageData.accentColor} rx="2" />
                <rect x="0" y="15" width="38" height="10" fill={imageData.mainColor} rx="2" />
                
                {/* Ribbon */}
                <rect x="17" y="0" width="4" height="45" fill="#EF4444" />
                <rect x="0" y="20" width="38" height="4" fill="#EF4444" />
                
                {/* Bow */}
                <ellipse cx="13" cy="8" rx="6" ry="4" fill="#DC2626" />
                <ellipse cx="25" cy="8" rx="6" ry="4" fill="#DC2626" />
                <rect x="17" y="6" width="4" height="4" fill="#991B1B" />
              </g>
              
              {/* "YOUR LOGO" text */}
              <text x="64" y="120" textAnchor="middle" fontSize="10" fill="#9CA3AF" fontFamily="Arial">YOUR LOGO</text>
            </svg>
          </div>
        );
      
      case "3d-printer":
        return (
          <div className="relative w-32 h-40 mx-auto">
            <svg viewBox="0 0 128 160" className="w-full h-full">
              {/* Notebook/Diploma base */}
              <rect x="20" y="30" width="70" height="90" fill={imageData.mainColor} rx="3" />
              <rect x="25" y="35" width="60" height="80" fill="white" rx="2" />
              
              {/* Binding rings */}
              <circle cx="30" cy="50" r="3" fill={imageData.accentColor} />
              <circle cx="30" cy="70" r="3" fill={imageData.accentColor} />
              <circle cx="30" cy="90" r="3" fill={imageData.accentColor} />
              
              {/* 3D printer model on the page */}
              <g transform="translate(40, 45)">
                <rect x="0" y="30" width="35" height="8" fill="#374151" rx="1" />
                <rect x="5" y="20" width="25" height="10" fill="#6B7280" rx="1" />
                <rect x="10" y="10" width="15" height="10" fill="#9CA3AF" rx="1" />
                
                {/* Print head */}
                <rect x="15" y="5" width="5" height="5" fill="#EF4444" />
                
                {/* 3D object being printed */}
                <rect x="15" y="25" width="5" height="3" fill="#10B981" rx="1" />
                <rect x="13" y="22" width="9" height="3" fill="#059669" rx="1" />
              </g>
              
              {/* Academy badge */}
              <circle cx="95" cy="45" r="18" fill={imageData.accentColor} />
              <circle cx="95" cy="45" r="12" fill="white" />
              <text x="95" y="42" textAnchor="middle" fontSize="8" fill={imageData.accentColor} fontFamily="Arial" fontWeight="bold">2024</text>
              <text x="95" y="52" textAnchor="middle" fontSize="6" fill={imageData.accentColor} fontFamily="Arial">MAKER</text>
              
              {/* Lines on paper */}
              <line x1="35" y1="90" x2="75" y2="90" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="35" y1="95" x2="75" y2="95" stroke="#E5E7EB" strokeWidth="1" />
              <line x1="35" y1="100" x2="65" y2="100" stroke="#E5E7EB" strokeWidth="1" />
            </svg>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light text-gray-700">
            Essentials for Every{' '}
            <span className="relative">
              <span className="text-amber-600 font-semibold">Professional</span>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-400 transform rotate-1"></div>
            </span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {professions.map((profession) => (
            <div
              key={profession.id}
              className={`${profession.bgColor} rounded-3xl p-8 relative overflow-hidden group cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
            >
              {/* Image/Icon */}
              <div className="mb-6 transform transition-transform duration-300 group-hover:scale-110">
                {renderToyImage(profession.image)}
              </div>

              {/* Text Content */}
              <div className={`${profession.textColor} space-y-2`}>
                <h3 className="text-2xl font-bold tracking-wide">
                  {profession.title}
                </h3>
                <p className="text-sm opacity-90 leading-relaxed">
                  {profession.subtitle}
                </p>
              </div>

              {/* Arrow Button */}
              <div className="mt-4">
                <button className="bg-white bg-opacity-20 backdrop-blur-sm rounded-full p-3 transition-all duration-300 group-hover:bg-opacity-30 group-hover:scale-110">
                  <ChevronRight className={`w-5 h-5 ${profession.textColor} transform transition-transform duration-300 group-hover:translate-x-1`} />
                </button>
              </div>

              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-5 rounded-full transform translate-x-16 -translate-y-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-black bg-opacity-5 rounded-full transform -translate-x-12 translate-y-12"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalSections;
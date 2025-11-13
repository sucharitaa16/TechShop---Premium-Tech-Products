import React, { useState, useEffect } from 'react';

const HeroSlider = () => {
  const slides = [
    {
      id: 1,
      title: "Innovate Your World",
      subtitle: "Discover cutting-edge technology that transforms everyday experiences",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1200&h=800&fit=crop",
      gradient: "from-blue-600/40 to-purple-700/40",
      buttonText: "Shop Now",
      buttonColor: "bg-orange-500 hover:bg-orange-600"
    },
    {
      id: 2,
      title: "Premium Audio Experience",
      subtitle: "Immerse yourself in crystal-clear sound with our latest audio gear",
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=1200&h=600&fit=crop&auto=format",
      gradient: "from-emerald-600/40 to-cyan-700/40",
      buttonText: "Explore Audio",
      buttonColor: "bg-green-500 hover:bg-green-600"
    },
    {
      id: 3,
      title: "Smart Living Solutions",
      subtitle: "Technology that blends seamlessly into your life",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&h=600&fit=crop&auto=format",
      gradient: "from-neutral-800/50 to-stone-900/50",
      buttonText: "Discover More",
      buttonColor: "bg-red-500 hover:bg-red-600"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="relative h-96 lg:h-[500px] overflow-hidden bg-gray-900">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient} z-10`}></div>
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover transform scale-105"
          />
          <div className="absolute inset-0 z-20 flex items-center">
            <div className="container mx-auto px-6">
              <div className="max-w-2xl">
                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 leading-tight animate-fade-in-up">
                  {slide.title}
                </h1>
                <p className="text-lg lg:text-xl text-white/90 mb-6 leading-relaxed animate-fade-in-up delay-200">
                  {slide.subtitle}
                </p>
                <div className="animate-fade-in-up delay-400">
                  <button className={`${slide.buttonColor} text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl`}>
                    {slide.buttonText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      
      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
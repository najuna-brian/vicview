"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface HeroSlide {
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  order: number;
  active: boolean;
}

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState<HeroSlide[]>([]);

  useEffect(() => {
    // In a real app, this would fetch from the content management system
    const heroSlides: HeroSlide[] = [
      {
        title: "Excellence in Education",
        subtitle: "Nurturing young minds for a brighter tomorrow at Vic View Nursery & Primary School",
        image: "/images/a-picture-of-a-school-campus-showing-compound-and-classroom-apartment.jpeg",
        ctaLabel: "Apply Now",
        ctaHref: "/admissions",
        order: 1,
        active: true,
      },
      {
        title: "Holistic Development",
        subtitle: "Building character, knowledge, and skills through comprehensive education programs",
        image: "/images/happy-school-pupils.jpeg",
        ctaLabel: "Learn More",
        ctaHref: "/about",
        order: 2,
        active: true,
      },
      {
        title: "Quality Education Since 1995",
        subtitle: "Three decades of excellence in nurturing future leaders and responsible citizens",
        image: "/images/a-good-picture-of-smart-upper-primary-pupils.jpeg",
        ctaLabel: "Our Story",
        ctaHref: "/about",
        order: 3,
        active: true,
      },
    ];

    setSlides(heroSlides.filter((slide) => slide.active).sort((a, b) => a.order - b.order));
  }, []);

  useEffect(() => {
    if (slides.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  if (slides.length === 0) {
    return (
      <div className="relative h-screen bg-gray-200 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <section className="relative h-screen overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image src={slide.image} alt={slide.title} fill className="object-cover" priority={index === 0} />
          <div className="absolute inset-0 bg-black/40" />

          <div className="relative h-full flex items-center justify-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{slide.title}</h1>
              <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">{slide.subtitle}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#7A0026] rounded-xl hover:bg-[#7A0026]/90 hover:scale-105 transition-all duration-300 shadow-lg"
                >
                  {slide.ctaLabel}
                </Link>
                <Link
                  href="/portal"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white border-2 border-white rounded-xl hover:bg-white hover:text-[#002147] transition-all duration-300"
                >
                  Parent Portal
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      {slides.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition-all duration-300"
            aria-label="Next slide"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      {/* Slide Indicators */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* School Badge */}
      <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg">
        <div className="flex items-center space-x-3">
          <div className="relative w-12 h-12">
            <Image
              src="/images/school-badge.jpeg"
              alt="Vic View School Badge"
              fill
              className="object-contain rounded-full"
            />
          </div>
          <div className="hidden md:block">
            <p className="text-[#002147] font-bold text-sm">Est. 1995</p>
            <p className="text-[#7A0026] text-xs">A cock was once an egg</p>
          </div>
        </div>
      </div>
    </section>
  );
}

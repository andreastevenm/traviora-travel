"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const images = [
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80",
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden fade-in-section flex items-center justify-center">
      {/* Slider Images */}
      {images.map((src, index) => (
        <img
          key={src}
          src={src}
          alt={`Hero Background ${index + 1}`}
          className={`hero-slide absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      {/* Content */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-6 lg:px-20 text-center text-white pt-24">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-white font-medium text-sm mb-8">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          Eksplorasi Dunia Bersama Kami
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-heading font-bold leading-tight mb-8">
          Mulai Petualangan <br/> <span className="text-blue-300">Impian Anda</span> Hari Ini
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto leading-relaxed mb-10">
          Temukan destinasi tak terlupakan dan pengalaman perjalanan personal yang dirancang khusus untuk membuat setiap momen liburan Anda berharga.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/packages" className="inline-flex items-center justify-center bg-ocean text-white px-8 py-4 rounded-btn font-medium hover:bg-blue-700 transition-colors shadow-sm">
            Lihat Paket Tour
          </Link>
          <a href="https://wa.me/6281234567890?text=Halo%20Traviora%2C%20saya%20tertarik%20untuk%20konsultasi%20gratis" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-white text-dark px-8 py-4 rounded-btn font-medium hover:bg-gray-100 transition-colors shadow-sm">
            Konsultasi Gratis
          </a>
        </div>
      </div>
    </section>
  );
}

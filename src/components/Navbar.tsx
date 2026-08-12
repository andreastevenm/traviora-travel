"use client";
import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-heading text-2xl font-bold text-dark tracking-tight flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-ocean"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
          Traviora
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          <Link href="/" className="text-dark hover:text-ocean font-medium transition-colors">Beranda</Link>
          <Link href="/about" className="text-dark hover:text-ocean font-medium transition-colors">Tentang Kami</Link>
          <Link href="/destinations" className="text-dark hover:text-ocean font-medium transition-colors">Destinasi</Link>
          <Link href="/packages" className="text-dark hover:text-ocean font-medium transition-colors">Paket Tour</Link>
          <Link href="/contact" className="text-dark hover:text-ocean font-medium transition-colors">Kontak</Link>
          <Link href="/socials" className="text-dark hover:text-ocean font-medium transition-colors">Socials</Link>
        </nav>

        {/* CTA & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a href="https://wa.me/6281234567890?text=Halo%20Traviora%2C%20saya%20ingin%20berkonsultasi%20tentang%20liburan" target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center justify-center bg-ocean text-white px-6 py-3 rounded-btn font-medium hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md">
            Book Now
          </a>
          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-dark p-2" aria-label="Toggle Menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full px-6 py-4 shadow-lg">
          <nav className="flex flex-col gap-4 pb-4">
            <Link href="/" className="text-dark hover:text-ocean font-medium py-2" onClick={() => setIsOpen(false)}>Beranda</Link>
            <Link href="/about" className="text-dark hover:text-ocean font-medium py-2" onClick={() => setIsOpen(false)}>Tentang Kami</Link>
            <Link href="/destinations" className="text-dark hover:text-ocean font-medium py-2" onClick={() => setIsOpen(false)}>Destinasi</Link>
            <Link href="/packages" className="text-dark hover:text-ocean font-medium py-2" onClick={() => setIsOpen(false)}>Paket Tour</Link>
            <Link href="/contact" className="text-dark hover:text-ocean font-medium py-2" onClick={() => setIsOpen(false)}>Kontak</Link>
            <Link href="/socials" className="text-dark hover:text-ocean font-medium py-2" onClick={() => setIsOpen(false)}>Socials</Link>
            <a href="https://wa.me/6281234567890?text=Halo%20Traviora" target="_blank" rel="noopener noreferrer" className="bg-ocean text-white px-6 py-3 rounded-btn font-medium text-center mt-2">Book Now</a>
          </nav>
        </div>
      )}
    </header>
  );
}

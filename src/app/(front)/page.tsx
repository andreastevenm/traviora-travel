import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const destinations = await prisma.destination.findMany({
    take: 3,
    orderBy: { order: "asc" },
  });

  const packages = await prisma.package.findMany({
    take: 3,
    orderBy: { order: "asc" },
  });

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <HeroSlider />

      {/* Brief About Us */}
      <section className="py-16 md:py-24 lg:py-32 bg-light fade-in-section">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark mb-6">Lebih dari Sekadar Liburan</h2>
          <p className="text-lg text-gray-600 leading-relaxed mb-10">
            Di Traviora Travel, kami percaya bahwa perjalanan yang hebat bukan hanya tentang ke mana Anda pergi, tetapi bagaimana Anda mengalaminya. Kami berdedikasi merancang itinerary personal yang sesuai dengan gaya liburan Anda.
          </p>
          <Link href="/about" className="inline-flex items-center gap-2 text-ocean font-semibold hover:text-blue-800 transition-colors">
            Pelajari Tentang Kami Lebih Lanjut <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </Link>
        </div>
      </section>

      {/* Top 3 Destinations */}
      <section className="py-16 md:py-24 lg:py-32 max-w-[1440px] mx-auto px-6 lg:px-20 fade-in-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">Destinasi Populer</h2>
            <p className="text-lg text-gray-600">Jelajahi 3 destinasi paling diminati klien kami bulan ini.</p>
          </div>
          <Link href="/destinations" className="hidden md:inline-flex relative group items-center justify-center">
            <span className="absolute inset-0 bg-gradient-to-r from-ocean via-blue-500 to-accent rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></span>
            <span className="relative bg-dark text-white px-8 py-3.5 rounded-full font-bold inline-flex items-center gap-2 hover:bg-gray-900 transition-colors whitespace-nowrap border border-gray-800">
              Lihat Semua Destinasi
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {destinations.length > 0 ? destinations.map((dest) => (
            <div key={dest.id} className="group bg-white rounded-brand overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="relative overflow-hidden h-64 shrink-0">
                <img src={dest.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={dest.name} />
              </div>
              <div className="p-8 space-y-4 flex flex-col flex-grow">
                <h3 className="text-2xl font-heading font-semibold text-dark">{dest.name}</h3>
                <p className="text-gray-600 text-base leading-relaxed flex-grow">{dest.description}</p>
                <a href={`https://wa.me/6281234567890?text=Halo%20Traviora%2C%20saya%20tertarik%20paket%20${encodeURIComponent(dest.name)}`} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 bg-green-600 text-white font-semibold py-3 rounded-btn hover:bg-green-700 transition-colors mt-4 shadow-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg> Tanya Paket via WA
                </a>
              </div>
            </div>
          )) : (
            <p className="col-span-3 text-center text-gray-500">Belum ada destinasi.</p>
          )}
        </div>
        
        {/* Mobile View all button */}
        <div className="mt-10 md:hidden flex justify-center px-2">
          <Link href="/destinations" className="inline-flex relative group items-center justify-center w-full sm:w-auto">
            <span className="absolute inset-0 bg-gradient-to-r from-ocean via-blue-500 to-accent rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-pulse"></span>
            <span className="relative bg-dark text-white px-8 py-3.5 rounded-full font-bold inline-flex items-center justify-center gap-2 hover:bg-gray-900 transition-colors w-full border border-gray-800">
              Lihat Semua Destinasi
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </span>
          </Link>
        </div>
      </section>

      {/* Top 3 Packages */}
      <section className="py-16 md:py-24 lg:py-32 bg-sand fade-in-section">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">Pilihan Paket Tour</h2>
            <p className="text-lg text-gray-600">Pilih tingkat kenyamanan liburan Anda. Kami menawarkan transparansi harga.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 lg:items-center">
            {packages.length > 0 ? packages.map((pkg) => (
              pkg.isPopular ? (
                <div key={pkg.id} className="animated-glow-wrapper rounded-brand shadow-2xl flex flex-col h-full relative lg:-translate-y-4">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider shadow-md z-10 whitespace-nowrap">
                    Paling Diminati
                  </div>
                  <div className="bg-ocean rounded-[14px] p-10 lg:p-12 flex flex-col h-full relative w-full overflow-hidden">
                    <h3 className="text-3xl font-heading font-bold text-white mb-2">{pkg.title}</h3>
                    <p className="text-blue-100 text-base mb-8">{pkg.description}</p>
                    <div className="mb-10 border-b border-blue-500 pb-8">
                      <span className="text-5xl font-bold text-white">Rp {pkg.price}<span className="text-2xl font-normal">jt</span></span>
                    </div>
                    <ul className="space-y-6 mb-10 flex-grow text-lg">
                      <li className="flex items-center gap-4 text-white"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-300"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> {pkg.duration}</li>
                      <li className="flex items-center gap-4 text-white"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-300"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> Hotel {pkg.hotel}</li>
                      <li className="flex items-center gap-4 text-white"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-300"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg> {pkg.transport}</li>
                      <li className="flex items-center gap-4 text-white"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-blue-300"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-1.3 2.6c-.2.4-.1 1 .3 1.3L9 14l-4.5 4.5-2.8-.9c-.4-.1-.9.1-1.1.5l-.8 1.6c-.2.4 0 .9.4 1.1L5 22l1.2 4.8c.2.4.7.6 1.1.4l1.6-.8c.4-.2.6-.7.5-1.1L7.5 22.5 12 18l3.2 6.3c.3.4.9.5 1.3.3l2.6-1.3c.5-.2.8-.7.7-1.1z"/></svg> {pkg.guide}</li>
                    </ul>
                    <a href={`https://wa.me/6281234567890?text=Halo%20Traviora%2C%20saya%20ingin%20pesan%20paket%20${encodeURIComponent(pkg.title)}`} target="_blank" rel="noopener noreferrer" className="block w-full py-4 text-center bg-white text-ocean font-bold rounded-btn hover:bg-gray-50 transition-colors shadow-md mt-auto">Pesan {pkg.title}</a>
                  </div>
                </div>
              ) : (
                <div key={pkg.id} className="bg-white rounded-brand p-10 border border-gray-200 shadow-sm flex flex-col h-full">
                  <h3 className="text-3xl font-heading font-bold text-dark mb-2">{pkg.title}</h3>
                  <p className="text-gray-500 text-base mb-8">{pkg.description}</p>
                  <div className="mb-10 border-b border-gray-100 pb-8">
                    <span className="text-5xl font-bold text-dark">Rp {pkg.price}<span className="text-2xl font-normal">jt</span></span>
                  </div>
                  <ul className="space-y-6 mb-10 flex-grow text-lg">
                    <li className="flex items-center gap-4 text-gray-700"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> {pkg.duration}</li>
                    <li className="flex items-center gap-4 text-gray-700"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> Hotel {pkg.hotel}</li>
                    <li className="flex items-center gap-4 text-gray-700"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg> {pkg.transport}</li>
                    <li className="flex items-center gap-4 text-gray-700"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.7l-1.3 2.6c-.2.4-.1 1 .3 1.3L9 14l-4.5 4.5-2.8-.9c-.4-.1-.9.1-1.1.5l-.8 1.6c-.2.4 0 .9.4 1.1L5 22l1.2 4.8c.2.4.7.6 1.1.4l1.6-.8c.4-.2.6-.7.5-1.1L7.5 22.5 12 18l3.2 6.3c.3.4.9.5 1.3.3l2.6-1.3c.5-.2.8-.7.7-1.1z"/></svg> {pkg.guide}</li>
                  </ul>
                  <a href={`https://wa.me/6281234567890?text=Halo%20Traviora%2C%20saya%20ingin%20pesan%20paket%20${encodeURIComponent(pkg.title)}`} target="_blank" rel="noopener noreferrer" className="block w-full py-4 text-center border-2 border-gray-300 text-dark font-medium rounded-btn hover:border-dark transition-colors mt-auto">Pesan {pkg.title}</a>
                </div>
              )
            )) : (
              <p className="col-span-3 text-center text-gray-500">Belum ada paket tour.</p>
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 lg:py-32 max-w-[1440px] mx-auto px-6 lg:px-20 fade-in-section">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-dark">Apa Kata Mereka</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          {/* Rev 1 */}
          <div className="bg-light p-10 rounded-brand shadow-sm relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute top-8 right-8 w-10 h-10 text-gray-200"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
            <div className="flex text-yellow-400 mb-6 gap-1">★★★★★</div>
            <p className="text-gray-600 mb-8 relative z-10 leading-relaxed italic text-base">
              "Pelayanan memuaskan! Liburan keluarga kami ke Labuan Bajo diatur sangat rapi. Kapal Phinisinya mewah dan guidenya informatif."
            </p>
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80" className="w-14 h-14 rounded-full object-cover" alt="User" />
              <div>
                <h4 className="font-heading font-semibold text-dark text-lg">Budi Santoso</h4>
                <p className="text-sm text-gray-500">Jakarta</p>
              </div>
            </div>
          </div>
          {/* Rev 2 */}
          <div className="bg-light p-10 rounded-brand shadow-sm relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute top-8 right-8 w-10 h-10 text-gray-200"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
            <div className="flex text-yellow-400 mb-6 gap-1">★★★★★</div>
            <p className="text-gray-600 mb-8 relative z-10 leading-relaxed italic text-base">
              "Honeymoon ke Swiss sungguh magis. Tiket panoramik dan hotel dengan view Matterhorn luar biasa. Recommended untuk private tour."
            </p>
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" className="w-14 h-14 rounded-full object-cover" alt="User" />
              <div>
                <h4 className="font-heading font-semibold text-dark text-lg">Dimas & Rina</h4>
                <p className="text-sm text-gray-500">Surabaya</p>
              </div>
            </div>
          </div>
          {/* Rev 3 */}
          <div className="bg-light p-10 rounded-brand shadow-sm relative">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="absolute top-8 right-8 w-10 h-10 text-gray-200"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
            <div className="flex text-yellow-400 mb-6 gap-1">★★★★★</div>
            <p className="text-gray-600 mb-8 relative z-10 leading-relaxed italic text-base">
              "Makanannya halal-friendly, rute santai, dan tour leader sigap membantu rombongan. Sangat puas dengan Traviora."
            </p>
            <div className="flex items-center gap-4">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" className="w-14 h-14 rounded-full object-cover" alt="User" />
              <div>
                <h4 className="font-heading font-semibold text-dark text-lg">dr. Anita Larasati</h4>
                <p className="text-sm text-gray-500">Bandung</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

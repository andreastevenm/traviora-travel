import { Metadata } from "next";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Paket Tour | Traviora Travel",
  description: "Pilihan paket tour dari Traviora Travel. Tersedia paket Essential, Premium, dan Luxury untuk menyesuaikan tingkat kenyamanan liburan Anda.",
};

export default async function PackagesPage() {
  const packages = await prisma.package.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <main className="pt-24 bg-sand min-h-screen">
      {/* Hero Banner Pendek */}
      <section 
        className="relative py-16 md:py-20 lg:py-24 bg-cover bg-center bg-no-repeat fade-in-section" 
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4">Pilihan Paket Tour</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Tentukan tingkat kenyamanan yang Anda inginkan. Harga transparan tanpa biaya tersembunyi.</p>
        </div>
      </section>

      {/* Pricing Cards Section */}
      <section className="py-16 md:py-24 max-w-[1440px] mx-auto px-6 lg:px-20 fade-in-section">
        {/* 1 col on Mobile, 3 cols on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 lg:items-center">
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
                    <span className="text-5xl font-bold text-white">Rp {pkg.price}<span className="text-2xl font-normal text-blue-200">jt</span></span>
                    <p className="text-sm text-blue-200 mt-2">Mulai dari / orang</p>
                  </div>
                  
                  <ul className="space-y-5 mb-10 flex-grow text-base text-white">
                    <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Durasi:</strong> {pkg.duration}</div></li>
                    <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Hotel:</strong> {pkg.hotel}</div></li>
                    <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Transportasi:</strong> {pkg.transport}</div></li>
                    <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Guide:</strong> {pkg.guide}</div></li>
                  </ul>
                  
                  <a href={`https://wa.me/6281234567890?text=Halo%20saya%20mau%20pesan%20Paket%20${encodeURIComponent(pkg.title)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-4 text-center bg-white text-ocean font-bold rounded-btn hover:bg-gray-50 transition-colors shadow-md mt-auto transform hover:-translate-y-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg> Booking via WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div key={pkg.id} className="bg-white rounded-brand p-10 border border-gray-200 shadow-sm flex flex-col h-full hover:shadow-lg transition-shadow duration-300">
                <h3 className="text-3xl font-heading font-bold text-dark mb-2">{pkg.title}</h3>
                <p className="text-gray-500 text-base mb-8">{pkg.description}</p>
                
                <div className="mb-10 border-b border-gray-100 pb-8">
                  <span className="text-5xl font-bold text-dark">Rp {pkg.price}<span className="text-2xl font-normal text-gray-500">jt</span></span>
                  <p className="text-sm text-gray-500 mt-2">Mulai dari / orang</p>
                </div>
                
                <ul className="space-y-5 mb-10 flex-grow text-base text-gray-700">
                  <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Durasi:</strong> {pkg.duration}</div></li>
                  <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Hotel:</strong> {pkg.hotel}</div></li>
                  <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Transportasi:</strong> {pkg.transport}</div></li>
                  <li className="flex items-start gap-4"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean shrink-0"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> <div><strong>Guide:</strong> {pkg.guide}</div></li>
                </ul>
                
                <a href={`https://wa.me/6281234567890?text=Halo%20saya%20mau%20pesan%20Paket%20${encodeURIComponent(pkg.title)}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-4 text-center border-2 border-gray-300 text-dark font-medium rounded-btn hover:border-dark hover:bg-gray-50 transition-colors mt-auto">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg> Booking via WhatsApp
                </a>
              </div>
            )
          )) : (
            <p className="col-span-1 lg:col-span-3 text-center text-gray-500 py-10">Belum ada paket tour yang ditambahkan.</p>
          )}
        </div>
        
        <div className="mt-16 text-center max-w-3xl mx-auto space-y-4 fade-in-section">
          <p className="text-gray-500 italic">Harga paket di atas adalah perkiraan awal (mulai dari) dan dapat bervariasi bergantung pada ketersediaan tiket pesawat, musim liburan (High/Low Season), dan penyesuaian itinerary (Custom Tour) sesuai permintaan Anda.</p>
        </div>
      </section>
    </main>
  );
}

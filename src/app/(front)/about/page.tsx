import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center fade-in-section">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 leading-tight">
            Tentang Traviora Travel
          </h1>
          <p className="text-lg md:text-xl text-gray-200 font-medium">
            Mengenal lebih dekat siapa kami, apa yang kami percayai, dan mengapa kami ada untuk mewujudkan liburan impian Anda.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-32 px-6 lg:px-20 max-w-[1440px] mx-auto fade-in-section">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=800&q=80" 
                alt="Traviora Journey" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-white p-6 rounded-xl shadow-xl flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 text-ocean rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15v5s3-1.5 5 0v-5"/><circle cx="12" cy="9" r="6"/><path d="m15 15-3-3-3 3"/></svg>
              </div>
              <div>
                <h4 className="font-bold text-dark text-lg leading-none">10+ Tahun</h4>
                <p className="text-gray-500 text-sm mt-1">Pengalaman Travel</p>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2 space-y-8 lg:pl-8 mt-12 lg:mt-0">
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-dark mb-6">Cerita Kami</h2>
              <p className="text-gray-600 leading-relaxed">
                Berawal dari kecintaan kami terhadap eksplorasi dan budaya lokal, Traviora Travel didirikan dengan satu tujuan sederhana: membuat perjalanan menjadi pengalaman yang berkesan tanpa perlu stres. Kami menyadari bahwa setiap traveler memiliki gaya dan preferensinya masing-masing. Oleh karena itu, kami tidak menawarkan paket liburan standar, melainkan merancang mahakarya perjalanan yang dikhususkan bagi Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 text-ocean flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                </div>
                <h3 className="text-xl font-bold text-dark">Visi</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Menjadi agen perjalanan premium terdepan di Indonesia yang dipercaya untuk menciptakan momen liburan eksklusif berstandar Internasional.
                </p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-full bg-blue-50 text-ocean flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
                </div>
                <h3 className="text-xl font-bold text-dark">Misi</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Memberikan pelayanan prioritas tanpa kompromi, mengedepankan keamanan & kenyamanan, serta menjamin transparansi harga di setiap paket tour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 lg:py-32 bg-[#F9F7F3] fade-in-section">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-dark mb-4">Mengapa Memilih Kami</h2>
            <p className="text-gray-600 text-lg">
              Alasan mengapa ribuan traveler Indonesia mempercayakan liburan mereka kepada Traviora Travel.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-ocean flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3 1 7v13l8-4 8 4 7-4V3l-7 4-8-4Z"/><path d="M9 3v13"/><path d="M17 7v13"/></svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Itinerary Kustom</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Kami mendengarkan apa yang Anda inginkan dan merancang setiap detail perjalanan agar sesuai dengan ritme liburan Anda.
              </p>
            </div>
            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-ocean flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Layanan Prioritas VIP</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Mulai dari akses prioritas bandara hingga akomodasi hotel berbintang 5, kami menjamin pengalaman eksklusif Anda.
              </p>
            </div>
            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-ocean flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Tim Profesional Lokal</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Dipandu oleh tour leader berpengalaman dan guide lokal bersertifikat yang memahami seluk-beluk destinasi.
              </p>
            </div>
            {/* Card 4 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-xl bg-blue-50 text-ocean flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <h3 className="text-xl font-bold text-dark mb-3">Aman & Terpercaya</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Perusahaan berizin resmi dengan rekam jejak terbaik, memastikan transaksi Anda aman dan transparan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-24 max-w-[1440px] mx-auto px-6 lg:px-20 fade-in-section">
        <div className="bg-gradient-to-br from-blue-700 to-ocean rounded-3xl p-10 md:p-16 text-center text-white shadow-2xl relative overflow-hidden">
          {/* Background Pattern overlay (optional) */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%23ffffff\\' fill-opacity=\\'1\\'%3E%3Cpath d=\\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold leading-tight">
              Siap Merencanakan Liburan Impian Anda Selanjutnya?
            </h2>
            <p className="text-blue-100 text-lg md:text-xl">
              Diskusikan kebutuhan perjalanan Anda dengan konsultan kami. Gratis, tanpa biaya tersembunyi.
            </p>
            <div className="pt-6">
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-white text-ocean font-bold text-lg px-8 py-4 rounded-full hover:bg-gray-50 transition-colors shadow-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                Hubungi Kami via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

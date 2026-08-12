export default function ContactPage() {
  return (
    <main className="pt-24 flex-grow">
      
      {/* Page Header */}
      <section className="relative py-16 md:py-20 lg:py-24 bg-cover bg-center bg-no-repeat fade-in-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1920&q=80')" }}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4">Hubungi Kami</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Tim spesialis liburan kami siap membantu mewujudkan rencana perjalanan Anda berikutnya.</p>
        </div>
      </section>

      {/* Contact Layout (2 cols Desktop, 1 col Mobile) */}
      <section className="py-20 lg:py-24 max-w-[1440px] mx-auto px-6 lg:px-20 fade-in-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Kiri: Info Kontak Lengkap */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-heading font-bold text-dark mb-4">Informasi Kontak</h2>
              <p className="text-gray-600 leading-relaxed">Kunjungi kantor kami, hubungi via telepon, atau kirimkan email. Kami memprioritaskan setiap pertanyaan yang masuk.</p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-ocean shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-1">Alamat Kantor</h3>
                  <p className="text-gray-600">Gedung Perkantoran Sudirman Lt. 12<br/>Jakarta Selatan, DKI Jakarta 12190</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-ocean shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-1">Email</h3>
                  <a href="mailto:halo@travioratravel.co.id" className="text-ocean hover:text-blue-800 transition-colors">halo@travioratravel.co.id</a>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-ocean shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-1">Telepon / WhatsApp</h3>
                  <p className="text-gray-600">+62 812-3456-7890</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 bg-light rounded-full flex items-center justify-center text-ocean shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-dark text-lg mb-1">Jam Operasional</h3>
                  <p className="text-gray-600">Senin - Jumat: 09:00 - 17:00 WIB<br/>Sabtu & Minggu: Tutup (Kecuali Janji Temu)</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h3 className="font-heading font-semibold text-dark text-lg mb-4">Ikuti Kami</h3>
              <div className="flex gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:border-ocean hover:text-ocean transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 border border-gray-300 rounded-full flex items-center justify-center text-gray-500 hover:border-ocean hover:text-ocean transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
              </div>
            </div>
          </div>

          {/* Kanan: Form Kirim Pesan */}
          <div className="bg-white p-8 md:p-10 rounded-brand shadow-xl border border-gray-100">
            <h2 className="text-2xl font-heading font-bold text-dark mb-6">Kirim Pesan</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap</label>
                <input type="text" id="name" className="w-full px-4 py-3 rounded-btn border border-gray-300 focus:ring-2 focus:ring-ocean focus:border-ocean outline-none transition-all" placeholder="Masukkan nama Anda" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Alamat Email</label>
                <input type="email" id="email" className="w-full px-4 py-3 rounded-btn border border-gray-300 focus:ring-2 focus:ring-ocean focus:border-ocean outline-none transition-all" placeholder="email@contoh.com" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Pesan atau Pertanyaan</label>
                <textarea id="message" rows={5} className="w-full px-4 py-3 rounded-btn border border-gray-300 focus:ring-2 focus:ring-ocean focus:border-ocean outline-none transition-all resize-none" placeholder="Tulis pesan Anda di sini..."></textarea>
              </div>
              <button type="button" className="w-full bg-ocean text-white font-semibold py-4 rounded-btn hover:bg-blue-700 transition-colors shadow-md">
                Kirim Pesan
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 md:h-[500px] w-full bg-gray-200 fade-in-section">
        <iframe 
          className="w-full h-full border-0" 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126920.24083311822!2d106.75874831206684!3d-6.2297464627883215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x100c5e82dd4b820!2sJakarta%20Selatan%2C%20Kota%20Jakarta%20Selatan%2C%20Daerah%20Khusus%20Ibukota%20Jakarta!5e0!3m2!1sid!2sid!4v1680102123456!5m2!1sid!2sid" 
          allowFullScreen 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade">
        </iframe>
      </section>

    </main>
  );
}

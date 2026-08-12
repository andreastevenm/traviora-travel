export default function SocialsPage() {
  return (
    <main className="pt-24 flex-grow">
      
      {/* Page Header */}
      <section className="relative py-16 md:py-20 lg:py-24 bg-cover bg-center bg-no-repeat fade-in-section" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1920&q=80')" }}>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-4">Terhubung Bersama Kami</h1>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto">Ikuti perjalanan kami dan temukan inspirasi liburan tanpa batas setiap harinya.</p>
        </div>
      </section>

      {/* Instagram Preview Section */}
      <section className="py-20 lg:py-24 bg-light fade-in-section">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Kiri: Teks */}
            <div className="space-y-6 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-600 px-4 py-2 rounded-full font-semibold text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                Instagram
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark">Visual Liburan Memukau</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Jelajahi galeri perjalanan visual kami. Dari puncak pegunungan bersalju hingga pantai tropis tersembunyi. Dapatkan ide outfit liburan, tips packing, dan rekomendasi spot foto terbaik.
              </p>
              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-4 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  Update Promo Flash Sale
                </li>
                <li className="flex items-center gap-4 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  Behind the scenes tim Traviora
                </li>
                <li className="flex items-center gap-4 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  Review jujur klien kami
                </li>
              </ul>
              <div className="pt-6">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white px-8 py-4 rounded-btn font-bold hover:shadow-lg hover:scale-105 transition-all">
                  Follow @travioratravel
                </a>
              </div>
            </div>

            {/* Kanan: UI Mockup IG */}
            <div className="flex justify-center lg:justify-end order-1 lg:order-2">
              <div className="bg-white rounded-[24px] p-4 shadow-xl border border-gray-100 w-full max-w-sm relative overflow-hidden">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>
                    <span className="font-bold text-dark">travioratravel</span>
                  </div>
                  <div className="flex gap-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 8v8"/><path d="M8 12h8"/></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="3" x2="21" y1="6" y2="6"/><line x1="3" x2="21" y1="12" y2="12"/><line x1="3" x2="21" y1="18" y2="18"/></svg>
                  </div>
                </div>
                
                {/* Statistik */}
                <div className="flex items-center gap-6 mb-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-[2px]">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" className="w-full h-full rounded-full object-cover border-2 border-white" alt="Avatar" />
                  </div>
                  <div className="flex-1 flex justify-around text-center">
                    <div>
                      <div className="font-bold text-dark">452</div>
                      <div className="text-xs text-dark">Posts</div>
                    </div>
                    <div>
                      <div className="font-bold text-dark">12.8K</div>
                      <div className="text-xs text-dark">Followers</div>
                    </div>
                    <div>
                      <div className="font-bold text-dark">142</div>
                      <div className="text-xs text-dark">Following</div>
                    </div>
                  </div>
                </div>
                
                {/* Bio */}
                <div className="mb-4">
                  <h4 className="font-bold text-sm text-dark">Traviora Travel</h4>
                  <p className="text-sm text-dark">Explore Beyond Every Journey ✈️ | Tour & Travel Agency</p>
                  <a href="#" className="text-sm text-blue-900 font-medium">linktr.ee/travioratravel</a>
                </div>
                
                {/* Action Buttons */}
                <div className="flex gap-2 mb-6">
                  <button className="flex-1 bg-gray-100 text-dark font-semibold text-sm py-1.5 rounded-lg">Following</button>
                  <button className="flex-1 bg-gray-100 text-dark font-semibold text-sm py-1.5 rounded-lg">Message</button>
                  <button className="bg-gray-100 text-dark px-2 py-1.5 rounded-lg"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg></button>
                </div>

                {/* Tabs */}
                <div className="flex border-t border-gray-200">
                  <div className="flex-1 py-3 flex justify-center border-t border-dark">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-dark"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
                  </div>
                  <div className="flex-1 py-3 flex justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-400"><rect width="18" height="18" x="3" y="3" rx="2"/><polygon points="10 8 16 12 10 16 10 8"/></svg>
                  </div>
                  <div className="flex-1 py-3 flex justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-400"><path d="M18 21a6 6 0 0 0-12 0"/><circle cx="12" cy="11" r="4"/><rect width="18" height="18" x="3" y="3" rx="2"/></svg>
                  </div>
                </div>

                {/* Image Grid 3x2 */}
                <div className="grid grid-cols-3 gap-1">
                  <div className="aspect-square bg-gray-200"><img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="IG Post 1" /></div>
                  <div className="aspect-square bg-gray-200"><img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="IG Post 2" /></div>
                  <div className="aspect-square bg-gray-200"><img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="IG Post 3" /></div>
                  <div className="aspect-square bg-gray-200"><img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="IG Post 4" /></div>
                  <div className="aspect-square bg-gray-200"><img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="IG Post 5" /></div>
                  <div className="aspect-square bg-gray-200"><img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="IG Post 6" /></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facebook Preview Section */}
      <section className="py-20 lg:py-24 bg-white fade-in-section">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            {/* Kiri: UI Mockup FB */}
            <div className="flex justify-center lg:justify-start">
              <div className="bg-white rounded-[16px] shadow-xl overflow-hidden w-full max-w-md border border-gray-200">
                {/* Cover Photo */}
                <div className="h-40 bg-gray-300 relative">
                  <img src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover" alt="Image" />
                </div>
                
                {/* Profile Info Section */}
                <div className="px-4 pb-4 relative">
                  <div className="absolute -top-12 left-4 w-24 h-24 rounded-full border-4 border-white bg-white">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" className="w-full h-full rounded-full object-cover" alt="Profile" />
                  </div>
                  <div className="pt-14 flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-2xl text-dark">Traviora Travel</h3>
                      <p className="text-gray-500 text-sm">25K likes • 28K followers</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4">
                    <button className="flex-1 bg-blue-600 text-white font-semibold py-2 rounded-md flex items-center justify-center gap-2">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg> Like
                    </button>
                    <button className="flex-1 bg-gray-200 text-dark font-semibold py-2 rounded-md">Message</button>
                  </div>
                </div>

                {/* FB Post Mockup */}
                <div className="border-t border-gray-200 p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" className="w-10 h-10 rounded-full object-cover" alt="Profile" />
                    <div>
                      <div className="font-semibold text-dark text-sm">Traviora Travel</div>
                      <div className="text-xs text-gray-500">2h • 🌍</div>
                    </div>
                  </div>
                  <p className="text-sm text-dark mb-3">Promo Liburan Akhir Tahun telah tiba! Dapatkan diskon hingga 20% untuk paket keluarga ke Jepang. 🌸🗻</p>
                  <img src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80" className="w-full h-48 object-cover rounded-md mb-3" alt="Post Image" />
                  <div className="flex items-center justify-between text-gray-500 text-xs border-y border-gray-200 py-2">
                    <div className="flex items-center gap-1"><span className="text-blue-600">👍</span> 2.4K</div>
                    <div>120 Comments • 45 Shares</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Kanan: Teks */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                Facebook
              </div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-dark">Komunitas Traveler</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Bergabunglah dengan ribuan traveler lainnya. Diskusikan rencana perjalanan Anda, bagikan pengalaman seru, dan jadilah yang pertama tahu promo spesial kami.
              </p>
              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-4 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  Diskusi grup itinerary
                </li>
                <li className="flex items-center gap-4 text-gray-700">
                  <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12"/></svg>
                  </div>
                  Live Q&A setiap Jumat
                </li>
              </ul>
              <div className="pt-6">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-btn font-bold hover:shadow-lg hover:bg-blue-700 transition-all">
                  Like Page Kami
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

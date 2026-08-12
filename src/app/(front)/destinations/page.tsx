import { prisma } from "@/lib/prisma";

export default async function DestinationsPage() {
  const destinations = await prisma.destination.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <main className="pt-32 pb-24 max-w-[1440px] mx-auto px-6 lg:px-20 min-h-screen">
      <h1 className="text-4xl font-heading font-bold text-dark mb-4">Semua Destinasi</h1>
      <p className="text-lg text-gray-600 mb-12">
        Temukan berbagai pilihan destinasi terbaik untuk liburan Anda.
      </p>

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
          <div className="col-span-full py-20 text-center">
            <p className="text-xl text-gray-500">Belum ada destinasi yang ditambahkan.</p>
          </div>
        )}
      </div>
    </main>
  );
}

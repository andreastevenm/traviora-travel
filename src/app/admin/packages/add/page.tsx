import { addPackage } from "../../actions";
import Link from "next/link";

export default function AddPackagePage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/packages" className="text-gray-500 hover:text-gray-800">
          &larr; Kembali
        </Link>
        <h2 className="text-2xl font-bold text-gray-800">Tambah Paket Tour Baru</h2>
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <form action={addPackage} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Nama Paket</label>
            <input type="text" name="title" id="title" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Misal: Paket Premium Bali" />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Singkat</label>
            <textarea name="description" id="description" required rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Deskripsi paket tour..."></textarea>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Harga (dalam Juta Rp)</label>
              <input type="number" step="0.1" name="price" id="price" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Misal: 4.5" />
            </div>
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">Durasi</label>
              <input type="text" name="duration" id="duration" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Misal: 4 Hari, 3 Malam" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="hotel" className="block text-sm font-medium text-gray-700 mb-1">Hotel</label>
              <input type="text" name="hotel" id="hotel" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Misal: Bintang 3" />
            </div>
            <div>
              <label htmlFor="transport" className="block text-sm font-medium text-gray-700 mb-1">Transportasi</label>
              <input type="text" name="transport" id="transport" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Misal: Antar Jemput Bandara" />
            </div>
          </div>

          <div>
            <label htmlFor="guide" className="block text-sm font-medium text-gray-700 mb-1">Pemandu / Guide</label>
            <input type="text" name="guide" id="guide" required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" placeholder="Misal: Tour Leader Gabungan" />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" name="isPopular" id="isPopular" className="w-4 h-4 text-ocean border-gray-300 rounded focus:ring-ocean" />
            <label htmlFor="isPopular" className="text-sm font-medium text-gray-700">Tandai sebagai Paling Diminati (Popular)</label>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-ocean text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
              Simpan Paket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

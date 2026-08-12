import { prisma } from "@/lib/prisma";
import { updateDestination } from "../../../actions";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EditDestinationPage({ params }: { params: { id: string } }) {
  const dest = await prisma.destination.findUnique({
    where: { id: params.id },
  });

  if (!dest) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/destinations" className="text-gray-500 hover:text-gray-800">
          &larr; Kembali
        </Link>
        <h2 className="text-2xl font-bold text-gray-800">Edit Destinasi</h2>
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <form action={updateDestination} className="space-y-6">
          <input type="hidden" name="id" value={dest.id} />
          
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama Destinasi</label>
              <input type="text" name="name" id="name" defaultValue={dest.name} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
              <input type="text" name="location" id="location" defaultValue={dest.location} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea name="description" id="description" defaultValue={dest.description} required rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none"></textarea>
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Harga Mulai Dari (Juta Rp)</label>
            <input type="number" step="0.1" name="price" id="price" defaultValue={dest.price} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
          </div>

          <div>
            <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-1">URL Gambar</label>
            <input type="url" name="image" id="image" defaultValue={dest.image} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-ocean text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
              Update Destinasi
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

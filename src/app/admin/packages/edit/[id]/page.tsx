import { prisma } from "@/lib/prisma";
import { updatePackage } from "../../../actions";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function EditPackagePage({ params }: { params: { id: string } }) {
  const pkg = await prisma.package.findUnique({
    where: { id: params.id },
  });

  if (!pkg) {
    notFound();
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/packages" className="text-gray-500 hover:text-gray-800">
          &larr; Kembali
        </Link>
        <h2 className="text-2xl font-bold text-gray-800">Edit Paket Tour</h2>
      </div>

      <div className="bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
        <form action={updatePackage} className="space-y-6">
          <input type="hidden" name="id" value={pkg.id} />

          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Nama Paket</label>
            <input type="text" name="title" id="title" defaultValue={pkg.title} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Singkat</label>
            <textarea name="description" id="description" defaultValue={pkg.description} required rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none"></textarea>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">Harga (dalam Juta Rp)</label>
              <input type="number" step="0.1" name="price" id="price" defaultValue={pkg.price} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
            </div>
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">Durasi</label>
              <input type="text" name="duration" id="duration" defaultValue={pkg.duration} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label htmlFor="hotel" className="block text-sm font-medium text-gray-700 mb-1">Hotel</label>
              <input type="text" name="hotel" id="hotel" defaultValue={pkg.hotel} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
            </div>
            <div>
              <label htmlFor="transport" className="block text-sm font-medium text-gray-700 mb-1">Transportasi</label>
              <input type="text" name="transport" id="transport" defaultValue={pkg.transport} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
            </div>
          </div>

          <div>
            <label htmlFor="guide" className="block text-sm font-medium text-gray-700 mb-1">Pemandu / Guide</label>
            <input type="text" name="guide" id="guide" defaultValue={pkg.guide} required className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-ocean focus:border-ocean outline-none" />
          </div>

          <div className="flex items-center gap-2">
            <input type="checkbox" name="isPopular" id="isPopular" defaultChecked={pkg.isPopular} className="w-4 h-4 text-ocean border-gray-300 rounded focus:ring-ocean" />
            <label htmlFor="isPopular" className="text-sm font-medium text-gray-700">Tandai sebagai Paling Diminati (Popular)</label>
          </div>

          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-ocean text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
              Update Paket
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

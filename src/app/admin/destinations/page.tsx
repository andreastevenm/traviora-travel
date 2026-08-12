import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deleteDestination } from "../actions";

export default async function DestinationsAdminPage() {
  const destinations = await prisma.destination.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Kelola Destinasi</h2>
        <div className="flex gap-4">
          <Link href="/admin/destinations/reorder" className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 border border-gray-300 transition">
            Ubah Urutan
          </Link>
          <Link href="/admin/destinations/add" className="bg-ocean text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            + Tambah Destinasi
          </Link>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {destinations.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                  Belum ada destinasi.
                </td>
              </tr>
            ) : (
              destinations.map((dest) => (
                <tr key={dest.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{dest.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{dest.location}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Rp {dest.price} Jt</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/destinations/edit/${dest.id}`} className="text-blue-600 hover:text-blue-900">
                        Edit
                      </Link>
                      <form action={deleteDestination} className="inline">
                        <input type="hidden" name="id" value={dest.id} />
                        <button type="submit" className="text-red-600 hover:text-red-900">Delete</button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

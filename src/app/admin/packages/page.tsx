import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { deletePackage } from "../actions";

export default async function PackagesAdminPage() {
  const packages = await prisma.package.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Kelola Paket Tour</h2>
        <div className="flex gap-4">
          <Link href="/admin/packages/reorder" className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 border border-gray-300 transition">
            Ubah Urutan
          </Link>
          <Link href="/admin/packages/add" className="bg-ocean text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            + Tambah Paket
          </Link>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Duration</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {packages.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-sm text-gray-500">
                  Belum ada paket tour.
                </td>
              </tr>
            ) : (
              packages.map((pkg) => (
                <tr key={pkg.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pkg.title}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Rp {pkg.price} Jt</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pkg.duration}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end gap-3">
                      <Link href={`/admin/packages/edit/${pkg.id}`} className="text-blue-600 hover:text-blue-900">
                        Edit
                      </Link>
                      <form action={deletePackage} className="inline">
                        <input type="hidden" name="id" value={pkg.id} />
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

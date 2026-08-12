import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  const destinationsCount = await prisma.destination.count();
  const packagesCount = await prisma.package.count();

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Destinasi</p>
            <h3 className="text-3xl font-bold text-dark">{destinationsCount}</h3>
          </div>
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500 mb-1">Total Paket Tour</p>
            <h3 className="text-3xl font-bold text-dark">{packagesCount}</h3>
          </div>
          <div className="w-12 h-12 bg-green-50 text-green-600 rounded-lg flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
          </div>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <h3 className="text-xl font-bold text-gray-800">Quick Actions</h3>
        <div className="flex gap-4">
          <Link href="/admin/destinations" className="bg-ocean text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
            Tambah Destinasi
          </Link>
          <Link href="/admin/packages" className="bg-white text-gray-800 border border-gray-300 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition">
            Kelola Paket
          </Link>
        </div>
      </div>
    </div>
  );
}

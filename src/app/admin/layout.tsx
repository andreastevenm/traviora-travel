import Link from "next/link";
import { ReactNode } from "react";
import { logoutAction } from "@/app/login/actions";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-dark text-white hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <Link href="/admin" className="font-heading text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-ocean"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
            Admin Traviora
          </Link>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
          <Link href="/admin" className="block px-4 py-3 rounded-md hover:bg-gray-800 transition-colors">
            Dashboard
          </Link>
          <Link href="/admin/destinations" className="block px-4 py-3 rounded-md hover:bg-gray-800 transition-colors">
            Kelola Destinasi
          </Link>
          <Link href="/admin/packages" className="block px-4 py-3 rounded-md hover:bg-gray-800 transition-colors">
            Kelola Paket Tour
          </Link>
          <div className="pt-8 mt-8 border-t border-gray-800">
            <a href="/api/auth/logout" target="_blank" rel="noopener noreferrer" className="block px-4 py-3 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
              &larr; Kembali ke Web
            </a>
            <form action={logoutAction}>
              <button type="submit" className="w-full text-left block px-4 py-3 mt-2 rounded-md text-red-400 hover:text-red-300 hover:bg-gray-800 transition-colors">
                Logout
              </button>
            </form>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold text-gray-800">Traviora Dashboard</h1>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-ocean text-white flex items-center justify-center font-bold">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}

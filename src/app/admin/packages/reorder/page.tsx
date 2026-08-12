import { prisma } from "@/lib/prisma";
import ReorderClient from "./ReorderClient";

export default async function ReorderPackagesPage() {
  const packages = await prisma.package.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Ubah Urutan Paket Tour</h2>
      </div>
      <p className="text-gray-600">
        Gunakan tombol naik/turun untuk mengatur posisi paket tour. Jangan lupa klik "Simpan" setelah selesai.
      </p>

      <ReorderClient initialItems={packages} />
    </div>
  );
}

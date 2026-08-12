import { prisma } from "@/lib/prisma";
import ReorderClient from "./ReorderClient";

export default async function ReorderDestinationsPage() {
  const destinations = await prisma.destination.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Ubah Urutan Destinasi</h2>
      </div>
      <p className="text-gray-600">
        Gunakan tombol naik/turun untuk mengatur posisi destinasi. Jangan lupa klik "Simpan" setelah selesai.
      </p>

      <ReorderClient initialItems={destinations} />
    </div>
  );
}

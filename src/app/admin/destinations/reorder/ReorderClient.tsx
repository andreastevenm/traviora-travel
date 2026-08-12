"use client";

import { useState } from "react";
import { reorderDestinations } from "../../actions";
import Link from "next/link";
import { useRouter } from "next/navigation";

type ItemType = {
  id: string;
  name: string;
  location: string;
};

export default function ReorderClient({ initialItems }: { initialItems: ItemType[] }) {
  const [items, setItems] = useState<ItemType[]>(initialItems);
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index - 1];
    newItems[index - 1] = temp;
    setItems(newItems);
  };

  const moveDown = (index: number) => {
    if (index === items.length - 1) return;
    const newItems = [...items];
    const temp = newItems[index];
    newItems[index] = newItems[index + 1];
    newItems[index + 1] = temp;
    setItems(newItems);
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const ids = items.map((item) => item.id);
      await reorderDestinations(ids);
      router.push("/admin/destinations");
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan urutan");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm p-6">
      <div className="space-y-3 mb-8">
        {items.map((item, index) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-lg">
            <div>
              <div className="font-semibold text-gray-800">{item.name}</div>
              <div className="text-sm text-gray-500">{item.location}</div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => moveUp(index)}
                disabled={index === 0}
                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500 transition-colors"
                title="Pindah ke Atas"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="m18 15-6-6-6 6"/></svg>
              </button>
              <button
                onClick={() => moveDown(index)}
                disabled={index === items.length - 1}
                className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-500 transition-colors"
                title="Pindah ke Bawah"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><path d="m6 9 6 6 6-6"/></svg>
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="text-center text-gray-500 py-8">Belum ada destinasi.</div>
        )}
      </div>

      <div className="flex justify-end gap-4 border-t pt-6">
        <Link
          href="/admin/destinations"
          className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
        >
          Kembali
        </Link>
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="bg-ocean text-white px-6 py-2 font-medium rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isSaving ? "Menyimpan..." : "Simpan"}
        </button>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Suspense } from "react";
import { createGear, deleteGear, getGears, updateGear } from "./actions";

async function GearList({ query }: { query?: string }) {
  const gears = await getGears(query);

  if (gears.length === 0) {
    return (
      <p className="text-sm text-gray-500">Data peralatan tidak ditemukan.</p>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-gray-600">
        Menampilkan {gears.length} peralatan
        {query ? ` untuk kata kunci "${query}"` : ""}
      </p>

      {gears.map((gear) => (
        <div key={gear.id} className="border p-4 rounded space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="bg-gray-100 text-gray-800 font-medium px-2.5 py-0.5 rounded border">
              {gear.category}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded font-medium ${
                gear.isAvailable
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {gear.isAvailable ? "Tersedia" : "Dipakai / Perbaikan"}
            </span>
          </div>

          {/* FORMULIR UPDATE */}
          <form action={updateGear} className="space-y-2">
            <input type="hidden" name="id" value={gear.id} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                name="name"
                defaultValue={gear.name}
                required
                className="border p-1.5 rounded text-sm font-semibold"
              />
              <select
                name="category"
                defaultValue={gear.category}
                className="border p-1.5 rounded text-xs bg-white"
              >
                <option value="Mikrofon">Mikrofon</option>
                <option value="Audio Interface">Audio Interface</option>
                <option value="Gitar & Bass">Gitar &amp; Bass</option>
                <option value="Keyboard & Synth">Keyboard &amp; Synth</option>
                <option value="Monitoring & Kabel">
                  Monitoring &amp; Kabel
                </option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-600">Stok:</span>
                <input
                  type="number"
                  name="stock"
                  defaultValue={gear.stock}
                  min={0}
                  className="w-24 border p-1.5 rounded text-xs"
                />
              </div>

              <label className="flex items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  name="isAvailable"
                  defaultChecked={gear.isAvailable}
                />
                <span>Siap Dipakai</span>
              </label>
            </div>

            <input
              name="notes"
              defaultValue={gear.notes || ""}
              placeholder="Catatan kondisi..."
              className="w-full border p-1.5 rounded text-xs"
            />

            <button
              type="submit"
              className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
            >
              Simpan Perubahan
            </button>
          </form>

          {/* FORMULIR DELETE */}
          <form action={deleteGear}>
            <input type="hidden" name="id" value={gear.id} />
            <button type="submit" className="text-red-600 text-xs underline">
              Hapus Peralatan
            </button>
          </form>
        </div>
      ))}
    </div>
  );
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;

  return (
    <main className="max-w-2xl mx-auto p-6 space-y-6">
      <header>
        <h1 className="text-xl font-bold">
          Inventaris Alat Musik &amp; Studio
        </h1>
        <p className="text-xs text-gray-500">
          Manajemen Peralatan Studio (Next.js + Prisma + Supabase)
        </p>
      </header>

      {/* FORMULIR PENCARIAN */}
      <form method="GET" className="flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q || ""}
          placeholder="Cari nama alat atau kategori (misal: Mic, Gitar)..."
          className="flex-1 border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-gray-800 text-white px-4 py-2 rounded text-sm"
        >
          Cari
        </button>
        {q && (
          <Link
            href="/"
            className="border px-3 py-2 rounded text-sm text-gray-600 flex items-center"
          >
            Reset
          </Link>
        )}
      </form>

      {/* FORMULIR CREATE */}
      <form action={createGear} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Peralatan Baru</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            name="name"
            placeholder="Nama alat (misal: Shure SM58)..."
            required
            className="border p-2 rounded text-sm"
          />
          <select
            name="category"
            defaultValue="Mikrofon"
            className="border p-2 rounded text-sm bg-white"
          >
            <option value="Mikrofon">Mikrofon</option>
            <option value="Audio Interface">Audio Interface</option>
            <option value="Gitar & Bass">Gitar &amp; Bass</option>
            <option value="Keyboard & Synth">Keyboard &amp; Synth</option>
            <option value="Monitoring & Kabel">Monitoring &amp; Kabel</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
          <div>
            <label className="block text-xs text-gray-600 mb-1">
              Jumlah Unit (Stok)
            </label>
            <input
              type="number"
              name="stock"
              defaultValue={1}
              min={0}
              required
              className="w-full border p-2 rounded text-sm"
            />
          </div>

          <label className="flex items-center gap-2 text-sm pt-4">
            <input
              type="checkbox"
              name="isAvailable"
              defaultChecked
              className="w-4 h-4"
            />
            <span>Siap Dipakai (Tersedia)</span>
          </label>
        </div>

        <input
          name="notes"
          placeholder="Catatan kondisi / lokasi penyimpanan (opsional)..."
          className="w-full border p-2 rounded text-sm"
        />

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan ke Inventaris
        </button>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm">Daftar Peralatan</h2>
        <Suspense
          key={q || "all"}
          fallback={
            <p className="text-sm text-gray-500">Memuat data peralatan...</p>
          }
        >
          <GearList query={q} />
        </Suspense>
      </section>
    </main>
  );
}

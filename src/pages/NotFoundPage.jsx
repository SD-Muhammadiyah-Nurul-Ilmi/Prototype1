import { Compass } from 'lucide-react';
import Button from '../components/Button';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-5 py-20 text-center sm:px-6 lg:py-24">
      <div className="organic-blob flex h-28 w-28 items-center justify-center bg-[#D9EFC2] text-[#14683B] soft-shadow">
        <Compass className="h-12 w-12" />
      </div>

      <p className="mt-6 text-sm font-extrabold uppercase tracking-widest text-[#2E9E5B]">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#0B3D24] sm:text-4xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#1F2A24]/80 sm:text-base">
        Maaf, halaman yang kamu tuju tidak tersedia atau mungkin telah dipindahkan.
      </p>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button to="/" variant="primary" size="lg">
          Kembali ke Beranda
        </Button>
        <Button to="/kontak" variant="outline" size="lg">
          Hubungi Sekolah
        </Button>
      </div>
    </section>
  );
}

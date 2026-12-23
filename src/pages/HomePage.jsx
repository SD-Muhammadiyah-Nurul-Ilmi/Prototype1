import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, UserRound } from 'lucide-react';
import Button from '../components/Button';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import { useSite } from '../components/SiteProvider';
import { getExtracurriculars } from '../services/academicService';
import { getNewsList } from '../services/contentService';
import { displayOrSoon, formatDateId, isEmptyValue } from '../utils/helpers';

export default function HomePage() {
  const { siteInfo } = useSite();
  const [ekskul, setEkskul] = useState([]);
  const [ekskulStatus, setEkskulStatus] = useState('loading');
  const [news, setNews] = useState([]);
  const [newsStatus, setNewsStatus] = useState('loading');

  const loadEkskul = useCallback(async () => {
    setEkskulStatus('loading');
    try {
      const data = await getExtracurriculars();
      setEkskul(Array.isArray(data) ? data : []);
      setEkskulStatus('success');
    } catch {
      setEkskulStatus('error');
    }
  }, []);

  const loadNews = useCallback(async () => {
    setNewsStatus('loading');
    try {
      const data = await getNewsList();
      setNews(Array.isArray(data) ? data.slice(0, 2) : []);
      setNewsStatus('success');
    } catch {
      setNewsStatus('error');
    }
  }, []);

  useEffect(() => {
    loadEkskul();
    loadNews();
  }, [loadEkskul, loadNews]);

  const sambutan = siteInfo?.profil?.sambutanKepalaSekolah;

  const calistung = useMemo(
    () =>
      ekskul.find((item) => item.id === 'calistung' || item.unggulan) || {
        nama: 'Calistung',
        deskripsi:
          'Program unggulan SD Muhammadiyah Nurul Ilmi untuk mendampingi siswa menguasai kemampuan membaca, menulis, dan berhitung.',
      },
    [ekskul]
  );

  const otherEkskul = useMemo(
    () =>
      ekskul.filter(
        (item) => item.id !== calistung.id && item.nama !== calistung.nama
      ),
    [ekskul, calistung]
  );

  const heroPhoto = siteInfo?.fotoGedung || siteInfo?.fotoHero || null;

  return (
    <div className="divide-y divide-[#14683B]/10">
      {/* 1. Hero: Teks ringkas + tempat foto asli gedung/kegiatan */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-12 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#14683B]">
              {siteInfo.kecamatan}
            </p>
            <h1 className="mt-2.5 text-[32px] font-extrabold leading-[1.18] tracking-tight text-[#0B3D24] sm:text-[42px] lg:text-[48px]">
              {siteInfo.taglineHero}
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#1F2A24]/85 sm:text-[16px]">
              {siteInfo.deskripsiHero}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button to="/ppdb" variant="primary" size="md" className="rounded-lg">
                Daftar PPDB
              </Button>
              <Button to="/profil" variant="outline" size="md" className="rounded-lg">
                Profil Sekolah
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-[#14683B]/15 bg-white">
            {heroPhoto ? (
              <img
                src={heroPhoto}
                alt={`Gedung dan kegiatan ${siteInfo.nama}`}
                className="aspect-[16/10] w-full object-cover"
              />
            ) : (
              <PhotoPlaceholder
                variant="gedung"
                title="Foto Gedung atau Kegiatan Sekolah"
                caption={`${siteInfo.nama} · ${siteInfo.kecamatan}`}
              />
            )}
          </div>
        </div>

        {/* 2. Satu baris fakta ringkas */}
        <dl className="mt-10 grid grid-cols-1 divide-y divide-[#14683B]/12 border-y border-[#14683B]/15 py-3 text-sm sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center justify-between py-2 sm:justify-start sm:gap-3 sm:px-4 sm:first:pl-0">
            <dt className="text-[#1F2A24]/70">Tahun Berdiri</dt>
            <dd className="font-extrabold text-[#0B3D24]">{siteInfo.tahunBerdiri}</dd>
          </div>
          <div className="flex items-center justify-between py-2 sm:justify-start sm:gap-3 sm:px-4">
            <dt className="text-[#1F2A24]/70">Akreditasi</dt>
            <dd className="font-extrabold text-[#0B3D24]">{siteInfo.akreditasi}</dd>
          </div>
          <div className="flex items-center justify-between py-2 sm:justify-start sm:gap-3 sm:px-4">
            <dt className="text-[#1F2A24]/70">NPSN</dt>
            <dd className="font-extrabold text-[#0B3D24]">{siteInfo.npsn}</dd>
          </div>
        </dl>
      </section>

      {/* 3. Sambutan Kepala Sekolah */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[auto_1fr] md:items-start md:gap-8">
          <div className="shrink-0">
            {sambutan?.foto ? (
              <img
                src={sambutan.foto}
                alt={displayOrSoon(sambutan.nama, 'Kepala Sekolah')}
                className="aspect-[4/5] w-40 rounded-xl border border-[#14683B]/15 object-cover object-top sm:w-48 md:w-56"
              />
            ) : (
              <div className="flex aspect-[4/5] w-40 items-center justify-center rounded-xl border border-[#14683B]/15 bg-[#EAF4DE] text-[#14683B] sm:w-48 md:w-56">
                <UserRound className="h-14 w-14" aria-hidden="true" />
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-4 w-1 rounded-full bg-[#F2B81F]" aria-hidden="true" />
              <h2 className="text-xl font-extrabold text-[#0B3D24] sm:text-2xl">
                Sambutan Kepala Sekolah
              </h2>
            </div>
            <p className="mt-3 max-w-3xl whitespace-pre-line text-sm leading-relaxed text-[#1F2A24]/85 sm:text-[15px]">
              {isEmptyValue(sambutan?.pesan) ? 'Segera hadir' : sambutan.pesan}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#14683B]/10 pt-3">
              <p className="text-xs font-bold text-[#14683B]">
                {!isEmptyValue(sambutan?.nama) ? `${sambutan.nama} · ` : ''}
                {displayOrSoon(sambutan?.jabatan, 'Kepala Sekolah')}
              </p>
              <Link
                to="/profil"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B] hover:text-[#0B3D24] hover:underline"
              >
                <span>Profil sekolah</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Calistung (Unggulan) & Daftar Ekskul Lain */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-[#14683B]/15 bg-white md:grid-cols-[0.95fr_1.05fr]">
          <div className="border-b border-[#14683B]/10 md:border-b-0 md:border-r">
            {calistung.foto ? (
              <img
                src={calistung.foto}
                alt="Kegiatan Calistung"
                className="h-full min-h-[220px] w-full object-cover"
              />
            ) : (
              <PhotoPlaceholder
                variant="kegiatan"
                title="Foto Kegiatan Calistung"
                caption="Membaca, menulis, dan berhitung"
                className="h-full min-h-[220px]"
              />
            )}
          </div>

          <div className="flex flex-col justify-center p-6 sm:p-8">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#F2B81F]" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-[#14683B]">
                Kegiatan Unggulan
              </p>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-[#0B3D24]">
              {calistung.nama}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#1F2A24]/85 sm:text-[15px]">
              {displayOrSoon(calistung.deskripsi)}
            </p>
            <div className="mt-5">
              <Link
                to="/ekstrakurikuler"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B] hover:text-[#0B3D24] hover:underline"
              >
                <span>Lihat detail ekstrakurikuler</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Ekskul lain: daftar sederhana tanpa pengulangan */}
        {ekskulStatus === 'success' && otherEkskul.length > 0 && (
          <div className="mt-8">
            <h3 className="text-base font-extrabold text-[#0B3D24]">
              Ekstrakurikuler Lainnya
            </h3>
            <ul className="mt-3 grid grid-cols-1 divide-y divide-[#14683B]/10 border-y border-[#14683B]/12 sm:grid-cols-2 sm:gap-x-8 md:grid-cols-3">
              {otherEkskul.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between py-3 text-sm"
                >
                  <span className="font-bold text-[#0B3D24]">{item.nama}</span>
                  {!isEmptyValue(item.kategori) && (
                    <span className="text-xs text-[#1F2A24]/65">{item.kategori}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* 5. Dokumentasi Gedung, Kegiatan & Fasilitas */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-extrabold text-[#0B3D24] sm:text-2xl">
              Dokumentasi Sekolah
            </h2>
            <p className="mt-1 text-sm text-[#1F2A24]/75">
              Ruang untuk foto gedung, kegiatan siswa, dan fasilitas belajar.
            </p>
          </div>
          <Link
            to="/galeri"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B] hover:text-[#0B3D24] hover:underline"
          >
            <span>Buka galeri</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          <Link
            to="/profil"
            className="group block overflow-hidden rounded-xl border border-[#14683B]/15 bg-white transition-colors hover:border-[#14683B]/40"
          >
            {heroPhoto ? (
              <img
                src={heroPhoto}
                alt={`Gedung ${siteInfo.nama}`}
                className="h-44 w-full object-cover"
              />
            ) : (
              <PhotoPlaceholder variant="gedung" compact />
            )}
            <div className="border-t border-[#14683B]/10 p-4">
              <h3 className="text-sm font-extrabold text-[#0B3D24] group-hover:text-[#14683B]">
                Gedung Sekolah
              </h3>
              <p className="mt-0.5 text-xs text-[#1F2A24]/70">
                Profil & alamat sekolah
              </p>
            </div>
          </Link>

          <Link
            to="/galeri"
            className="group block overflow-hidden rounded-xl border border-[#14683B]/15 bg-white transition-colors hover:border-[#14683B]/40"
          >
            <PhotoPlaceholder variant="kegiatan" compact />
            <div className="border-t border-[#14683B]/10 p-4">
              <h3 className="text-sm font-extrabold text-[#0B3D24] group-hover:text-[#14683B]">
                Kegiatan Siswa
              </h3>
              <p className="mt-0.5 text-xs text-[#1F2A24]/70">
                Dokumentasi belajar & ekskul
              </p>
            </div>
          </Link>

          <Link
            to="/fasilitas"
            className="group block overflow-hidden rounded-xl border border-[#14683B]/15 bg-white transition-colors hover:border-[#14683B]/40"
          >
            <PhotoPlaceholder variant="fasilitas" compact />
            <div className="border-t border-[#14683B]/10 p-4">
              <h3 className="text-sm font-extrabold text-[#0B3D24] group-hover:text-[#14683B]">
                Fasilitas Sekolah
              </h3>
              <p className="mt-0.5 text-xs text-[#1F2A24]/70">
                Sarana & prasarana belajar
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* 6. Berita Terbaru: hanya tampil jika sudah ada berita */}
      {newsStatus === 'success' && news.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-xl font-extrabold text-[#0B3D24] sm:text-2xl">
              Berita Terbaru
            </h2>
            <Link
              to="/berita"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B] hover:text-[#0B3D24] hover:underline"
            >
              <span>Semua berita</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.slug}`}
                className="flex flex-col justify-between rounded-xl border border-[#14683B]/15 bg-white p-5 transition-colors hover:border-[#14683B]/40"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#1F2A24]/65">
                    <span className="font-bold text-[#14683B]">{item.kategori}</span>
                    {!isEmptyValue(item.tanggal) && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {formatDateId(item.tanggal)}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-lg font-extrabold text-[#0B3D24]">
                    {item.judul}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1F2A24]/80">
                    {item.ringkasan}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B]">
                  Baca selengkapnya
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 7. Ajakan PPDB: judul "Pendaftaran Siswa Baru", tanpa lingkaran dekorasi */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-[#14683B]/20 bg-[#D9EFC2]/55 px-6 py-8 sm:px-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5">
                <span className="h-4 w-1 rounded-full bg-[#F2B81F]" aria-hidden="true" />
                <h2 className="text-2xl font-extrabold text-[#0B3D24] sm:text-3xl">
                  Pendaftaran Siswa Baru
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1F2A24]/85 sm:text-[15px]">
                Informasi pendaftaran, persyaratan, dan formulir awal tersedia di halaman PPDB.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/ppdb" variant="primary" size="md" className="rounded-lg">
                Daftar PPDB
              </Button>
              <Button to="/kontak" variant="outline" size="md" className="rounded-lg">
                Kontak Sekolah
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

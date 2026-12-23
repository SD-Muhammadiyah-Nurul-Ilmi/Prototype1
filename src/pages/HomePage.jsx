import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Sparkles } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import SchoolIllustration from '../components/SchoolIllustration';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { useSite } from '../components/SiteProvider';
import { getExtracurriculars } from '../services/academicService';
import { getNewsList } from '../services/contentService';
import { getPpdbInfo } from '../services/ppdbService';
import { formatDateId, isEmptyValue } from '../utils/helpers';

export default function HomePage() {
  const { siteInfo } = useSite();
  const [ekskul, setEkskul] = useState([]);
  const [ekskulStatus, setEkskulStatus] = useState('loading');
  const [news, setNews] = useState([]);
  const [newsStatus, setNewsStatus] = useState('loading');
  const [ppdbInfo, setPpdbInfo] = useState(null);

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
    getPpdbInfo().then(setPpdbInfo).catch(() => {});
  }, [loadEkskul, loadNews]);

  return (
    <div>
      {/* Hero Section (Faithful to attached screenshot) */}
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pt-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
          <div className="max-w-xl">
            <h1 className="font-hero text-[38px] leading-[1.24] text-[#14683B] sm:text-[50px] lg:text-[58px]">
              {siteInfo.taglineHero}
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#1F2A24] sm:text-[17px]">
              {siteInfo.deskripsiHero}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Button to="/ppdb" variant="primary" size="lg">
                Daftar PPDB
              </Button>
              <Button to="/profil" variant="outline" size="lg">
                Kenali Sekolah
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[420px] lg:max-w-[500px] lg:justify-self-end">
            <SchoolIllustration />
          </div>
        </div>

        {/* 3 Signature Highlight Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-3">
          <Link
            to="/ekstrakurikuler"
            className="block h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14683B]/30 rounded-[20px]"
          >
            <Card variant="primary" hover className="h-full">
              <h2 className="text-[19px] font-extrabold text-white">Ekstrakurikuler</h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-white/92">
                {ekskul.length > 0
                  ? ekskul
                      .map((e) => (e.nama === 'Hizbul Wathan' ? 'HW' : e.nama))
                      .join(', ')
                  : 'Tahfidz, Kaligrafi, Menari, Calistung, Bahasa Inggris, Tapak Suci, HW'}
              </p>
            </Card>
          </Link>

          <Link
            to="/profil"
            className="block h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2E9E5B]/30 rounded-[20px]"
          >
            <Card variant="soft" hover className="h-full">
              <h2 className="text-[19px] font-extrabold text-[#0B3D24]">Sekilas Sekolah</h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#1F2A24]/90">
                Berdiri {siteInfo.tahunBerdiri} · Akreditasi {siteInfo.akreditasi} · NPSN {siteInfo.npsn}
              </p>
            </Card>
          </Link>

          <Link
            to="/kontak"
            className="block h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14683B]/20 rounded-[20px]"
          >
            <Card variant="white" hover className="h-full">
              <h2 className="text-[19px] font-extrabold text-[#0B3D24]">Ikuti Kami</h2>
              <p className="mt-2.5 text-[14px] leading-relaxed text-[#1F2A24]/90">
                Instagram, TikTok, YouTube: {siteInfo.sosialMedia?.instagram}
                <br />
                Facebook: {siteInfo.sosialMedia?.facebook}
              </p>
            </Card>
          </Link>
        </div>
      </section>

      {/* Ekstrakurikuler Pilihan */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9EFC2] px-3.5 py-1 text-xs font-bold text-[#0B3D24]">
              <Sparkles className="h-3.5 w-3.5 text-[#14683B]" />
              Wadah Bakat & Minat
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold text-[#0B3D24] sm:text-3xl">
              Program Ekstrakurikuler
            </h2>
            <p className="mt-1.5 max-w-xl text-sm text-[#1F2A24]/80 sm:text-[15px]">
              Beragam kegiatan untuk menumbuhkan akhlak, kreativitas, dan kemandirian siswa sejak dini.
            </p>
          </div>
          <Button to="/ekstrakurikuler" variant="outline" size="sm" className="self-start sm:self-auto">
            Lihat Semua
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6">
          {ekskulStatus === 'loading' && (
            <LoadingState message="Memuat daftar ekstrakurikuler..." />
          )}
          {ekskulStatus === 'error' && (
            <ErrorState message="Daftar ekstrakurikuler gagal dimuat." onRetry={loadEkskul} />
          )}
          {ekskulStatus === 'success' && ekskul.length === 0 && (
            <EmptyState
              title="Informasi ekstrakurikuler segera hadir"
              message="Daftar kegiatan ekstrakurikuler sedang disiapkan."
            />
          )}
          {ekskulStatus === 'success' && ekskul.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {ekskul.map((item) => (
                <Link
                  key={item.id}
                  to="/ekstrakurikuler"
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform duration-150 hover:-translate-y-0.5 ${
                    item.unggulan
                      ? 'bg-[#14683B] text-white soft-shadow'
                      : 'bg-white text-[#0B3D24] border border-[#14683B]/15 hover:bg-[#D9EFC2]/60'
                  }`}
                >
                  <span>{item.nama}</span>
                  {item.unggulan && (
                    <span className="rounded-full bg-[#F2B81F] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1F2A24]">
                      Unggulan
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Berita & Pengumuman Terbaru */}
      <section className="mx-auto max-w-6xl px-5 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D9EFC2] px-3.5 py-1 text-xs font-bold text-[#0B3D24]">
              <BookOpen className="h-3.5 w-3.5 text-[#14683B]" />
              Kabar Sekolah
            </span>
            <h2 className="mt-2.5 text-2xl font-extrabold text-[#0B3D24] sm:text-3xl">
              Berita Terbaru
            </h2>
          </div>
          <Button to="/berita" variant="outline" size="sm" className="self-start sm:self-auto">
            Semua Berita
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-6">
          {newsStatus === 'loading' && <LoadingState message="Memuat kabar terbaru..." />}
          {newsStatus === 'error' && (
            <ErrorState message="Berita terbaru gagal dimuat." onRetry={loadNews} />
          )}
          {newsStatus === 'success' && news.length === 0 && (
            <EmptyState
              title="Berita segera hadir"
              message="Pengumuman dan liputan kegiatan sekolah akan tampil di sini."
            />
          )}
          {newsStatus === 'success' && news.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {news.map((item) => (
                <Link
                  key={item.id}
                  to={`/berita/${item.slug}`}
                  className="block h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14683B]/25 rounded-[20px]"
                >
                  <Card variant="white" hover className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="rounded-full bg-[#D9EFC2] px-3 py-1 text-[#0B3D24]">
                          {item.kategori}
                        </span>
                        {!isEmptyValue(item.tanggal) && (
                          <span className="inline-flex items-center gap-1 text-[#1F2A24]/65">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDateId(item.tanggal)}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 text-lg font-extrabold text-[#0B3D24]">
                        {item.judul}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#1F2A24]/80">
                        {item.ringkasan}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B]">
                      Baca selengkapnya
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Ajakan PPDB / Kontak */}
      <section className="mx-auto max-w-6xl px-5 pb-4 pt-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[20px] bg-[#D9EFC2] px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[#2E9E5B]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 right-24 h-28 w-28 rounded-full bg-[#F2B81F]/35"
          />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <span className="inline-flex items-center rounded-full bg-white/80 px-3.5 py-1 text-xs font-bold text-[#14683B]">
                {!isEmptyValue(ppdbInfo?.tahunAjaran)
                  ? `PPDB / SPMB · Tahun Ajaran ${ppdbInfo.tahunAjaran}`
                  : 'PPDB / SPMB · Informasi segera hadir'}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0B3D24] sm:text-3xl">
                Tertarik Bergabung Bersama Kami?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1F2A24]/85 sm:text-[15px]">
                Kunjungi halaman PPDB/SPMB untuk melihat informasi pendaftaran serta mengisi formulir awal, atau hubungi kami melalui halaman Kontak.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/ppdb" variant="primary" size="lg">
                Info & Formulir PPDB
              </Button>
              <Button to="/kontak" variant="outline" size="lg">
                Hubungi Kami
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

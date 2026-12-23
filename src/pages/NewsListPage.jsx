import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Newspaper, Search } from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getNewsList } from '../services/contentService';
import { formatDateId, isEmptyValue } from '../utils/helpers';

export default function NewsListPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getNewsList();
      setItems(Array.isArray(data) ? data : []);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((item) => item.kategori).filter(Boolean)));
    return ['Semua', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    const lower = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchCat = activeCategory === 'Semua' || item.kategori === activeCategory;
      const matchQuery =
        !lower ||
        item.judul?.toLowerCase().includes(lower) ||
        item.ringkasan?.toLowerCase().includes(lower);
      return matchCat && matchQuery;
    });
  }, [items, activeCategory, query]);

  return (
    <div>
      <OrganicPageHeader
        title="Berita & Pengumuman"
        subtitle="Informasi terbaru seputar kegiatan, pengumuman, dan kabar sekolah."
        breadcrumbs={[{ label: 'Berita' }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        {items.length > 0 && (
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                    activeCategory === cat
                      ? 'bg-[#14683B] text-white'
                      : 'bg-white text-[#1F2A24] border border-[#14683B]/15 hover:bg-[#D9EFC2]/60'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#14683B]/70" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari berita..."
                aria-label="Cari berita"
                className="w-full rounded-full border border-[#14683B]/20 bg-white py-2.5 pl-10 pr-4 text-sm text-[#1F2A24] placeholder:text-[#1F2A24]/45 focus:border-[#14683B] focus:outline-none focus:ring-4 focus:ring-[#14683B]/15"
              />
            </div>
          </div>
        )}

        {status === 'loading' && <LoadingState message="Memuat daftar berita..." />}
        {status === 'error' && (
          <ErrorState message="Daftar berita gagal dimuat." onRetry={loadData} />
        )}
        {status === 'success' && filtered.length === 0 && (
          <EmptyState
            title={items.length === 0 ? 'Berita segera hadir' : 'Berita tidak ditemukan'}
            message={
              items.length === 0
                ? 'Pengumuman dan kabar kegiatan sekolah akan ditampilkan di sini.'
                : 'Tidak ada berita yang sesuai dengan pencarian atau filter saat ini.'
            }
            actionLabel={query || activeCategory !== 'Semua' ? 'Reset Filter' : undefined}
            onAction={() => {
              setQuery('');
              setActiveCategory('Semua');
            }}
          />
        )}

        {status === 'success' && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <Link
                key={item.id}
                to={`/berita/${item.slug}`}
                className="block h-full rounded-[20px] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14683B]/25"
              >
                <Card hover className="flex h-full flex-col overflow-hidden p-0">
                  {item.gambar ? (
                    <img
                      src={item.gambar}
                      alt={item.judul}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-44 flex-col items-center justify-center gap-2 bg-[#D9EFC2]/70 text-[#14683B]">
                      <Newspaper className="h-10 w-10" />
                      <span className="text-xs font-bold">Gambar segera hadir</span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                        <span className="rounded-full bg-[#D9EFC2] px-3 py-0.5 text-[#0B3D24]">
                          {item.kategori}
                        </span>
                        {!isEmptyValue(item.tanggal) && (
                          <span className="inline-flex items-center gap-1 text-[#1F2A24]/65">
                            <Calendar className="h-3.5 w-3.5" />
                            {formatDateId(item.tanggal)}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-3 text-lg font-extrabold text-[#0B3D24]">
                        {item.judul}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[#1F2A24]/80">
                        {item.ringkasan}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#14683B]">
                      Baca selengkapnya
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

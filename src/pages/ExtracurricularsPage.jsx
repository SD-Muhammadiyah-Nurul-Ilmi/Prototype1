import { useCallback, useEffect, useMemo, useState } from 'react';
import { CalendarClock, MapPin, Star, User } from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getExtracurriculars } from '../services/academicService';
import { displayOrSoon, isEmptyValue } from '../utils/helpers';

export default function ExtracurricularsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getExtracurriculars();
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
    if (activeCategory === 'Semua') return items;
    return items.filter((item) => item.kategori === activeCategory);
  }, [items, activeCategory]);

  return (
    <div>
      <OrganicPageHeader
        title="Ekstrakurikuler"
        subtitle="Daftar kegiatan pengembangan bakat, minat, dan karakter siswa SD Muhammadiyah Nurul Ilmi Karangdowo."
        badge="Unggulan: Calistung"
        breadcrumbs={[{ label: 'Akademik' }, { label: 'Ekstrakurikuler' }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        {categories.length > 2 && (
          <div className="mb-6 flex flex-wrap gap-2">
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
        )}

        {status === 'loading' && (
          <LoadingState message="Memuat daftar ekstrakurikuler..." />
        )}
        {status === 'error' && (
          <ErrorState
            message="Daftar ekstrakurikuler gagal dimuat."
            onRetry={loadData}
          />
        )}
        {status === 'success' && filtered.length === 0 && (
          <EmptyState
            title="Belum ada ekstrakurikuler"
            message="Belum ada kegiatan yang sesuai dengan filter ini."
            actionLabel={activeCategory !== 'Semua' ? 'Tampilkan Semua' : undefined}
            onAction={activeCategory !== 'Semua' ? () => setActiveCategory('Semua') : undefined}
          />
        )}

        {status === 'success' && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const hasDetails =
                !isEmptyValue(item.jadwal) ||
                !isEmptyValue(item.pembina) ||
                !isEmptyValue(item.tempat);

              return (
                <Card
                  key={item.id}
                  variant={item.unggulan ? 'primary' : 'white'}
                  hover
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          item.unggulan
                            ? 'bg-white/15 text-white'
                            : 'bg-[#D9EFC2] text-[#0B3D24]'
                        }`}
                      >
                        {displayOrSoon(item.kategori, 'Kegiatan')}
                      </span>
                      {item.unggulan && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F2B81F] px-3 py-1 text-xs font-extrabold text-[#1F2A24]">
                          <Star className="h-3 w-3" />
                          Unggulan
                        </span>
                      )}
                    </div>

                    <h2
                      className={`mt-4 text-xl font-extrabold ${
                        item.unggulan ? 'text-white' : 'text-[#0B3D24]'
                      }`}
                    >
                      {item.nama}
                    </h2>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        item.unggulan ? 'text-white/90' : 'text-[#1F2A24]/80'
                      }`}
                    >
                      {displayOrSoon(item.deskripsi, 'Keterangan kegiatan segera hadir.')}
                    </p>
                  </div>

                  {hasDetails && (
                    <dl
                      className={`mt-5 space-y-2 border-t pt-4 text-xs ${
                        item.unggulan
                          ? 'border-white/20 text-[#D9EFC2]'
                          : 'border-[#14683B]/10 text-[#1F2A24]/75'
                      }`}
                    >
                      {!isEmptyValue(item.jadwal) && (
                        <div className="flex items-center gap-2">
                          <CalendarClock className="h-3.5 w-3.5 shrink-0" />
                          <dt className="font-bold">Jadwal:</dt>
                          <dd>{item.jadwal}</dd>
                        </div>
                      )}
                      {!isEmptyValue(item.pembina) && (
                        <div className="flex items-center gap-2">
                          <User className="h-3.5 w-3.5 shrink-0" />
                          <dt className="font-bold">Pembina:</dt>
                          <dd>{item.pembina}</dd>
                        </div>
                      )}
                      {!isEmptyValue(item.tempat) && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <dt className="font-bold">Tempat:</dt>
                          <dd>{item.tempat}</dd>
                        </div>
                      )}
                    </dl>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

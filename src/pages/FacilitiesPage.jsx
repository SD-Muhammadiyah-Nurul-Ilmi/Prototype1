import { useCallback, useEffect, useMemo, useState } from 'react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getFacilities } from '../services/schoolService';
import { displayOrSoon, isEmptyValue } from '../utils/helpers';

export default function FacilitiesPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getFacilities();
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
        title="Fasilitas Sekolah"
        subtitle="Sarana dan prasarana pendukung kegiatan belajar, ibadah, dan pengembangan siswa."
        breadcrumbs={[
          { label: 'Profil', to: '/profil' },
          { label: 'Fasilitas' },
        ]}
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

        {status === 'loading' && <LoadingState message="Memuat daftar fasilitas..." />}
        {status === 'error' && (
          <ErrorState message="Daftar fasilitas gagal dimuat." onRetry={loadData} />
        )}
        {status === 'success' && filtered.length === 0 && (
          <div className="space-y-6">
            <EmptyState
              title="Informasi fasilitas segera hadir"
              message="Dokumentasi sarana dan prasarana sekolah sedang disiapkan."
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="overflow-hidden p-0">
                <PhotoPlaceholder variant="gedung" compact />
              </Card>
              <Card className="overflow-hidden p-0">
                <PhotoPlaceholder variant="fasilitas" compact />
              </Card>
              <Card className="overflow-hidden p-0">
                <PhotoPlaceholder variant="kegiatan" compact />
              </Card>
            </div>
          </div>
        )}

        {status === 'success' && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <Card key={item.id} hover className="overflow-hidden p-0">
                {item.foto ? (
                  <img
                    src={item.foto}
                    alt={displayOrSoon(item.nama, 'Fasilitas')}
                    className="h-44 w-full object-cover"
                  />
                ) : (
                  <PhotoPlaceholder variant="fasilitas" compact />
                )}

                <div className="p-6">
                  {!isEmptyValue(item.kategori) && (
                    <span className="inline-flex rounded-full bg-[#F4F9EC] px-3 py-1 text-xs font-bold text-[#14683B]">
                      {item.kategori}
                    </span>
                  )}
                  <h2 className="mt-3 text-lg font-extrabold text-[#0B3D24]">
                    {displayOrSoon(item.nama)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#1F2A24]/80">
                    {displayOrSoon(item.deskripsi, 'Deskripsi segera hadir.')}
                  </p>
                  {!isEmptyValue(item.kondisi) && (
                    <p className="mt-3 text-xs font-semibold text-[#1F2A24]/65">
                      Kondisi: {item.kondisi}
                    </p>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Trophy } from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getAchievements } from '../services/academicService';
import { displayOrSoon, isEmptyValue } from '../utils/helpers';

const filters = ['Semua', 'Akademik', 'Non-Akademik'];

export default function AchievementsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [activeFilter, setActiveFilter] = useState('Semua');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getAchievements();
      setItems(Array.isArray(data) ? data : []);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filtered = useMemo(() => {
    if (activeFilter === 'Semua') return items;
    return items.filter((item) => item.kategori === activeFilter);
  }, [items, activeFilter]);

  return (
    <div>
      <OrganicPageHeader
        title="Prestasi"
        subtitle="Catatan capaian akademik maupun non-akademik siswa SD Muhammadiyah Nurul Ilmi Karangdowo."
        breadcrumbs={[{ label: 'Akademik' }, { label: 'Prestasi' }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        {items.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-colors cursor-pointer sm:text-sm ${
                  activeFilter === filter
                    ? 'bg-[#14683B] text-white'
                    : 'bg-white text-[#1F2A24] border border-[#14683B]/15 hover:bg-[#D9EFC2]/60'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}

        {status === 'loading' && <LoadingState message="Memuat daftar prestasi..." />}
        {status === 'error' && (
          <ErrorState message="Data prestasi gagal dimuat." onRetry={loadData} />
        )}
        {status === 'success' && filtered.length === 0 && (
          <EmptyState
            title="Data prestasi segera hadir"
            message="Capaian dan prestasi siswa akan ditampilkan di sini."
          />
        )}

        {status === 'success' && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((item) => (
              <Card key={item.id} hover className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F2B81F]/25 text-[#0B3D24]">
                  <Trophy className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-full bg-[#D9EFC2] px-3 py-0.5 text-[#0B3D24]">
                      {item.kategori}
                    </span>
                    {!isEmptyValue(item.tahun) && (
                      <span className="text-[#1F2A24]/65">Tahun: {item.tahun}</span>
                    )}
                  </div>
                  <h2 className="mt-2 text-lg font-extrabold text-[#0B3D24]">
                    {displayOrSoon(item.judul)}
                  </h2>
                  {(!isEmptyValue(item.tingkat) || !isEmptyValue(item.peserta)) && (
                    <p className="mt-1.5 text-sm text-[#1F2A24]/80">
                      {!isEmptyValue(item.tingkat) ? `Tingkat: ${item.tingkat}` : ''}
                      {!isEmptyValue(item.tingkat) && !isEmptyValue(item.peserta) ? ' · ' : ''}
                      {!isEmptyValue(item.peserta) ? `Peserta: ${item.peserta}` : ''}
                    </p>
                  )}
                  {!isEmptyValue(item.penyelenggara) && (
                    <p className="mt-1 text-xs text-[#1F2A24]/65">
                      Penyelenggara: {item.penyelenggara}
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

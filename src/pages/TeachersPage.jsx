import { useCallback, useEffect, useMemo, useState } from 'react';
import { UserRound } from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getTeachers } from '../services/schoolService';
import { displayOrSoon, isEmptyValue } from '../utils/helpers';

const filters = ['Semua', 'Pimpinan', 'Guru', 'Staf'];

export default function TeachersPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [activeFilter, setActiveFilter] = useState('Semua');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getTeachers();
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
    return items.filter((item) => item.kelompok === activeFilter);
  }, [items, activeFilter]);

  return (
    <div>
      <OrganicPageHeader
        title="Guru dan Staf"
        subtitle="Daftar pendidik dan tenaga kependidikan SD Muhammadiyah Nurul Ilmi Karangdowo."
        breadcrumbs={[
          { label: 'Profil', to: '/profil' },
          { label: 'Guru dan Staf' },
        ]}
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

        {status === 'loading' && <LoadingState message="Memuat data guru dan staf..." />}
        {status === 'error' && (
          <ErrorState message="Data guru dan staf gagal dimuat." onRetry={loadData} />
        )}
        {status === 'success' && filtered.length === 0 && (
          <EmptyState
            title="Data guru dan staf segera hadir"
            message="Profil pendidik dan tenaga kependidikan akan ditampilkan di sini."
            actionLabel={activeFilter !== 'Semua' ? 'Tampilkan Semua' : undefined}
            onAction={activeFilter !== 'Semua' ? () => setActiveFilter('Semua') : undefined}
          />
        )}

        {status === 'success' && filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((person) => (
              <Card key={person.id} hover className="flex flex-col items-center text-center">
                {person.foto ? (
                  <img
                    src={person.foto}
                    alt={displayOrSoon(person.nama, 'Pendidik')}
                    className="h-24 w-24 rounded-full object-cover border-4 border-[#D9EFC2]"
                  />
                ) : (
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#D9EFC2] text-[#14683B]">
                    <UserRound className="h-11 w-11" />
                  </div>
                )}

                <span className="mt-4 inline-flex rounded-full bg-[#F4F9EC] px-3 py-1 text-[11px] font-bold text-[#14683B]">
                  {person.kelompok}
                </span>
                <h2 className="mt-2.5 text-base font-extrabold text-[#0B3D24]">
                  {displayOrSoon(person.nama)}
                </h2>
                <p className="mt-1 text-sm font-semibold text-[#1F2A24]/80">
                  {displayOrSoon(person.jabatan)}
                </p>
                {!isEmptyValue(person.bidang) && (
                  <p className="mt-1 text-xs text-[#1F2A24]/65">Bidang: {person.bidang}</p>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Download, FileText } from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getDownloads } from '../services/contentService';
import { formatDateId, isEmptyValue } from '../utils/helpers';

export default function DownloadsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [notice, setNotice] = useState('');

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getDownloads();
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
        title="Unduhan"
        subtitle="Kumpulan dokumen resmi, formulir, dan panduan akademik sekolah yang dapat diunduh."
        breadcrumbs={[{ label: 'Akademik' }, { label: 'Unduhan' }]}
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

        {notice && (
          <div
            role="status"
            className="mb-6 rounded-[18px] border border-[#F2B81F]/60 bg-[#F2B81F]/20 px-5 py-3.5 text-sm font-semibold text-[#0B3D24]"
          >
            {notice}
          </div>
        )}

        {status === 'loading' && <LoadingState message="Memuat daftar dokumen..." />}
        {status === 'error' && (
          <ErrorState message="Daftar dokumen unduhan gagal dimuat." onRetry={loadData} />
        )}
        {status === 'success' && filtered.length === 0 && (
          <EmptyState
            title="Dokumen unduhan segera hadir"
            message="Formulir dan file resmi sekolah akan tersedia di sini."
          />
        )}

        {status === 'success' && filtered.length > 0 && (
          <div className="space-y-4">
            {filtered.map((item) => (
              <Card
                key={item.id}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D9EFC2] text-[#14683B]">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      {!isEmptyValue(item.kategori) && (
                        <span className="rounded-full bg-[#F4F9EC] px-2.5 py-0.5 text-[#14683B]">
                          {item.kategori}
                        </span>
                      )}
                      {!isEmptyValue(item.format) && (
                        <span className="rounded-full bg-[#F2B81F]/25 px-2.5 py-0.5 text-[#0B3D24]">
                          {item.format}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-1.5 text-base font-extrabold text-[#0B3D24]">
                      {item.judul}
                    </h2>
                    {(!isEmptyValue(item.ukuran) || !isEmptyValue(item.tanggal)) && (
                      <p className="mt-1 text-xs text-[#1F2A24]/65">
                        {!isEmptyValue(item.ukuran) ? `Ukuran: ${item.ukuran}` : ''}
                        {!isEmptyValue(item.ukuran) && !isEmptyValue(item.tanggal) ? ' · ' : ''}
                        {!isEmptyValue(item.tanggal) ? formatDateId(item.tanggal) : ''}
                      </p>
                    )}
                  </div>
                </div>

                {!isEmptyValue(item.url) ? (
                  <Button
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="sm"
                    className="self-start sm:self-center shrink-0"
                  >
                    <Download className="h-4 w-4" />
                    Unduh
                  </Button>
                ) : (
                  <Button
                    type="button"
                    variant="soft"
                    size="sm"
                    onClick={() =>
                      setNotice(`File "${item.judul}" segera hadir.`)
                    }
                    className="self-start sm:self-center shrink-0"
                  >
                    <Download className="h-4 w-4" />
                    Segera Hadir
                  </Button>
                )}
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

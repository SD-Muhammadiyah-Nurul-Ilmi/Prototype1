import { useCallback, useEffect, useState } from 'react';
import { Eye, Trash2, X } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { EmptyState, ErrorState, LoadingState } from '../../components/StatusState';
import ConfirmModal from '../../components/admin/ConfirmModal';
import Toast from '../../components/admin/Toast';
import {
  deletePpdbRegistration,
  getPpdbRegistrations,
  updatePpdbRegistration,
} from '../../services/ppdbService';
import { formatDateId } from '../../utils/helpers';

const STATUS_OPTIONS = ['Baru', 'Diverifikasi', 'Diterima', 'Ditolak'];

export default function AdminRegistrationsPage() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState('loading');
  const [detail, setDetail] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getPpdbRegistrations();
      setItems(Array.isArray(data) ? data : []);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleStatusChange = async (id, nextStatus) => {
    try {
      await updatePpdbRegistration(id, { status: nextStatus });
      setToast({ message: `Status pendaftar diubah ke "${nextStatus}".`, type: 'success' });
      await loadData();
    } catch (err) {
      setToast({ message: err?.message || 'Gagal memperbarui status.', type: 'error' });
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deletePpdbRegistration(deleteTarget.id);
      setDeleteTarget(null);
      setToast({ message: 'Data pendaftar berhasil dihapus.', type: 'success' });
      await loadData();
    } catch (err) {
      setToast({ message: err?.message || 'Gagal menghapus data.', type: 'error' });
      setDeleteTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#0B3D24]">Data Pendaftar PPDB</h1>
        <p className="mt-1 text-sm text-[#1F2A24]/75">
          Data yang masuk dari formulir publik <code>/ppdb</code> otomatis tersimpan di sini.
        </p>
      </div>

      {status === 'loading' && <LoadingState message="Memuat data pendaftar..." />}
      {status === 'error' && (
        <ErrorState message="Gagal memuat data pendaftar." onRetry={loadData} />
      )}
      {status === 'success' && items.length === 0 && (
        <EmptyState
          title="Belum ada pendaftar"
          message="Coba kirim formulir dari halaman PPDB publik untuk melihat data masuk di sini."
          actionLabel="Buka Form PPDB"
          actionTo="/ppdb"
        />
      )}

      {status === 'success' && items.length > 0 && (
        <div className="space-y-3">
          {items.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                  <span className="rounded-full bg-[#D9EFC2] px-3 py-0.5 text-[#0B3D24]">
                    {item.kodePendaftaran}
                  </span>
                  <span className="text-[#1F2A24]/60">
                    {formatDateId(item.tanggalDaftar)}
                  </span>
                </div>
                <h2 className="mt-2 text-base font-extrabold text-[#0B3D24]">
                  {item.namaCalonSiswa}
                </h2>
                <p className="text-xs text-[#1F2A24]/75">
                  Orang tua: {item.namaOrangTua} · Telp: {item.nomorTelepon}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label={`Status pendaftaran ${item.namaCalonSiswa}`}
                  value={item.status || 'Baru'}
                  onChange={(e) => handleStatusChange(item.id, e.target.value)}
                  className="rounded-full border border-[#14683B]/25 bg-[#F4F9EC] px-3.5 py-1.5 text-xs font-bold text-[#0B3D24] focus:outline-none"
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                <Button variant="soft" size="sm" onClick={() => setDetail(item)}>
                  <Eye className="h-3.5 w-3.5" />
                  Detail
                </Button>
                <Button variant="outline" size="sm" onClick={() => setDeleteTarget(item)}>
                  <Trash2 className="h-3.5 w-3.5" />
                  Hapus
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal Detail */}
      {detail && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setDetail(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B3D24]/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[20px] bg-white p-6 soft-shadow max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#14683B]/10 pb-3">
              <div>
                <p className="text-xs font-bold text-[#14683B]">{detail.kodePendaftaran}</p>
                <h2 className="text-lg font-extrabold text-[#0B3D24]">
                  {detail.namaCalonSiswa}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDetail(null)}
                aria-label="Tutup detail"
                className="rounded-full p-1.5 text-[#14683B] hover:bg-[#D9EFC2]/60 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <dl className="mt-4 space-y-2.5 text-sm">
              <div><dt className="text-xs font-bold text-[#14683B]">Jenis Kelamin</dt><dd>{detail.jenisKelamin}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Tempat, Tanggal Lahir</dt><dd>{detail.tempatLahir}, {formatDateId(detail.tanggalLahir)}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Asal TK / RA</dt><dd>{detail.asalTkRa || '-'}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Nama Orang Tua / Wali</dt><dd>{detail.namaOrangTua}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Telepon / WhatsApp</dt><dd>{detail.nomorTelepon}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Email</dt><dd>{detail.email || '-'}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Alamat</dt><dd>{detail.alamat}</dd></div>
              <div><dt className="text-xs font-bold text-[#14683B]">Catatan</dt><dd>{detail.catatan || '-'}</dd></div>
            </dl>
          </div>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Hapus Data Pendaftar?"
        message={`Hapus pendaftaran atas nama "${deleteTarget?.namaCalonSiswa}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </div>
  );
}

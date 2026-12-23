import CrudManager from '../../components/admin/CrudManager';
import {
  createExtracurricular,
  deleteExtracurricular,
  getExtracurriculars,
  updateExtracurricular,
} from '../../services/academicService';

export default function AdminExtracurricularsPage() {
  return (
    <CrudManager
      title="Kelola Ekstrakurikuler"
      subtitle="Lengkapi jadwal, pembina, tempat, serta tandai ekstrakurikuler unggulan."
      itemLabel="Ekstrakurikuler"
      loadItems={getExtracurriculars}
      createItem={createExtracurricular}
      updateItem={updateExtracurricular}
      deleteItem={deleteExtracurricular}
      getDefaultValues={() => ({
        nama: '',
        kategori: 'Kegiatan',
        deskripsi: '',
        jadwal: '',
        pembina: '',
        tempat: '',
        unggulan: false,
      })}
      fields={[
        { name: 'nama', label: 'Nama Ekstrakurikuler', required: true },
        { name: 'kategori', label: 'Kategori', placeholder: 'Keagamaan / Seni / Ortom' },
        { name: 'jadwal', label: 'Jadwal Latihan', placeholder: 'Contoh: Jumat, 14.00 WIB' },
        { name: 'pembina', label: 'Pembina / Pelatih' },
        { name: 'tempat', label: 'Tempat Latihan' },
        { name: 'unggulan', label: 'Tandai sebagai Unggulan', type: 'checkbox' },
        { name: 'deskripsi', label: 'Deskripsi', type: 'textarea', rows: 3 },
      ]}
      renderItemSummary={(item) => (
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-[#D9EFC2] px-2.5 py-0.5 text-[#0B3D24]">
              {item.kategori || 'Kegiatan'}
            </span>
            {item.unggulan && (
              <span className="rounded-full bg-[#F2B81F] px-2.5 py-0.5 text-[#1F2A24]">
                Unggulan
              </span>
            )}
          </div>
          <h3 className="mt-1 text-base font-extrabold text-[#0B3D24]">{item.nama}</h3>
          <p className="text-xs text-[#1F2A24]/75">
            Jadwal: {item.jadwal || 'Belum diisi'} · Pembina: {item.pembina || 'Belum diisi'}
          </p>
        </div>
      )}
    />
  );
}

import CrudManager from '../../components/admin/CrudManager';
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from '../../services/authService';
import { ROLE_LABELS, ROLES } from '../../utils/permissions';

export default function AdminUsersPage() {
  return (
    <CrudManager
      title="Kelola Pengguna"
      subtitle="Kelola daftar akun pengelola website dan perannya (khusus Super Admin)."
      itemLabel="Pengguna"
      loadItems={getUsers}
      createItem={createUser}
      updateItem={updateUser}
      deleteItem={deleteUser}
      getDefaultValues={() => ({
        nama: '',
        email: '',
        role: ROLES.ADMIN_KONTEN,
        aktif: true,
      })}
      fields={[
        { name: 'nama', label: 'Nama Lengkap', required: true },
        { name: 'email', label: 'Email', type: 'email', required: true },
        {
          name: 'role',
          label: 'Peran (Role)',
          type: 'select',
          options: [
            { value: ROLES.SUPER_ADMIN, label: ROLE_LABELS[ROLES.SUPER_ADMIN] },
            { value: ROLES.ADMIN_KONTEN, label: ROLE_LABELS[ROLES.ADMIN_KONTEN] },
            { value: ROLES.PANITIA_PPDB, label: ROLE_LABELS[ROLES.PANITIA_PPDB] },
          ],
        },
        { name: 'aktif', label: 'Akun Aktif', type: 'checkbox' },
      ]}
      renderItemSummary={(item) => (
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-[#D9EFC2] px-2.5 py-0.5 text-[#0B3D24]">
              {ROLE_LABELS[item.role] || item.role}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 ${
                item.aktif !== false
                  ? 'bg-[#2E9E5B]/20 text-[#0B3D24]'
                  : 'bg-[#F2B81F]/30 text-[#0B3D24]'
              }`}
            >
              {item.aktif !== false ? 'Aktif' : 'Nonaktif'}
            </span>
          </div>
          <h3 className="mt-1 text-base font-extrabold text-[#0B3D24]">{item.nama}</h3>
          <p className="text-xs text-[#1F2A24]/70">{item.email}</p>
        </div>
      )}
    />
  );
}

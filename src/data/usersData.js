import { ROLES } from '../utils/permissions';

export const usersData = [
  {
    id: 'user-super-admin',
    nama: 'Super Admin Demo',
    email: 'superadmin@sdmuhnuril.demo',
    role: ROLES.SUPER_ADMIN,
    aktif: true,
    dibuatPada: '2026-01-01',
  },
  {
    id: 'user-admin-konten',
    nama: 'Admin Konten Demo',
    email: 'konten@sdmuhnuril.demo',
    role: ROLES.ADMIN_KONTEN,
    aktif: true,
    dibuatPada: '2026-01-01',
  },
  {
    id: 'user-panitia-ppdb',
    nama: 'Panitia PPDB Demo',
    email: 'ppdb@sdmuhnuril.demo',
    role: ROLES.PANITIA_PPDB,
    aktif: true,
    dibuatPada: '2026-01-01',
  },
];

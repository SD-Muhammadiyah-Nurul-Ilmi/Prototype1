import { Navigate, useLocation } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from './AuthProvider';
import { ROLE_LABELS } from '../utils/permissions';
import Button from './Button';
import Card from './Card';

export function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return children;
}

export function RequirePermission({ permission, children }) {
  const { user, can } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!can(permission)) {
    return (
      <Card className="mx-auto max-w-xl text-center py-12">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2B81F]/25 text-[#0B3D24]">
          <ShieldAlert className="h-7 w-7" />
        </div>
        <h1 className="mt-4 text-xl font-extrabold text-[#0B3D24]">Akses Ditolak</h1>
        <p className="mt-2 text-sm text-[#1F2A24]/80">
          Peran Anda saat ini (<strong>{ROLE_LABELS[user.role] || user.role}</strong>) tidak memiliki hak akses untuk membuka halaman ini.
        </p>
        <Button to="/admin" variant="primary" size="sm" className="mt-5">
          Kembali ke Dashboard
        </Button>
      </Card>
    );
  }

  return children;
}

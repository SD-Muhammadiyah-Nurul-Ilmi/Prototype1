import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';
import Button from './Button';

export function LoadingState({ message = 'Sedang memuat data...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#14683B]/12 bg-white px-6 py-10 text-center"
    >
      <Loader2 className="h-7 w-7 animate-spin text-[#2E9E5B]" />
      <p className="text-sm font-semibold text-[#1F2A24]/80">{message}</p>
    </div>
  );
}

export function EmptyState({
  title = 'Data belum tersedia',
  message = 'Saat ini belum ada data yang dapat ditampilkan.',
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#14683B]/25 bg-white px-6 py-10 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF4DE] text-[#14683B]">
        <Inbox className="h-5 w-5" />
      </div>
      <h3 className="text-base font-bold text-[#0B3D24]">{title}</h3>
      <p className="max-w-md text-sm text-[#1F2A24]/75">{message}</p>
      {actionLabel && (actionTo || onAction) && (
        <Button to={actionTo} onClick={onAction} variant="soft" size="sm" className="mt-1">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function ErrorState({
  title = 'Gagal memuat data',
  message = 'Terjadi kendala saat mengambil data. Silakan coba lagi.',
  onRetry,
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center gap-3 rounded-xl border border-[#F2B81F] bg-white px-6 py-10 text-center"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#F2B81F]/20 text-[#0B3D24]">
        <AlertCircle className="h-5 w-5" />
      </div>
      <h3 className="text-base font-bold text-[#0B3D24]">{title}</h3>
      <p className="max-w-md text-sm text-[#1F2A24]/75">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="primary" size="sm" className="mt-1">
          <RefreshCw className="h-4 w-4" />
          Coba Lagi
        </Button>
      )}
    </div>
  );
}

import { AlertCircle, Inbox, Loader2, RefreshCw } from 'lucide-react';
import Button from './Button';

export function LoadingState({ message = 'Sedang memuat data...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-white/80 px-6 py-12 text-center border border-[#14683B]/10"
    >
      <Loader2 className="h-8 w-8 animate-spin text-[#2E9E5B]" />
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
    <div className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-white/90 px-6 py-12 text-center border border-dashed border-[#14683B]/25">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9EFC2] text-[#14683B]">
        <Inbox className="h-6 w-6" />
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
      className="flex flex-col items-center justify-center gap-3 rounded-[20px] bg-white px-6 py-12 text-center border border-[#F2B81F]/60 soft-shadow"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F2B81F]/25 text-[#0B3D24]">
        <AlertCircle className="h-6 w-6" />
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

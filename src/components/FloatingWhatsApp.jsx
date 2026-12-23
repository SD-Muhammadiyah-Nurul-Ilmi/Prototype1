import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useSite } from './SiteProvider';
import { isEmptyValue } from '../utils/helpers';

export default function FloatingWhatsApp() {
  const { siteInfo } = useSite();
  const [showNotice, setShowNotice] = useState(false);

  const rawNumber = siteInfo.whatsapp || '';
  const digits = rawNumber.replace(/\D/g, '');
  const isConfigured = !isEmptyValue(rawNumber) && digits.length >= 9;
  const waHref = isConfigured
    ? `https://wa.me/${digits}?text=${encodeURIComponent(
        `Assalamu’alaikum, saya ingin bertanya tentang ${siteInfo.nama} ${siteInfo.kecamatan}.`
      )}`
    : null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2.5 sm:bottom-6 sm:right-6">
      {showNotice && !isConfigured && (
        <div
          role="status"
          className="w-64 rounded-[18px] bg-white p-4 text-xs leading-relaxed text-[#1F2A24] soft-shadow border border-[#14683B]/15"
        >
          <div className="flex items-start justify-between gap-2">
            <p className="font-bold text-[#0B3D24]">WhatsApp Sekolah</p>
            <button
              type="button"
              onClick={() => setShowNotice(false)}
              aria-label="Tutup pemberitahuan WhatsApp"
              className="rounded-full p-0.5 text-[#1F2A24]/60 hover:bg-[#F4F9EC] hover:text-[#14683B] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-1.5 text-[#1F2A24]/80">
            Nomor WhatsApp sekolah segera hadir. Sementara silakan hubungi email{' '}
            <a
              href={`mailto:${siteInfo.email}`}
              className="font-semibold text-[#14683B] underline break-all"
            >
              {siteInfo.email}
            </a>
            .
          </p>
        </div>
      )}

      {isConfigured ? (
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hubungi kami lewat WhatsApp"
          className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#2E9E5B] text-white shadow-lg shadow-[#0B3D24]/25 transition-transform duration-200 hover:scale-105 hover:bg-[#14683B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2E9E5B]/40"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => setShowNotice((prev) => !prev)}
          aria-label="Informasi WhatsApp sekolah"
          className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#2E9E5B] text-white shadow-lg shadow-[#0B3D24]/25 transition-transform duration-200 hover:scale-105 hover:bg-[#14683B] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2E9E5B]/40 cursor-pointer"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}

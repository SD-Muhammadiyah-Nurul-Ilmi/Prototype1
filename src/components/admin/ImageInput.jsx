import { useRef, useState } from 'react';
import { Image as ImageIcon, Trash2, Upload } from 'lucide-react';

/**
 * Input gambar yang mendukung upload lokal (dikonversi/dikecilkan ke Data URL agar aman di localStorage)
 * maupun menempel URL gambar eksternal.
 */
export default function ImageInput({
  label = 'Foto / Gambar',
  value,
  onChange,
  maxWidth = 900,
  helperText = 'Unggah gambar (PNG/JPG/WebP) atau tempel URL gambar.',
}) {
  const fileRef = useRef(null);
  const [uploadError, setUploadError] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');

    if (!file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar (PNG, JPG, WebP, atau SVG).');
      return;
    }

    if (file.type === 'image/svg+xml') {
      if (file.size > 300 * 1024) {
        setUploadError('Ukuran file SVG maksimal 300 KB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => onChange(String(reader.result || ''));
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/webp', 0.82);
        onChange(dataUrl);
      };
      img.onerror = () => {
        setUploadError('Gambar tidak dapat diproses. Coba file lain.');
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <label className="text-sm font-bold text-[#0B3D24]">{label}</label>
      <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-[#14683B]/15 bg-[#F4F9EC]/70 p-4 sm:flex-row sm:items-center">
        <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white border border-[#14683B]/15">
          {value ? (
            <img src={value} alt="Pratinjau" className="h-full w-full object-contain" />
          ) : (
            <ImageIcon className="h-7 w-7 text-[#14683B]/50" />
          )}
        </div>

        <div className="flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#14683B] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#0B3D24] cursor-pointer"
            >
              <Upload className="h-3.5 w-3.5" />
              Pilih File
            </button>
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange(null);
                  if (fileRef.current) fileRef.current.value = '';
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#14683B]/25 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B3D24] hover:bg-[#F2B81F]/25 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Hapus
              </button>
            )}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <input
            type="text"
            value={value && value.startsWith('data:') ? '' : value || ''}
            onChange={(e) => onChange(e.target.value || null)}
            placeholder={
              value && value.startsWith('data:')
                ? 'Menggunakan gambar lokal (tersimpan di browser)'
                : 'Atau tempel URL gambar https://...'
            }
            className="w-full rounded-xl border border-[#14683B]/20 bg-white px-3 py-1.5 text-xs text-[#1F2A24] placeholder:text-[#1F2A24]/45 focus:border-[#14683B] focus:outline-none focus:ring-2 focus:ring-[#14683B]/15"
          />

          {uploadError && (
            <p className="text-xs font-semibold text-[#0B3D24]">⚠ {uploadError}</p>
          )}
          <p className="text-[11px] text-[#1F2A24]/60">{helperText}</p>
        </div>
      </div>
    </div>
  );
}

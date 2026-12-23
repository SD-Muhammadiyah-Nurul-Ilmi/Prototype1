import { useCallback, useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import Card from '../../components/Card';
import Button from '../../components/Button';
import { ErrorState, LoadingState } from '../../components/StatusState';
import ImageInput from '../../components/admin/ImageInput';
import Toast from '../../components/admin/Toast';
import { getSchoolProfile, saveSchoolProfile } from '../../services/schoolService';

const inputClass =
  'mt-1.5 w-full rounded-2xl border border-[#14683B]/20 bg-white px-4 py-2.5 text-sm text-[#1F2A24] focus:border-[#14683B] focus:outline-none focus:ring-4 focus:ring-[#14683B]/15';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [status, setStatus] = useState('loading');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  const loadData = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getSchoolProfile();
      setSettings(data);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const setField = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const setSocial = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      sosialMedia: { ...prev.sosialMedia, [key]: value },
    }));
  };

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await saveSchoolProfile(settings);
      setToast({
        message: 'Pengaturan situs berhasil disimpan dan langsung diterapkan.',
        type: 'success',
      });
    } catch (err) {
      setToast({ message: err?.message || 'Gagal menyimpan pengaturan.', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  if (status === 'loading') return <LoadingState message="Memuat pengaturan situs..." />;
  if (status === 'error') return <ErrorState message="Gagal memuat pengaturan." onRetry={loadData} />;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0B3D24]">Pengaturan Situs</h1>
          <p className="mt-1 text-sm text-[#1F2A24]/75">
            Atur logo, identitas, nomor WhatsApp, peta lokasi, dan media sosial (khusus Super Admin).
          </p>
        </div>
        <Button type="submit" variant="primary" disabled={saving} className="self-start sm:self-auto">
          <Save className="h-4 w-4" />
          {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
        </Button>
      </div>

      {/* Logo & Identitas */}
      <Card className="space-y-4">
        <h2 className="text-lg font-extrabold text-[#0B3D24]">Identitas & Hero</h2>
        <ImageInput
          label="Logo Sekolah"
          value={settings.logo || null}
          onChange={(val) => setField('logo', val)}
          maxWidth={400}
          helperText="Tampil di header dan footer. Disarankan gambar persegi transparan."
        />

        <ImageInput
          label="Foto Gedung / Hero Beranda"
          value={settings.fotoGedung || null}
          onChange={(val) => setField('fotoGedung', val)}
          maxWidth={1280}
          helperText="Tampil di bagian hero beranda dan dokumentasi gedung sekolah. Disarankan rasio lanskap 16:10."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Nama Sekolah</label>
            <input
              type="text"
              value={settings.nama || ''}
              onChange={(e) => setField('nama', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Nama Singkat</label>
            <input
              type="text"
              value={settings.namaSingkat || ''}
              onChange={(e) => setField('namaSingkat', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Tagline Hero (Pacifico)</label>
            <input
              type="text"
              value={settings.taglineHero || ''}
              onChange={(e) => setField('taglineHero', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">NPSN</label>
            <input
              type="text"
              value={settings.npsn || ''}
              onChange={(e) => setField('npsn', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Akreditasi</label>
            <input
              type="text"
              value={settings.akreditasi || ''}
              onChange={(e) => setField('akreditasi', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Tahun Berdiri</label>
            <input
              type="number"
              value={settings.tahunBerdiri || ''}
              onChange={(e) => setField('tahunBerdiri', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-bold text-[#0B3D24]">Deskripsi Hero</label>
          <textarea
            rows={2}
            value={settings.deskripsiHero || ''}
            onChange={(e) => setField('deskripsiHero', e.target.value)}
            className={inputClass}
          />
        </div>
      </Card>

      {/* Kontak, WhatsApp & Peta */}
      <Card className="space-y-4">
        <h2 className="text-lg font-extrabold text-[#0B3D24]">Kontak, WhatsApp & Peta</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">
              Nomor WhatsApp (Format: 628xxxxxxxxxx)
            </label>
            <input
              type="text"
              value={settings.whatsapp || ''}
              onChange={(e) => setField('whatsapp', e.target.value)}
              placeholder="Contoh: 6281234567890"
              className={inputClass}
            />
            <p className="mt-1 text-[11px] text-[#1F2A24]/60">
              Begitu diisi, tombol WhatsApp melayang langsung mengarah ke chat WhatsApp.
            </p>
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Nomor Telepon</label>
            <input
              type="text"
              value={settings.telepon || ''}
              onChange={(e) => setField('telepon', e.target.value)}
              placeholder="Nomor telepon sekolah"
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Email Resmi</label>
            <input
              type="email"
              value={settings.email || ''}
              onChange={(e) => setField('email', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Jam Operasional</label>
            <input
              type="text"
              value={settings.jamOperasional || ''}
              onChange={(e) => setField('jamOperasional', e.target.value)}
              placeholder="Contoh: Senin–Sabtu, 07.00–13.30 WIB"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-bold text-[#0B3D24]">Alamat Lengkap</label>
          <textarea
            rows={2}
            value={settings.alamat || ''}
            onChange={(e) => setField('alamat', e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Koordinat Peta</label>
            <input
              type="text"
              value={settings.koordinatPeta || ''}
              onChange={(e) => setField('koordinatPeta', e.target.value)}
              placeholder="Contoh: -7.69..., 110.71..."
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">URL Embed Google Maps (HTTPS)</label>
            <input
              type="url"
              value={settings.urlPetaEmbed || ''}
              onChange={(e) => setField('urlPetaEmbed', e.target.value)}
              placeholder="https://www.google.com/maps/embed?..."
              className={inputClass}
            />
          </div>
        </div>
      </Card>

      {/* Media Sosial */}
      <Card className="space-y-4">
        <h2 className="text-lg font-extrabold text-[#0B3D24]">Media Sosial</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Instagram</label>
            <input
              type="text"
              value={settings.sosialMedia?.instagram || ''}
              onChange={(e) => setSocial('instagram', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">TikTok</label>
            <input
              type="text"
              value={settings.sosialMedia?.tiktok || ''}
              onChange={(e) => setSocial('tiktok', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">YouTube</label>
            <input
              type="text"
              value={settings.sosialMedia?.youtube || ''}
              onChange={(e) => setSocial('youtube', e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="text-sm font-bold text-[#0B3D24]">Facebook</label>
            <input
              type="text"
              value={settings.sosialMedia?.facebook || ''}
              onChange={(e) => setSocial('facebook', e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" variant="primary" size="lg" disabled={saving}>
          <Save className="h-4 w-4" />
          {saving ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
        </Button>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />
    </form>
  );
}

import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { useSite } from '../components/SiteProvider';
import { submitContactForm } from '../services/contactService';
import { buildSocialUrl, buildWhatsAppUrl, formatWhatsAppDisplay, isEmptyValue } from '../utils/helpers';

const initialForm = {
  nama: '',
  email: '',
  nomorTelepon: '',
  subjek: '',
  pesan: '',
};

function validateContact(values) {
  const errors = {};
  if (!values.nama.trim()) errors.nama = 'Nama lengkap wajib diisi.';
  else if (values.nama.trim().length < 2) errors.nama = 'Nama minimal 2 karakter.';
  if (!values.email.trim()) errors.email = 'Alamat email wajib diisi.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (values.nomorTelepon.trim()) {
    const digits = values.nomorTelepon.replace(/\D/g, '');
    if (digits.length < 9 || digits.length > 15) {
      errors.nomorTelepon = 'Masukkan nomor telepon yang valid (9–15 digit).';
    }
  }
  if (!values.subjek.trim()) errors.subjek = 'Subjek pesan wajib diisi.';
  if (!values.pesan.trim()) errors.pesan = 'Isi pesan wajib ditulis.';
  else if (values.pesan.trim().length < 10) errors.pesan = 'Isi pesan minimal 10 karakter.';
  return errors;
}

const inputBase =
  'mt-1.5 w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-[#1F2A24] placeholder:text-[#1F2A24]/45 focus:outline-none focus:ring-3 transition-colors';

function fieldClass(hasError) {
  return hasError
    ? `${inputBase} border-[#F2B81F] focus:border-[#0B3D24] focus:ring-[#F2B81F]/30`
    : `${inputBase} border-[#14683B]/20 focus:border-[#14683B] focus:ring-[#14683B]/15`;
}

export default function ContactPage() {
  const { siteInfo } = useSite();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [submitResult, setSubmitResult] = useState(null);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateContact(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState('idle');
      return;
    }

    setErrors({});
    setSubmitError('');
    setSubmitState('submitting');

    try {
      const payload = {
        nama: form.nama.trim(),
        email: form.email.trim(),
        nomorTelepon: form.nomorTelepon.trim(),
        subjek: form.subjek.trim(),
        pesan: form.pesan.trim(),
      };
      const result = await submitContactForm(payload);
      setSubmitResult(result);
      setSubmitState('success');
      setForm(initialForm);
    } catch (err) {
      setSubmitError(err?.message || 'Pesan gagal dikirim. Silakan coba lagi.');
      setSubmitState('error');
    }
  };

  const hasEmbedMap =
    !isEmptyValue(siteInfo.urlPetaEmbed) &&
    siteInfo.urlPetaEmbed.startsWith('https://');
  const waUrl = buildWhatsAppUrl(
    siteInfo.whatsapp,
    `Assalamu’alaikum, saya ingin bertanya tentang ${siteInfo.nama} ${siteInfo.kecamatan}.`
  );
  const instagramUrl = buildSocialUrl('instagram', siteInfo.sosialMedia?.instagram);
  const tiktokUrl = buildSocialUrl('tiktok', siteInfo.sosialMedia?.tiktok);
  const youtubeUrl = buildSocialUrl('youtube', siteInfo.sosialMedia?.youtube);

  return (
    <div>
      <OrganicPageHeader
        title="Kontak Sekolah"
        subtitle={`Hubungi ${siteInfo.nama} ${siteInfo.kecamatan} untuk pertanyaan, kunjungan, maupun informasi lainnya.`}
        breadcrumbs={[{ label: 'Kontak' }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5">
            <Card variant="primary">
              <h2 className="text-lg font-extrabold text-white">Informasi Resmi</h2>
              <ul className="mt-4 space-y-4 text-sm text-white/90">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B81F]" />
                  <div>
                    <p className="font-bold text-white">Alamat</p>
                    <p className="mt-0.5">{siteInfo.alamat}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B81F]" />
                  <div>
                    <p className="font-bold text-white">Email</p>
                    <a
                      href={`mailto:${siteInfo.email}`}
                      className="mt-0.5 block break-all underline hover:text-[#D9EFC2]"
                    >
                      {siteInfo.email}
                    </a>
                  </div>
                </li>
                {!isEmptyValue(siteInfo.whatsapp) && (
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B81F]" />
                    <div>
                      <p className="font-bold text-white">WhatsApp</p>
                      {waUrl ? (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-0.5 inline-flex items-center gap-1.5 underline hover:text-[#D9EFC2]"
                        >
                          <span>{formatWhatsAppDisplay(siteInfo.whatsapp)}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <p className="mt-0.5">{formatWhatsAppDisplay(siteInfo.whatsapp)}</p>
                      )}
                    </div>
                  </li>
                )}
                {!isEmptyValue(siteInfo.telepon) && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B81F]" />
                    <div>
                      <p className="font-bold text-white">Telepon</p>
                      <p className="mt-0.5">{siteInfo.telepon}</p>
                    </div>
                  </li>
                )}
                {!isEmptyValue(siteInfo.jamOperasional) && (
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B81F]" />
                    <div>
                      <p className="font-bold text-white">Jam Operasional</p>
                      <p className="mt-0.5">{siteInfo.jamOperasional}</p>
                    </div>
                  </li>
                )}
              </ul>
            </Card>

            <Card variant="soft">
              <h2 className="text-base font-extrabold text-[#0B3D24]">Media Sosial</h2>
              <ul className="mt-3 space-y-2 text-sm text-[#1F2A24]/90">
                {!isEmptyValue(siteInfo.sosialMedia?.instagram) && (
                  <li>
                    <span className="font-bold text-[#0B3D24]">Instagram:</span>{' '}
                    {instagramUrl ? (
                      <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#14683B] underline underline-offset-2 hover:text-[#0B3D24]"
                      >
                        <span>@{siteInfo.sosialMedia.instagram}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      `@${siteInfo.sosialMedia.instagram}`
                    )}
                  </li>
                )}
                {!isEmptyValue(siteInfo.sosialMedia?.tiktok) && (
                  <li>
                    <span className="font-bold text-[#0B3D24]">TikTok:</span>{' '}
                    {tiktokUrl ? (
                      <a
                        href={tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#14683B] underline underline-offset-2 hover:text-[#0B3D24]"
                      >
                        <span>@{siteInfo.sosialMedia.tiktok}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      `@${siteInfo.sosialMedia.tiktok}`
                    )}
                  </li>
                )}
                {!isEmptyValue(siteInfo.sosialMedia?.youtube) && (
                  <li>
                    <span className="font-bold text-[#0B3D24]">YouTube:</span>{' '}
                    {youtubeUrl ? (
                      <a
                        href={youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#14683B] underline underline-offset-2 hover:text-[#0B3D24]"
                      >
                        <span>{siteInfo.sosialMedia.youtube}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      siteInfo.sosialMedia.youtube
                    )}
                  </li>
                )}
                {!isEmptyValue(siteInfo.sosialMedia?.facebook) && (
                  <li>
                    <span className="font-bold text-[#0B3D24]">Facebook:</span>{' '}
                    {siteInfo.sosialMedia.facebook}
                  </li>
                )}
              </ul>
            </Card>

            <Card className="text-center overflow-hidden">
              <p className="text-xs font-bold uppercase tracking-wider text-[#14683B]">
                Peta Lokasi
              </p>
              {hasEmbedMap ? (
                <iframe
                  title={`Peta ${siteInfo.nama}`}
                  src={siteInfo.urlPetaEmbed}
                  className="mt-3 h-56 w-full rounded-lg border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="mt-3 flex h-40 flex-col items-center justify-center rounded-lg bg-[#F4F9EC] border border-dashed border-[#14683B]/25 px-4 text-sm text-[#1F2A24]/75">
                  <MapPin className="h-7 w-7 text-[#14683B]" />
                  <p className="mt-2 font-bold text-[#0B3D24]">
                    {!isEmptyValue(siteInfo.koordinatPeta)
                      ? `Koordinat: ${siteInfo.koordinatPeta}`
                      : 'Peta lokasi segera hadir'}
                  </p>
                  <p className="mt-1 text-xs">{siteInfo.alamat}</p>
                </div>
              )}
            </Card>
          </div>

          <Card className="p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#0B3D24] sm:text-2xl">
              Kirim Pesan
            </h2>
            <p className="mt-1 text-sm text-[#1F2A24]/75">
              Pesan divalidasi di browser. Dalam mode simulasi, pesan tersimpan ke menu Pesan Masuk di panel admin.
            </p>

            {submitState === 'success' && submitResult && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-[#2E9E5B]/40 bg-[#EAF4DE] p-5"
              >
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#14683B]" />
                <div>
                  <h3 className="text-base font-extrabold text-[#0B3D24]">
                    Pesan Berhasil Dikirim
                  </h3>
                  <p className="mt-1 text-sm text-[#1F2A24]/85">{submitResult.pesan}</p>
                </div>
              </div>
            )}

            {submitState === 'error' && submitError && (
              <div
                role="alert"
                className="mt-6 flex items-start gap-3 rounded-xl border border-[#F2B81F] bg-[#F2B81F]/20 p-4 text-sm text-[#0B3D24]"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                <p className="font-semibold">{submitError}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label htmlFor="nama" className="text-sm font-bold text-[#0B3D24]">
                  Nama Lengkap <span className="text-[#14683B]">*</span>
                </label>
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  value={form.nama}
                  onChange={handleChange}
                  placeholder="Masukkan nama Anda"
                  aria-invalid={Boolean(errors.nama)}
                  className={fieldClass(errors.nama)}
                />
                {errors.nama && (
                  <p className="mt-1.5 text-xs font-semibold text-[#0B3D24]">⚠ {errors.nama}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="emailKontak" className="text-sm font-bold text-[#0B3D24]">
                    Email <span className="text-[#14683B]">*</span>
                  </label>
                  <input
                    id="emailKontak"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="nama@contoh.com"
                    aria-invalid={Boolean(errors.email)}
                    className={fieldClass(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-semibold text-[#0B3D24]">⚠ {errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="nomorTeleponKontak" className="text-sm font-bold text-[#0B3D24]">
                    Telepon / WhatsApp (Opsional)
                  </label>
                  <input
                    id="nomorTeleponKontak"
                    name="nomorTelepon"
                    type="tel"
                    value={form.nomorTelepon}
                    onChange={handleChange}
                    placeholder="081234567890"
                    aria-invalid={Boolean(errors.nomorTelepon)}
                    className={fieldClass(errors.nomorTelepon)}
                  />
                  {errors.nomorTelepon && (
                    <p className="mt-1.5 text-xs font-semibold text-[#0B3D24]">
                      ⚠ {errors.nomorTelepon}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="subjek" className="text-sm font-bold text-[#0B3D24]">
                  Subjek <span className="text-[#14683B]">*</span>
                </label>
                <input
                  id="subjek"
                  name="subjek"
                  type="text"
                  value={form.subjek}
                  onChange={handleChange}
                  placeholder="Contoh: Tanya Informasi PPDB"
                  aria-invalid={Boolean(errors.subjek)}
                  className={fieldClass(errors.subjek)}
                />
                {errors.subjek && (
                  <p className="mt-1.5 text-xs font-semibold text-[#0B3D24]">⚠ {errors.subjek}</p>
                )}
              </div>

              <div>
                <label htmlFor="pesan" className="text-sm font-bold text-[#0B3D24]">
                  Pesan <span className="text-[#14683B]">*</span>
                </label>
                <textarea
                  id="pesan"
                  name="pesan"
                  rows={5}
                  value={form.pesan}
                  onChange={handleChange}
                  placeholder="Tuliskan pesan atau pertanyaan Anda..."
                  aria-invalid={Boolean(errors.pesan)}
                  className={fieldClass(errors.pesan)}
                />
                {errors.pesan && (
                  <p className="mt-1.5 text-xs font-semibold text-[#0B3D24]">⚠ {errors.pesan}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitState === 'submitting'}
              >
                {submitState === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Mengirim Pesan...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </>
                )}
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}

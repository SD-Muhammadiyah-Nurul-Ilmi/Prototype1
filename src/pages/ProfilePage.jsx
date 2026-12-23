import { useCallback, useEffect, useState } from 'react';
import { Award, Building2, Compass, HeartHandshake, Mail, MapPin, ShieldCheck, Target } from 'lucide-react';
import OrganicPageHeader from '../components/OrganicPageHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusState';
import { getSchoolProfile } from '../services/schoolService';
import { cleanEmptyList, displayOrSoon, isEmptyValue } from '../utils/helpers';

export default function ProfilePage() {
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('loading');

  const loadProfile = useCallback(async () => {
    setStatus('loading');
    try {
      const data = await getSchoolProfile();
      setProfile(data || null);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const misiList = cleanEmptyList(profile?.profil?.misi);
  const sambutan = profile?.profil?.sambutanKepalaSekolah;

  return (
    <div>
      <OrganicPageHeader
        title="Profil Sekolah"
        subtitle="Mengenal identitas resmi, arah pendidikan, dan nilai-nilai SD Muhammadiyah Nurul Ilmi Karangdowo."
        badge={`Berdiri sejak ${profile?.tahunBerdiri || 2014}`}
        breadcrumbs={[{ label: 'Profil' }]}
      />

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:px-8">
        {status === 'loading' && <LoadingState message="Memuat profil sekolah..." />}
        {status === 'error' && (
          <ErrorState message="Profil sekolah gagal dimuat. Silakan coba lagi." onRetry={loadProfile} />
        )}
        {status === 'success' && !profile && (
          <EmptyState
            title="Profil sekolah segera hadir"
            message="Data profil sekolah sedang disiapkan."
          />
        )}

        {status === 'success' && profile && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              <Card variant="primary" className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D9EFC2]">NPSN</p>
                <p className="mt-1.5 text-2xl font-extrabold text-white">{profile.npsn}</p>
              </Card>
              <Card variant="soft" className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#14683B]">Akreditasi</p>
                <p className="mt-1.5 text-2xl font-extrabold text-[#0B3D24]">{profile.akreditasi}</p>
              </Card>
              <Card variant="white" className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#14683B]">Tahun Berdiri</p>
                <p className="mt-1.5 text-2xl font-extrabold text-[#0B3D24]">{profile.tahunBerdiri}</p>
              </Card>
              <Card variant="white" className="p-5 sm:p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#14683B]">Status</p>
                <p className="mt-1.5 text-2xl font-extrabold text-[#0B3D24]">{profile.status}</p>
              </Card>
            </div>

            <Card>
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0B3D24] sm:text-xl">
                <Building2 className="h-5 w-5 text-[#14683B]" />
                Identitas & Lokasi
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div className="rounded-2xl bg-[#F4F9EC] p-4">
                  <p className="text-xs font-bold text-[#14683B]">Nama Sekolah</p>
                  <p className="mt-1 font-bold text-[#1F2A24]">
                    {profile.nama} {profile.kecamatan}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F4F9EC] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#14683B]">
                    <MapPin className="h-3.5 w-3.5" />
                    Alamat
                  </p>
                  <p className="mt-1 font-semibold text-[#1F2A24]">{profile.alamat}</p>
                </div>
                <div className="rounded-2xl bg-[#F4F9EC] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#14683B]">
                    <Mail className="h-3.5 w-3.5" />
                    Email Resmi
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block break-all font-semibold text-[#14683B] hover:underline"
                  >
                    {profile.email}
                  </a>
                </div>
                <div className="rounded-2xl bg-[#F4F9EC] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-[#14683B]">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Legalitas & Status
                  </p>
                  <p className="mt-1 font-semibold text-[#1F2A24]">
                    {profile.status} · Akreditasi {profile.akreditasi} · NPSN {profile.npsn}
                  </p>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0B3D24]">
                  <HeartHandshake className="h-5 w-5 text-[#14683B]" />
                  Sambutan Kepala Sekolah
                </h2>
                <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-[#F4F9EC] p-4 sm:flex-row sm:items-start">
                  {sambutan?.foto && (
                    <img
                      src={sambutan.foto}
                      alt={displayOrSoon(sambutan.nama, 'Kepala Sekolah')}
                      className="h-20 w-20 shrink-0 rounded-2xl object-cover border-2 border-[#D9EFC2]"
                    />
                  )}
                  <div className="text-sm leading-relaxed text-[#1F2A24]/85">
                    <p className="whitespace-pre-line">
                      {displayOrSoon(sambutan?.pesan, 'Segera hadir.')}
                    </p>
                    {!isEmptyValue(sambutan?.nama) && (
                      <>
                        <p className="mt-3 font-bold text-[#0B3D24]">{sambutan.nama}</p>
                        <p className="text-xs text-[#1F2A24]/65">
                          {displayOrSoon(sambutan?.jabatan, 'Kepala Sekolah')}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </Card>

              <Card>
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0B3D24]">
                  <Award className="h-5 w-5 text-[#14683B]" />
                  Sejarah Singkat
                </h2>
                <p className="mt-4 whitespace-pre-line rounded-2xl bg-[#F4F9EC] p-4 text-sm leading-relaxed text-[#1F2A24]/85">
                  {displayOrSoon(profile.profil?.sejarah, 'Segera hadir.')}
                </p>
                <p className="mt-3 text-xs text-[#1F2A24]/65">
                  Tahun berdiri tercatat: {profile.tahunBerdiri}.
                </p>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card variant="soft">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0B3D24]">
                  <Compass className="h-5 w-5 text-[#14683B]" />
                  Visi
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[#1F2A24]/90 sm:text-base">
                  {displayOrSoon(profile.profil?.visi, 'Segera hadir.')}
                </p>
              </Card>

              <Card>
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[#0B3D24]">
                  <Target className="h-5 w-5 text-[#14683B]" />
                  Misi
                </h2>
                {misiList.length > 0 ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#1F2A24]/85">
                    {misiList.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-[#1F2A24]/75">Segera hadir.</p>
                )}
              </Card>
            </div>

            <Card variant="outline" className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-base font-extrabold text-[#0B3D24]">
                  Kenali Lingkungan & Pendidik Kami
                </h2>
                <p className="mt-1 text-sm text-[#1F2A24]/75">
                  Lihat informasi guru dan staf serta fasilitas penunjang pembelajaran.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Button to="/guru-staf" variant="primary" size="sm">
                  Guru dan Staf
                </Button>
                <Button to="/fasilitas" variant="outline" size="sm">
                  Fasilitas
                </Button>
              </div>
            </Card>
          </div>
        )}
      </section>
    </div>
  );
}

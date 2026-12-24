import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ClipboardList,
  FileEdit,
  Loader2,
  LogIn,
  ShieldCheck,
} from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { useAuth } from '../components/AuthProvider';
import { useSite } from '../components/SiteProvider';
import { isApiConfigured } from '../services/apiClient';
import { ROLE_DESCRIPTIONS, ROLES } from '../utils/permissions';

export default function LoginPage() {
  const { user, login, loginDemo, authLoading, authError } = useAuth();
  const { siteInfo } = useSite();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/admin';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Masukkan email dan kata sandi terlebih dahulu.');
      return;
    }
    try {
      await login({ email: email.trim(), password });
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err?.message || 'Gagal masuk. Silakan coba lagi.');
    }
  };

  const handleDemoLogin = async (role) => {
    if (isApiConfigured) return;
    setError('');
    try {
      await loginDemo(role);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err?.message || 'Gagal masuk dalam mode demo.');
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-5 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="text-center">
        <span className="inline-flex rounded-full bg-[#D9EFC2] px-4 py-1 text-xs font-bold text-[#0B3D24]">
          {isApiConfigured ? 'Portal Pengelola · Backend WordPress' : 'Portal Pengelola · Simulasi Frontend'}
        </span>
        <h1 className="mt-3 text-2xl font-extrabold text-[#0B3D24] sm:text-3xl">
          Masuk ke Mode Admin
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#1F2A24]/80">
          {isApiConfigured
            ? `Masuk menggunakan akun WordPress untuk mengelola ${siteInfo.nama}.`
            : <>Satu halaman masuk untuk seluruh peran pengelola {siteInfo.nama}. Login dan penyimpanan saat ini menggunakan simulasi lokal (<code>localStorage</code>).</>}
        </p>
      </div>

      <div className={`mt-8 grid grid-cols-1 gap-6 ${isApiConfigured ? '' : 'lg:grid-cols-2'}`}>
        {/* Form Login Standar */}
        <Card className="p-6 sm:p-7">
          <h2 className="text-lg font-extrabold text-[#0B3D24]">Masuk dengan Akun</h2>
          <p className="mt-1 text-xs text-[#1F2A24]/70">
            {isApiConfigured ? 'Gunakan email dan kata sandi akun pengelola WordPress.' : 'Siap disambungkan ke endpoint autentikasi backend.'}
          </p>

          {(error || authError) && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#F2B81F] bg-[#F2B81F]/20 p-3.5 text-xs font-semibold text-[#0B3D24]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error || authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label htmlFor="login-email" className="text-sm font-bold text-[#0B3D24]">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isApiConfigured ? 'nama@domain-sekolah.sch.id' : 'superadmin@sdmuhnuril.demo'}
                autoComplete="email"
                className="mt-1.5 w-full rounded-2xl border border-[#14683B]/20 bg-white px-4 py-2.5 text-sm focus:border-[#14683B] focus:outline-none focus:ring-4 focus:ring-[#14683B]/15"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="text-sm font-bold text-[#0B3D24]">
                Kata Sandi
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
                className="mt-1.5 w-full rounded-2xl border border-[#14683B]/20 bg-white px-4 py-2.5 text-sm focus:border-[#14683B] focus:outline-none focus:ring-4 focus:ring-[#14683B]/15"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={authLoading}
              className="w-full"
            >
              {authLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <LogIn className="h-4 w-4" />
              )}
              Masuk
            </Button>
          </form>
        </Card>

        {!isApiConfigured && <Card variant="soft" className="p-6 sm:p-7">
          <h2 className="text-lg font-extrabold text-[#0B3D24]">Mode Demo (Coba Cepat)</h2>
          <p className="mt-1 text-xs text-[#1F2A24]/75">
            Pilih salah satu peran di bawah ini untuk mencoba hak akses panel admin secara instan:
          </p>

          <div className="mt-5 space-y-3">
            <button
              type="button"
              disabled={authLoading}
              onClick={() => handleDemoLogin(ROLES.SUPER_ADMIN)}
              className="flex w-full items-start gap-3 rounded-[18px] bg-[#14683B] p-4 text-left text-white transition-transform hover:-translate-y-0.5 hover:bg-[#0B3D24] disabled:opacity-60 cursor-pointer"
            >
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#F2B81F]" />
              <div>
                <p className="text-sm font-extrabold">Masuk sebagai Super Admin</p>
                <p className="mt-0.5 text-xs text-[#D9EFC2]/90">
                  {ROLE_DESCRIPTIONS[ROLES.SUPER_ADMIN]}
                </p>
              </div>
            </button>

            <button
              type="button"
              disabled={authLoading}
              onClick={() => handleDemoLogin(ROLES.ADMIN_KONTEN)}
              className="flex w-full items-start gap-3 rounded-[18px] bg-white p-4 text-left text-[#1F2A24] soft-shadow border border-[#14683B]/15 transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
            >
              <FileEdit className="mt-0.5 h-5 w-5 shrink-0 text-[#14683B]" />
              <div>
                <p className="text-sm font-extrabold text-[#0B3D24]">Admin Konten</p>
                <p className="mt-0.5 text-xs text-[#1F2A24]/75">
                  {ROLE_DESCRIPTIONS[ROLES.ADMIN_KONTEN]}
                </p>
              </div>
            </button>

            <button
              type="button"
              disabled={authLoading}
              onClick={() => handleDemoLogin(ROLES.PANITIA_PPDB)}
              className="flex w-full items-start gap-3 rounded-[18px] bg-white p-4 text-left text-[#1F2A24] soft-shadow border border-[#14683B]/15 transition-transform hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer"
            >
              <ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-[#2E9E5B]" />
              <div>
                <p className="text-sm font-extrabold text-[#0B3D24]">Panitia PPDB</p>
                <p className="mt-0.5 text-xs text-[#1F2A24]/75">
                  {ROLE_DESCRIPTIONS[ROLES.PANITIA_PPDB]}
                </p>
              </div>
            </button>
          </div>
        </Card>}
      </div>
    </section>
  );
}

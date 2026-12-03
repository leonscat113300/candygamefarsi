import React, { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { onIdTokenChanged } from 'firebase/auth';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { AdminHeader } from '../../components/admin/AdminHeader';
import { AdminSidebar } from '../../components/admin/AdminSidebar';
import { BrandLogo } from '../../components/shared/BrandLogo';
import { Button } from '../../components/ui/Button';
import { FormInput } from '../../components/ui/FormInput';
import { useContent } from '../../hooks/useContent';
import {
  adminAuth,
  formatAdminDisplayName,
  isPasswordAuthenticatedUser,
  sendAdminPasswordReset,
  signInAdminWithEmailPassword,
  signOutAdminAuth,
} from '../../services/gmailAuth';
import { apiUrl } from '../../utils/api';

export interface AdminOutletContext {
  adminToken: string;
  adminUsername: string;
  authenticated: boolean;
  staticMode: boolean;
  setHeaderMeta: (meta: {
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
  }) => void;
}

export const AdminLayout: React.FC = () => {
  const { store, loading } = useContent();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [adminToken, setAdminToken] = useState('');
  const [adminUsername, setAdminUsername] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [resettingPassword, setResettingPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [staticMode, setStaticMode] = useState(true);
  const [headerMeta, setHeaderMeta] = useState<{
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
  }>({
    title: 'پنل مدیریت کندی گیم',
    subtitle: 'مدیریت محتوای استودیو و فهرست بازی‌ها',
  });

  useEffect(() => {
    let active = true;
    const robotsMeta = document.querySelector('meta[name="robots"]');
    if (robotsMeta) {
      robotsMeta.setAttribute('content', 'noindex, nofollow');
    }

    fetch(apiUrl('/api/health'))
      .then(async (res) => {
        if (!active) return;
        const contentType = res.headers.get('content-type') || '';
        setStaticMode(!(res.ok && contentType.includes('application/json')));
      })
      .catch(() => {
        if (!active) return;
        setStaticMode(true);
      });

    const unsubscribe = onIdTokenChanged(adminAuth, async (user) => {
      if (!active) return;
      if (isPasswordAuthenticatedUser(user) && user) {
        try {
          const token = await user.getIdToken();
          if (!active) return;
          setAdminToken(token);
          setAdminUsername(formatAdminDisplayName(user));
          setAuthenticated(true);
        } catch {
          if (!active) return;
          setAdminToken('');
          setAdminUsername('');
          setAuthenticated(false);
        }
      } else {
        setAdminToken('');
        setAdminUsername('');
        setAuthenticated(false);
      }
      setCheckingSession(false);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  if (loading || !store || checkingSession) {
    return (
      <div className="min-h-screen bg-[#151123] flex items-center justify-center text-[#cbc3d6] text-sm">
        در حال بارگذاری پنل مدیریت کندی گیم...
      </div>
    );
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setAuthError('لطفاً ایمیل یا نام کاربری و رمز عبور خود را وارد کنید.');
      return;
    }

    setSigningIn(true);
    try {
      const user = await signInAdminWithEmailPassword(trimmedUser, password);
      const token = await user.getIdToken();
      setAdminToken(token);
      setAdminUsername(formatAdminDisplayName(user));
      setAuthenticated(true);
      setPassword('');
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'ورود با ایمیل/رمز عبور باید در کنسول فایربیس (Authentication -> Sign-in method -> Email/Password) فعال شود.'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          `دامنه ${window.location.hostname} را به بخش Authorized domains در کنسول فایربیس اضافه کنید.`
        );
      } else if (code === 'auth/too-many-requests') {
        setAuthError(
          'تلاش‌های ناموفق بیش از حد بوده است. لطفاً کمی صبر کنید و دوباره امتحان کنید.'
        );
      } else {
        setAuthError('ایمیل/نام کاربری یا رمز عبور نادرست است. دوباره تلاش کنید.');
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handlePasswordReset = async () => {
    setAuthError('');
    setAuthNotice('');
    const trimmedUser = username.trim();
    if (!trimmedUser || !trimmedUser.includes('@')) {
      setAuthError('ابتدا نشانی ایمیل خود را در فیلد بالا وارد کنید تا لینک بازیابی ارسال شود.');
      return;
    }
    setResettingPassword(true);
    try {
      await sendAdminPasswordReset(trimmedUser);
      setAuthNotice(`لینک بازیابی رمز عبور به ${trimmedUser} ارسال شد.`);
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/operation-not-allowed') {
        setAuthError(
          'ابتدا روش ورود با ایمیل/رمز عبور را در کنسول فایربیس فعال کنید.'
        );
      } else {
        setAuthError('ارسال ایمیل بازیابی رمز عبور ناموفق بود. لطفاً نشانی ایمیل را بررسی کنید.');
      }
    } finally {
      setResettingPassword(false);
    }
  };

  const handleSignOut = async () => {
    await signOutAdminAuth().catch(() => {});
    setAuthenticated(false);
    setAdminToken('');
    setAdminUsername('');
    setUsername('');
    setPassword('');
    setAuthError('');
    setAuthNotice('');
  };

  if (!authenticated) {
    return (
      <div dir="rtl" className="min-h-screen bg-[#151123] text-[#e7defa] flex items-center justify-center p-6 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(118,82,214,0.65) 0%, rgba(21,17,35,0) 70%)',
          }}
        />
        <div className="relative z-10 w-full max-w-md candy-glass-card rounded-[2rem] p-7 sm:p-9 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <BrandLogo />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7652D6]/20 border border-[#BDA7FF]/25 text-xs font-semibold text-[#cebdff]">
              <Lock size={13} />
              <span>بخش خصوصی مدیریت</span>
            </div>
            <h1 className="font-display text-2xl font-bold text-white">
              ورود به پنل مدیریت
            </h1>
            <p className="text-sm text-[#cbc3d6]">
              با ایمیل یا نام کاربری مدیر و رمز عبور وارد شوید.
            </p>
          </div>

          <form onSubmit={handleSignIn} className="space-y-4">
            <FormInput
              label="ایمیل یا نام کاربری"
              dir="ltr"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="ایمیل یا نام کاربری را وارد کنید"
              autoComplete="username"
              required
            />

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="admin-password-input"
                  className="block text-sm font-medium text-[#e7defa]"
                >
                  رمز عبور
                </label>
                <button
                  type="button"
                  onClick={() => void handlePasswordReset()}
                  disabled={resettingPassword}
                  className="text-xs font-medium text-[#cebdff] hover:text-white transition-colors cursor-pointer"
                >
                  {resettingPassword ? 'در حال ارسال...' : 'فراموشی رمز عبور؟'}
                </button>
              </div>
              <div className="relative">
                <input
                  id="admin-password-input"
                  type={showPassword ? 'text' : 'password'}
                  dir="ltr"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبور را وارد کنید"
                  autoComplete="current-password"
                  required
                  className="w-full rounded-2xl bg-[#151123] border border-[#BDA7FF]/20 ps-4 pe-11 py-2.5 text-sm text-[#e7defa] placeholder-[#948e9f] focus:outline-none focus:border-[#BDA7FF] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
                  className="absolute end-3 top-1/2 -translate-y-1/2 p-1 text-[#948e9f] hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {authError ? (
              <p className="text-sm text-[#ffb4ab]" role="alert">
                {authError}
              </p>
            ) : null}

            {authNotice ? (
              <p className="text-sm text-emerald-300" role="status">
                {authNotice}
              </p>
            ) : null}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={signingIn}
              className="w-full"
            >
              {signingIn ? 'در حال ورود...' : 'ورود به پنل مدیریت'}
            </Button>
          </form>

          <div className="pt-2 border-t border-white/10 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#cebdff] hover:text-white transition-colors"
            >
              <ArrowLeft size={15} className="rtl:rotate-180" />
              <span>بازگشت به وب‌سایت کندی گیم</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen flex bg-[#151123] text-[#e7defa]">
      <AdminSidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onSignOut={handleSignOut}
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <AdminHeader
          title={headerMeta.title}
          subtitle={headerMeta.subtitle}
          action={headerMeta.action}
          onOpenSidebar={() => setMobileOpen(true)}
        />
        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          <Outlet
            context={
              {
                adminToken,
                adminUsername,
                authenticated,
                staticMode,
                setHeaderMeta,
              } satisfies AdminOutletContext
            }
          />
        </main>
      </div>
    </div>
  );
};

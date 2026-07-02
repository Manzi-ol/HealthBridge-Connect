'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Globe, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import type { UserRole } from '@/contexts/AuthContext';
import type { Locale } from '@/data/translations';

const roles: { value: UserRole; labelKey: string }[] = [
  { value: 'patient', labelKey: 'patient' },
  { value: 'doctor', labelKey: 'doctor' },
  { value: 'admin', labelKey: 'admin' },
];

const locales: { value: Locale; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'rw', label: 'RW' },
  { value: 'fr', label: 'FR' },
];

export default function RegisterPage() {
  const { t, locale, setLocale } = useLanguage();
  const { register } = useAuth();
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('patient');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('Please fill in all required fields');
      return;
    }
    setSubmitting(true);
    try {
      await register(name, email, password, role, phone);
      const dashboardMap: Record<UserRole, string> = {
        patient: '/patient/dashboard',
        doctor: '/doctor/dashboard',
        admin: '/admin/dashboard',
      };
      router.push(dashboardMap[role]);
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* ─── Left: Form ─── */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 bg-white">
        {/* Language switcher */}
        <div className="absolute top-4 right-4 sm:right-auto sm:left-4 flex items-center gap-1 bg-gray-100 rounded-full p-0.5">
          {locales.map((loc) => (
            <button
              key={loc.value}
              onClick={() => setLocale(loc.value)}
              className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${
                locale === loc.value
                  ? 'bg-cyan-600 text-white'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {loc.label}
            </button>
          ))}
        </div>

        <div className="max-w-sm w-full mx-auto">
          <Link href="/" className="flex items-center gap-2 mb-10">
            <Globe className="w-7 h-7 text-cyan-600" />
            <span className="text-lg font-bold text-gray-900 tracking-tight">
              {t('appName')}
            </span>
          </Link>

          <h1 className="text-2xl font-bold text-gray-900">{t('createAccount')}</h1>
          <p className="mt-1 text-sm text-gray-500">{t('startYourJourney')}</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('fullName')}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition"
                  placeholder="Jean Baptiste"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('email')}
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('phone')}
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition"
                  placeholder="+250 78x xxx xxx"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                {t('password')}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 focus:border-cyan-500 transition"
                  placeholder="********"
                />
              </div>
            </div>

            {/* Role selector */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('role')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((r) => (
                  <button
                    key={r.value}
                    type="button"
                    onClick={() => setRole(r.value)}
                    className={`py-2 text-sm font-medium rounded-xl border transition-all ${
                      role === r.value
                        ? 'bg-cyan-600 text-white border-cyan-600 shadow-sm shadow-cyan-200'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-cyan-300 hover:text-cyan-700'
                    }`}
                  >
                    {t(r.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-300 text-white font-semibold py-2.5 rounded-xl transition-colors shadow-sm shadow-cyan-200"
            >
              {submitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {t('createAccount')}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            {t('alreadyHaveAccount')}{' '}
            <Link href="/auth/login" className="font-medium text-cyan-600 hover:text-cyan-500">
              {t('login')}
            </Link>
          </p>
        </div>
      </div>

      {/* ─── Right: Branding Panel (hidden on mobile) ─── */}
      <div className="hidden lg:flex lg:w-[45%] bg-gradient-to-br from-[#0F172A] to-[#0891B2]/80 items-center justify-center p-12">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-8 rounded-2xl bg-white/10 backdrop-blur flex items-center justify-center">
            <Globe className="w-10 h-10 text-cyan-300" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">{t('joinHealthBridge')}</h2>
          <p className="mt-3 text-base text-cyan-100/80 max-w-xs mx-auto leading-relaxed">
            {t('startYourJourney')}
          </p>
          <div className="mt-10 flex items-center justify-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-white/10 text-cyan-200 rounded-full">
              SDG 3
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-white/10 text-cyan-200 rounded-full">
              SDG 10
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

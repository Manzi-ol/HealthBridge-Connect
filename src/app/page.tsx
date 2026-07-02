'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  BrainCircuit,
  Stethoscope,
  HeartPulse,
  Smartphone,
  Accessibility,
  BarChart3,
  MessageSquareText,
  Cpu,
  ArrowRight,
  Phone,
  Globe,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' as const },
  }),
};

const features = [
  { icon: BrainCircuit, titleKey: 'featureAI', descKey: 'featureAIDesc' },
  { icon: Stethoscope, titleKey: 'featureDoctor', descKey: 'featureDoctorDesc' },
  { icon: HeartPulse, titleKey: 'featureSRH', descKey: 'featureSRHDesc' },
  { icon: Smartphone, titleKey: 'featureUSSD', descKey: 'featureUSSDDesc' },
  { icon: Accessibility, titleKey: 'featureInclusive', descKey: 'featureInclusiveDesc' },
  { icon: BarChart3, titleKey: 'featureData', descKey: 'featureDataDesc' },
];

const steps = [
  { icon: MessageSquareText, label: 'Describe Symptoms', desc: 'Tell us how you feel in your own words' },
  { icon: Cpu, label: 'AI Analysis', desc: 'Our AI engine analyzes your symptoms instantly' },
  { icon: ArrowRight, label: 'Get Guidance', desc: 'Receive a care recommendation: self-care, teleconsult, or emergency' },
  { icon: Phone, label: 'Connect with Doctor', desc: 'Book a teleconsultation if needed' },
];

export default function LandingPage() {
  const { t } = useLanguage();
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      const dashboardMap = {
        patient: '/patient/dashboard',
        doctor: '/doctor/dashboard',
        admin: '/admin/dashboard',
      };
      router.replace(dashboardMap[user.role]);
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F172A]">
        <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* ─── Navbar ─── */}
      <nav className="fixed top-0 w-full z-50 bg-[#0F172A]/90 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Globe className="w-7 h-7 text-cyan-400" />
            <span className="text-lg font-bold text-white tracking-tight">
              {t('appName')}
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm text-gray-300 hover:text-white transition-colors px-3 py-1.5"
            >
              {t('login')}
            </Link>
            <Link
              href="/auth/register"
              className="text-sm bg-cyan-600 hover:bg-cyan-500 text-white px-4 py-1.5 rounded-full transition-colors"
            >
              {t('register')}
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section className="relative pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#0F172A] to-[#0891B2]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(8,145,178,0.15),transparent_60%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 lg:py-44 text-center">
          {/* SDG Pills */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-8"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full backdrop-blur-sm">
              <HeartPulse className="w-3.5 h-3.5" />
              SDG 3 &middot; Good Health
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full backdrop-blur-sm">
              <Accessibility className="w-3.5 h-3.5" />
              SDG 10 &middot; Reduced Inequalities
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight max-w-4xl mx-auto"
          >
            {t('heroTitle')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            {t('heroSubtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/auth/register"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white text-base font-semibold px-8 py-3.5 rounded-full transition-all shadow-lg shadow-cyan-600/25 hover:shadow-cyan-500/30"
            >
              {t('getStarted')}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 text-white hover:bg-white/5 text-base font-medium px-8 py-3.5 rounded-full transition-all"
            >
              {t('learnMore')}
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── Stats Bar ─── */}
      <section className="relative -mt-8 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0F172A] rounded-2xl shadow-xl border border-white/5 grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
            {[
              { value: '14.5M+', label: 'Population Served' },
              { value: '10.5M', label: 'Mobile Users' },
              { value: '58K+', label: 'CHWs' },
              { value: '3', label: 'Languages' },
            ].map((stat) => (
              <div key={stat.label} className="px-4 py-6 text-center">
                <p className="text-2xl sm:text-3xl font-bold text-cyan-400">{stat.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Features Grid ─── */}
      <section id="features" className="py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              {t('features')}
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Everything you need for accessible, AI-powered healthcare in Rwanda.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.titleKey}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUp}
                  className="group relative bg-gray-50 hover:bg-white border border-gray-100 hover:border-cyan-200 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-100/50"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 group-hover:bg-cyan-600 group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Four simple steps to quality healthcare from anywhere in Rwanda.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.label}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUp}
                  className="relative text-center"
                >
                  <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-[#0F172A] text-cyan-400 text-xl font-bold shadow-lg shadow-[#0F172A]/20">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="absolute -top-2 -right-2 sm:right-auto sm:-left-1 w-7 h-7 flex items-center justify-center rounded-full bg-cyan-600 text-white text-xs font-bold">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-gray-900">{step.label}</h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-[#0F172A] text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <Globe className="w-6 h-6 text-cyan-400" />
              <span className="text-white font-bold">{t('appName')}</span>
            </div>
            <p className="text-sm text-center">{t('footerText')}</p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/auth/login" className="hover:text-white transition-colors">
                {t('login')}
              </Link>
              <Link href="/auth/register" className="hover:text-white transition-colors">
                {t('register')}
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} {t('appName')}. {t('allRightsReserved')}.
          </div>
        </div>
      </footer>
    </div>
  );
}

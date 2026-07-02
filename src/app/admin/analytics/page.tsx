'use client';

import {
  Activity,
  TrendingUp,
  TrendingDown,
  MapPin,
  Download,
  Share2,
  Heart,
  Brain,
  Droplets,
  ThermometerSun,
  CalendarDays,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

/* ---------- mock data ---------- */

const diseaseTrends = [
  {
    title: 'Diabetes',
    cases: '2,345',
    change: '+12%',
    direction: 'up' as const,
    icon: Droplets,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    barColor: 'bg-blue-500',
    districts: [
      { name: 'Kigali', pct: 35 },
      { name: 'Musanze', pct: 20 },
      { name: 'Huye', pct: 18 },
      { name: 'Rubavu', pct: 15 },
      { name: 'Nyagatare', pct: 12 },
    ],
  },
  {
    title: 'Hypertension',
    cases: '3,891',
    change: '+8%',
    direction: 'up' as const,
    icon: Heart,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    barColor: 'bg-red-500',
    districts: [
      { name: 'Kigali', pct: 40 },
      { name: 'Huye', pct: 22 },
      { name: 'Musanze', pct: 16 },
      { name: 'Nyagatare', pct: 12 },
      { name: 'Rubavu', pct: 10 },
    ],
  },
  {
    title: 'Mental Health',
    cases: '1,567',
    change: '+23%',
    direction: 'up' as const,
    icon: Brain,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    barColor: 'bg-purple-500',
    districts: [
      { name: 'Kigali', pct: 45 },
      { name: 'Rubavu', pct: 18 },
      { name: 'Musanze', pct: 15 },
      { name: 'Huye', pct: 12 },
      { name: 'Nyagatare', pct: 10 },
    ],
  },
];

const districtData = [
  { district: 'Kigali', population: '1,745,000', activeUsers: '4,230', triageCount: '8,120', ncdRate: '14.2%', srhAccess: '2,340' },
  { district: 'Musanze', population: '530,000', activeUsers: '2,150', triageCount: '4,560', ncdRate: '11.8%', srhAccess: '1,120' },
  { district: 'Huye', population: '382,000', activeUsers: '1,890', triageCount: '3,890', ncdRate: '12.5%', srhAccess: '980' },
  { district: 'Rubavu', population: '405,000', activeUsers: '1,760', triageCount: '3,210', ncdRate: '10.3%', srhAccess: '890' },
  { district: 'Nyagatare', population: '466,000', activeUsers: '1,420', triageCount: '2,780', ncdRate: '9.7%', srhAccess: '670' },
];

const topSymptoms = [
  { name: 'Headache', pct: 45, color: 'bg-[#0891B2]' },
  { name: 'Fever', pct: 38, color: 'bg-blue-500' },
  { name: 'Fatigue', pct: 32, color: 'bg-amber-500' },
  { name: 'Stomach Pain', pct: 25, color: 'bg-orange-500' },
  { name: 'Cough', pct: 22, color: 'bg-red-500' },
];

const monthlyOverview = [
  { month: 'Jan 2026', consultations: 1420, triages: 3890 },
  { month: 'Feb 2026', consultations: 1380, triages: 4120 },
  { month: 'Mar 2026', consultations: 1510, triages: 4350 },
  { month: 'Apr 2026', consultations: 1590, triages: 4580 },
  { month: 'May 2026', consultations: 1620, triages: 4890 },
  { month: 'Jun 2026', consultations: 1412, triages: 4740 },
];

/* ---------- component ---------- */

export default function AnalyticsDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A] flex items-center gap-2">
              <Activity className="h-6 w-6 text-[#0891B2]" />
              Public Health Analytics
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Rwanda &middot; Real-time disease surveillance and health metrics
            </p>
          </div>
          <div className="flex gap-2">
            <button className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-gray-50 transition-colors shadow-sm">
              <Download className="h-4 w-4" /> Export Report
            </button>
            <button className="inline-flex items-center gap-2 rounded-lg bg-[#0891B2] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90 transition-colors shadow-sm">
              <Share2 className="h-4 w-4" /> Share with MoH
            </button>
          </div>
        </div>

        {/* Disease Trend Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {diseaseTrends.map((d) => (
            <div key={d.title} className="rounded-xl border border-gray-200 bg-white shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`rounded-lg p-2.5 ${d.bgColor}`}>
                    <d.icon className={`h-5 w-5 ${d.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">{d.title}</p>
                    <p className="text-2xl font-bold text-[#0F172A]">{d.cases}</p>
                  </div>
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${d.direction === 'up' ? 'text-red-600' : 'text-green-600'}`}>
                  {d.direction === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  {d.change}
                </div>
              </div>
              <p className="text-xs text-gray-400 mb-2">cases flagged &middot; vs. last month</p>

              {/* District distribution bar */}
              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-500">District Distribution</p>
                {d.districts.map((dist) => (
                  <div key={dist.name} className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-20 shrink-0">{dist.name}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${d.barColor}`} style={{ width: `${dist.pct}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 w-8 text-right">{dist.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* District Breakdown */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
              <MapPin className="h-5 w-5 text-[#0891B2]" />
              District Breakdown
            </h2>
          </div>

          {/* Mobile cards */}
          <div className="block lg:hidden divide-y divide-gray-100">
            {districtData.map((d) => (
              <div key={d.district} className="px-4 py-4">
                <p className="font-semibold text-[#0F172A]">{d.district}</p>
                <p className="text-xs text-gray-400 mb-2">Pop. {d.population}</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-teal-50 rounded-lg p-2.5">
                    <p className="text-xs text-gray-500">Active Users</p>
                    <p className="font-semibold text-teal-800">{d.activeUsers}</p>
                  </div>
                  <div className="bg-blue-50 rounded-lg p-2.5">
                    <p className="text-xs text-gray-500">Triages</p>
                    <p className="font-semibold text-blue-800">{d.triageCount}</p>
                  </div>
                  <div className="bg-amber-50 rounded-lg p-2.5">
                    <p className="text-xs text-gray-500">NCD Rate</p>
                    <p className="font-semibold text-amber-800">{d.ncdRate}</p>
                  </div>
                  <div className="bg-pink-50 rounded-lg p-2.5">
                    <p className="text-xs text-gray-500">SRH Access</p>
                    <p className="font-semibold text-pink-800">{d.srhAccess}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                  <th className="px-6 py-3 font-medium">District</th>
                  <th className="px-6 py-3 font-medium">Population</th>
                  <th className="px-6 py-3 font-medium">Active Users</th>
                  <th className="px-6 py-3 font-medium">Triage Count</th>
                  <th className="px-6 py-3 font-medium">NCD Rate</th>
                  <th className="px-6 py-3 font-medium">SRH Access</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {districtData.map((d) => (
                  <tr key={d.district} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#0F172A]">{d.district}</td>
                    <td className="px-6 py-4 text-gray-600">{d.population}</td>
                    <td className="px-6 py-4 text-gray-600">{d.activeUsers}</td>
                    <td className="px-6 py-4 text-gray-600">{d.triageCount}</td>
                    <td className="px-6 py-4">
                      <span className="font-medium text-amber-700">{d.ncdRate}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{d.srhAccess}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Symptoms + Monthly Overview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Top Symptoms */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-5">
            <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2 mb-4">
              <ThermometerSun className="h-5 w-5 text-[#0891B2]" />
              Top Reported Symptoms
            </h2>
            <div className="space-y-4">
              {topSymptoms.map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-[#0F172A]">{s.name}</span>
                    <span className="text-sm font-bold text-gray-600">{s.pct}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${s.color} transition-all duration-500`} style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
              <p className="text-xs text-gray-400 pt-1">Based on 24,567 triage sessions in the last 30 days</p>
            </div>
          </div>

          {/* Monthly Overview */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-[#0891B2]" />
                Monthly Overview
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                    <th className="px-5 py-3 font-medium">Month</th>
                    <th className="px-5 py-3 font-medium">Consultations</th>
                    <th className="px-5 py-3 font-medium">Triages</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {monthlyOverview.map((m) => (
                    <tr key={m.month} className="hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3 font-medium text-[#0F172A]">{m.month}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600">{m.consultations.toLocaleString()}</span>
                          <div className="hidden sm:block flex-1 max-w-[100px] h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-[#0891B2]" style={{ width: `${(m.consultations / 2000) * 100}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-600">{m.triages.toLocaleString()}</span>
                          <div className="hidden sm:block flex-1 max-w-[100px] h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${(m.triages / 5000) * 100}%` }} />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 border-t border-gray-100 flex justify-between text-xs text-gray-400">
              <span>Total: {monthlyOverview.reduce((a, m) => a + m.consultations, 0).toLocaleString()} consultations</span>
              <span>{monthlyOverview.reduce((a, m) => a + m.triages, 0).toLocaleString()} triages</span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

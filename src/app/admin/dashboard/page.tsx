'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  Stethoscope,
  ClipboardCheck,
  Timer,
  Edit3,
  ShieldOff,
  Server,
  Database,
  Radio,
  UserPlus,
  BarChart3,
  Settings,
  Activity,
  Search,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

/* ---------- mock data ---------- */

const stats = [
  { label: 'Active Users', value: '12,450', icon: Users, color: 'bg-teal-50 text-teal-700', iconBg: 'bg-teal-100' },
  { label: 'Total Consultations', value: '8,932', icon: Stethoscope, color: 'bg-blue-50 text-blue-700', iconBg: 'bg-blue-100' },
  { label: 'Triages Completed', value: '24,567', icon: ClipboardCheck, color: 'bg-purple-50 text-purple-700', iconBg: 'bg-purple-100' },
  { label: 'Avg Response Time', value: '4.2 min', icon: Timer, color: 'bg-emerald-50 text-emerald-700', iconBg: 'bg-emerald-100' },
];

const mockUsers = [
  { id: 1, name: 'Mugabo Eric', role: 'Doctor', status: 'Active', district: 'Kigali', joined: '2025-03-15' },
  { id: 2, name: 'Uwase Diane', role: 'Patient', status: 'Active', district: 'Musanze', joined: '2025-06-20' },
  { id: 3, name: 'Niyonzima Clement', role: 'CHW', status: 'Active', district: 'Huye', joined: '2025-01-10' },
  { id: 4, name: 'Mukamana Aline', role: 'Patient', status: 'Inactive', district: 'Rubavu', joined: '2025-04-08' },
  { id: 5, name: 'Habimana Patrick', role: 'Doctor', status: 'Active', district: 'Nyagatare', joined: '2024-11-22' },
  { id: 6, name: 'Ingabire Claire', role: 'Patient', status: 'Active', district: 'Kigali', joined: '2026-01-05' },
  { id: 7, name: 'Ndayisaba Jean', role: 'CHW', status: 'Active', district: 'Muhanga', joined: '2025-08-14' },
  { id: 8, name: 'Mukagatare Rose', role: 'Patient', status: 'Inactive', district: 'Rusizi', joined: '2025-05-30' },
];

const systemHealth = [
  { label: 'API Uptime', value: '99.8%', status: 'healthy' as const, icon: Server },
  { label: 'Database Status', value: 'Healthy', status: 'healthy' as const, icon: Database },
  { label: 'USSD Gateway', value: 'Active', status: 'healthy' as const, icon: Radio },
];

const recentActivity = [
  { time: '2 min ago', action: 'New doctor registered', detail: 'Dr. Iradukunda Faustin -- Gastroenterology', type: 'user' },
  { time: '15 min ago', action: 'USSD triage completed', detail: 'Patient #12,451 from Nyabihu district', type: 'triage' },
  { time: '32 min ago', action: 'SRH channel accessed', detail: 'Anonymous user via USSD *123#', type: 'srh' },
  { time: '1 hr ago', action: 'System update deployed', detail: 'v2.4.1 -- NCD screening algorithm improved', type: 'system' },
  { time: '2 hrs ago', action: 'Consultation completed', detail: 'Dr. Mugabo with Uwase Diane -- UTI', type: 'consult' },
  { time: '3 hrs ago', action: 'New CHW onboarded', detail: 'Mutesi Angelique -- Rwamagana district', type: 'user' },
];

/* ---------- helpers ---------- */

const roleColor: Record<string, string> = {
  Doctor: 'bg-blue-100 text-blue-800',
  Patient: 'bg-teal-100 text-teal-800',
  CHW: 'bg-purple-100 text-purple-800',
};

const statusColor: Record<string, string> = {
  Active: 'bg-green-100 text-green-800',
  Inactive: 'bg-gray-100 text-gray-600',
};

const activityDot: Record<string, string> = {
  user: 'bg-blue-400',
  triage: 'bg-teal-400',
  srh: 'bg-pink-400',
  system: 'bg-amber-400',
  consult: 'bg-green-400',
};

/* ---------- component ---------- */

export default function AdminDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = mockUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.district.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            System overview and user management for HealthBridge Connect.
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className={`rounded-xl border border-gray-100 p-5 shadow-sm ${s.color}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium opacity-80">{s.label}</p>
                  <p className="mt-1 text-3xl font-bold">{s.value}</p>
                </div>
                <div className={`rounded-lg p-3 ${s.iconBg}`}>
                  <s.icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* User Management Table */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
              <Users className="h-5 w-5 text-[#0891B2]" />
              User Management
            </h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search users..."
                className="rounded-lg border border-gray-200 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 w-full sm:w-64"
              />
            </div>
          </div>

          {/* Mobile cards */}
          <div className="block md:hidden divide-y divide-gray-100">
            {filteredUsers.map((u) => (
              <div key={u.id} className="px-4 py-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#0F172A]">{u.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${roleColor[u.role]}`}>{u.role}</span>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[u.status]}`}>{u.status}</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="rounded-lg p-2 text-gray-400 hover:text-[#0891B2] hover:bg-teal-50 transition-colors">
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                      <ShieldOff className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1">{u.district} &middot; Joined {u.joined}</p>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                  <th className="px-6 py-3 font-medium">Name</th>
                  <th className="px-6 py-3 font-medium">Role</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">District</th>
                  <th className="px-6 py-3 font-medium">Joined</th>
                  <th className="px-6 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-[#0F172A] whitespace-nowrap">{u.name}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${roleColor[u.role]}`}>{u.role}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColor[u.status]}`}>{u.status}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{u.district}</td>
                    <td className="px-6 py-4 text-gray-500">{u.joined}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1.5">
                        <button className="rounded-lg p-2 text-gray-400 hover:text-[#0891B2] hover:bg-teal-50 transition-colors" title="Edit">
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button className="rounded-lg p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors" title="Suspend">
                          <ShieldOff className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Health + Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* System Health */}
          <div className="lg:col-span-1 space-y-4">
            <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
              <Activity className="h-5 w-5 text-[#0891B2]" />
              System Health
            </h2>
            {systemHealth.map((s) => (
              <div key={s.label} className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 flex items-center gap-4">
                <div className="rounded-lg bg-gray-50 p-3">
                  <s.icon className="h-5 w-5 text-gray-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[#0F172A]">{s.label}</p>
                  <p className="text-xs text-gray-500">{s.value}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${s.status === 'healthy' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
                  <span className={`text-xs font-medium ${s.status === 'healthy' ? 'text-green-700' : 'text-red-700'}`}>
                    {s.status === 'healthy' ? 'Operational' : 'Down'}
                  </span>
                </div>
              </div>
            ))}

            {/* Quick Actions */}
            <div className="pt-2">
              <h3 className="text-sm font-semibold text-gray-500 mb-3">Quick Actions</h3>
              <div className="grid grid-cols-1 gap-2">
                <button onClick={() => router.push('/admin/users')} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-[#0F172A] hover:bg-teal-50 hover:border-[#0891B2]/30 transition-colors">
                  <UserPlus className="h-4 w-4 text-[#0891B2]" /> Add Doctor
                </button>
                <button onClick={() => router.push('/admin/analytics')} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-[#0F172A] hover:bg-teal-50 hover:border-[#0891B2]/30 transition-colors">
                  <BarChart3 className="h-4 w-4 text-[#0891B2]" /> View Reports
                </button>
                <button onClick={() => router.push('/admin/system-health')} className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white p-3 text-sm font-medium text-[#0F172A] hover:bg-teal-50 hover:border-[#0891B2]/30 transition-colors">
                  <Settings className="h-4 w-4 text-[#0891B2]" /> System Settings
                </button>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="text-lg font-semibold text-[#0F172A]">Recent Activity</h2>
            </div>
            <div className="divide-y divide-gray-50">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-start gap-3 px-6 py-4">
                  <span className={`mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 ${activityDot[a.type]}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0F172A]">{a.action}</p>
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{a.detail}</p>
                  </div>
                  <span className="text-xs text-gray-400 whitespace-nowrap">{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import {
  CalendarDays,
  Pill,
  HeartPulse,
  ClipboardList,
  Stethoscope,
  MessageCircle,
  Lightbulb,
  Activity,
  Clock,
  TrendingUp,
  Droplets,
  Apple,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

const statCards = [
  {
    labelKey: 'appointments',
    value: 'Jul 5, 2026',
    subtitle: 'Dr. Keza Mutoni',
    icon: CalendarDays,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    labelKey: 'medications',
    value: '3',
    subtitle: 'Active prescriptions',
    icon: Pill,
    color: 'bg-green-50 text-green-600',
  },
  {
    label: 'Health Score',
    value: '82%',
    subtitle: 'Good condition',
    icon: HeartPulse,
    color: 'bg-teal-50 text-teal-600',
  },
  {
    label: 'Triage History',
    value: '5',
    subtitle: 'Last 30 days',
    icon: ClipboardList,
    color: 'bg-purple-50 text-purple-600',
  },
];

const quickActions = [
  {
    labelKey: 'startTriage',
    href: '/patient/triage',
    icon: Stethoscope,
    color: 'bg-[#0891B2] hover:bg-[#0891B2]/90',
  },
  {
    labelKey: 'bookConsult',
    href: '/patient/consult',
    icon: MessageCircle,
    color: 'bg-[#0F172A] hover:bg-[#0F172A]/90',
  },
  {
    labelKey: 'healthTips',
    href: '/patient/health-tips',
    icon: Lightbulb,
    color: 'bg-amber-500 hover:bg-amber-600',
  },
];

const recentActivity = [
  {
    title: 'Triage completed',
    description: 'Symptom check: headache and fatigue',
    time: '2 hours ago',
    icon: ClipboardList,
    color: 'text-teal-600 bg-teal-50',
  },
  {
    title: 'Consultation with Dr. Keza',
    description: 'General check-up via video call',
    time: 'Yesterday',
    icon: MessageCircle,
    color: 'text-blue-600 bg-blue-50',
  },
  {
    title: 'Medication reminder',
    description: 'Metformin 500mg — taken',
    time: 'Yesterday',
    icon: Pill,
    color: 'text-green-600 bg-green-50',
  },
  {
    title: 'Health tip read',
    description: 'Benefits of daily walking',
    time: '3 days ago',
    icon: Lightbulb,
    color: 'text-amber-600 bg-amber-50',
  },
];

// NCD mock data: blood pressure readings over 7 days
const bpReadings = [
  { day: 'Mon', systolic: 125, diastolic: 82 },
  { day: 'Tue', systolic: 130, diastolic: 85 },
  { day: 'Wed', systolic: 122, diastolic: 80 },
  { day: 'Thu', systolic: 128, diastolic: 83 },
  { day: 'Fri', systolic: 135, diastolic: 88 },
  { day: 'Sat', systolic: 120, diastolic: 78 },
  { day: 'Sun', systolic: 118, diastolic: 76 },
];

// Blood sugar readings over 7 days (mg/dL)
const sugarReadings = [
  { day: 'Mon', fasting: 95, postMeal: 140 },
  { day: 'Tue', fasting: 102, postMeal: 155 },
  { day: 'Wed', fasting: 90, postMeal: 130 },
  { day: 'Thu', fasting: 98, postMeal: 145 },
  { day: 'Fri', fasting: 105, postMeal: 160 },
  { day: 'Sat', fasting: 88, postMeal: 125 },
  { day: 'Sun', fasting: 92, postMeal: 135 },
];

function BarIndicator({
  value,
  max,
  color,
  label,
}: {
  value: number;
  max: number;
  color: string;
  label: string;
}) {
  const pct = Math.min((value / max) * 100, 100);
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-gray-500 w-8 text-right">{value}</span>
      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function PatientDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();

  return (
    <DashboardLayout>
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
          {t('welcome')}, {user?.name || 'Patient'} 👋
        </h1>
        <p className="text-gray-500 mt-1">
          Here is your health overview for today.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((card, i) => {
          const Icon = card.icon;
          const label = card.labelKey ? t(card.labelKey) : card.label;
          return (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500 font-medium">{label}</p>
                  <p className="text-2xl font-bold text-[#0F172A] mt-1">
                    {card.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{card.subtitle}</p>
                </div>
                <div className={`p-2.5 rounded-lg ${card.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-medium transition-colors ${action.color}`}
              >
                <Icon className="h-4 w-4" />
                {t(action.labelKey)}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Recent activity */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-gray-400" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {recentActivity.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg shrink-0 ${item.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#0F172A]">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                  <span className="text-xs text-gray-400 shrink-0">
                    {item.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily health tip */}
        <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-100 p-6">
          <div className="flex items-center gap-2 mb-3">
            <Apple className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-semibold text-[#0F172A]">
              {t('healthTips')}
            </h2>
          </div>
          <div className="bg-white/70 rounded-lg p-4">
            <h3 className="font-medium text-[#0F172A] text-sm mb-2">
              Eat More Local Fruits
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Rwandan fruits like passion fruit (maracuja), tree tomato
              (ikibiriti), and avocado are rich in vitamins and fiber. Aim for at
              least 3 servings of fresh fruit daily to boost your immune system
              and maintain healthy blood sugar levels.
            </p>
            <div className="mt-3 pt-3 border-t border-teal-100">
              <p className="text-xs text-teal-700 font-medium">
                Tip of the day - Nutrition
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* NCD Tracking */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-[#0F172A] mb-1 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-teal-600" />
          NCD Tracking
        </h2>
        <p className="text-sm text-gray-500 mb-6">
          Weekly blood pressure and blood sugar trends
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Blood Pressure */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4 text-red-500" />
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Blood Pressure (mmHg)
              </h3>
            </div>
            <div className="space-y-3">
              {bpReadings.map((r) => (
                <div key={r.day}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-600 w-10">
                      {r.day}
                    </span>
                    <span className="text-xs text-gray-400">
                      {r.systolic}/{r.diastolic}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          r.systolic > 130
                            ? 'bg-red-400'
                            : r.systolic > 120
                            ? 'bg-amber-400'
                            : 'bg-green-400'
                        }`}
                        style={{
                          width: `${(r.systolic / 180) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          r.diastolic > 85
                            ? 'bg-red-300'
                            : r.diastolic > 80
                            ? 'bg-amber-300'
                            : 'bg-green-300'
                        }`}
                        style={{
                          width: `${(r.diastolic / 120) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
                Normal
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                Elevated
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                High
              </span>
            </div>
          </div>

          {/* Blood Sugar */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="h-4 w-4 text-blue-500" />
              <h3 className="text-sm font-semibold text-[#0F172A]">
                Blood Sugar (mg/dL)
              </h3>
            </div>
            <div className="space-y-3">
              {sugarReadings.map((r) => (
                <div key={r.day}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-600 w-10">
                      {r.day}
                    </span>
                    <span className="text-xs text-gray-400">
                      F: {r.fasting} | PP: {r.postMeal}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          r.fasting > 100
                            ? 'bg-amber-400'
                            : 'bg-blue-400'
                        }`}
                        style={{
                          width: `${(r.fasting / 150) * 100}%`,
                        }}
                      />
                    </div>
                    <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          r.postMeal > 150
                            ? 'bg-amber-400'
                            : 'bg-cyan-400'
                        }`}
                        style={{
                          width: `${(r.postMeal / 200) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                Fasting (normal)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                Post-meal (normal)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                Elevated
              </span>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

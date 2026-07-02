'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Stethoscope,
  MessageSquare,
  Heart,
  Lightbulb,
  Users,
  BarChart3,
  Activity,
  ClipboardList,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth, type UserRole } from '@/contexts/AuthContext';

interface NavItem {
  labelKey: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: Record<UserRole, NavItem[]> = {
  patient: [
    { labelKey: 'dashboard', href: '/patient/dashboard', icon: LayoutDashboard },
    { labelKey: 'triage', href: '/patient/triage', icon: Stethoscope },
    { labelKey: 'consult', href: '/patient/consult', icon: MessageSquare },
    { labelKey: 'srh', href: '/patient/srh', icon: Heart },
    { labelKey: 'healthTips', href: '/patient/health-tips', icon: Lightbulb },
  ],
  doctor: [
    { labelKey: 'dashboard', href: '/doctor/dashboard', icon: LayoutDashboard },
    { labelKey: 'consult', href: '/doctor/consult', icon: MessageSquare },
    { labelKey: 'analytics', href: '/admin/analytics', icon: BarChart3 },
  ],
  admin: [
    { labelKey: 'dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
    { labelKey: 'userManagement', href: '/admin/users', icon: Users },
    { labelKey: 'analytics', href: '/admin/analytics', icon: BarChart3 },
    { labelKey: 'systemHealth', href: '/admin/system-health', icon: Activity },
  ],
};

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const { t } = useLanguage();
  const { user } = useAuth();
  const pathname = usePathname();

  if (!user) return null;

  const items = NAV_ITEMS[user.role] ?? [];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] w-64 border-r border-gray-200 bg-white
          transition-transform duration-200 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Role header */}
          <div className="px-4 py-5 border-b border-gray-100">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              {t(user.role)} {t('dashboard').toLowerCase()}
            </p>
          </div>

          {/* Navigation items */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {items.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? 'bg-[#0891B2]/10 text-[#0891B2]'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-[#0F172A]'
                    }
                  `}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 ${
                      isActive ? 'text-[#0891B2]' : 'text-gray-400'
                    }`}
                  />
                  {t(item.labelKey)}
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="border-t border-gray-100 px-4 py-3">
            <p className="text-xs text-gray-400 text-center">
              {t('appName')} v0.1
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}

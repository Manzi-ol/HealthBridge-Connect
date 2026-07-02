'use client';

import { useState, useCallback } from 'react';
import {
  Server,
  Database,
  Radio,
  Activity,
  Wifi,
  HardDrive,
  Cpu,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RefreshCcw,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface Service {
  label: string;
  value: string;
  status: 'healthy' | 'warning' | 'down';
  icon: React.ElementType;
  response: string;
  lastCheck: string;
}

const buildServices = (): Service[] => [
  { label: 'API Server', value: '99.8% uptime', status: 'healthy', icon: Server, response: `${120 + Math.floor(Math.random() * 40)}ms`, lastCheck: 'just now' },
  { label: 'PostgreSQL Database', value: 'Connected', status: 'healthy', icon: Database, response: `${18 + Math.floor(Math.random() * 15)}ms`, lastCheck: 'just now' },
  { label: 'USSD Gateway (MTN)', value: 'Active', status: 'healthy', icon: Radio, response: `${75 + Math.floor(Math.random() * 30)}ms`, lastCheck: 'just now' },
  { label: 'USSD Gateway (Airtel)', value: 'Active', status: 'healthy', icon: Radio, response: `${80 + Math.floor(Math.random() * 30)}ms`, lastCheck: 'just now' },
  { label: 'SMS Service (Africa\'s Talking)', value: 'Active', status: 'healthy', icon: Wifi, response: `${180 + Math.floor(Math.random() * 60)}ms`, lastCheck: 'just now' },
  { label: 'AI Triage Engine', value: 'Running', status: 'healthy', icon: Cpu, response: `${300 + Math.floor(Math.random() * 80)}ms`, lastCheck: 'just now' },
  { label: 'File Storage (Firebase)', value: 'Connected', status: 'healthy', icon: HardDrive, response: `${50 + Math.floor(Math.random() * 40)}ms`, lastCheck: 'just now' },
  { label: 'Video Call Service', value: Math.random() > 0.3 ? 'Degraded' : 'Active', status: Math.random() > 0.3 ? 'warning' : 'healthy', icon: Activity, response: `${600 + Math.floor(Math.random() * 400)}ms`, lastCheck: 'just now' },
];

const buildResources = () => [
  { label: 'CPU Usage', value: Math.round(25 + Math.random() * 20), max: 100, unit: '%' },
  { label: 'Memory (RAM)', value: +(5 + Math.random() * 3).toFixed(1), max: 16, unit: ' GB' },
  { label: 'Disk Usage', value: Math.round(40 + Math.random() * 15), max: 200, unit: ' GB' },
  { label: 'Bandwidth (24h)', value: +(10 + Math.random() * 8).toFixed(1), max: 50, unit: ' GB' },
];

const metrics = [
  { label: 'Total API Requests (24h)', value: '1,245,678' },
  { label: 'Active WebSocket Connections', value: '342' },
  { label: 'USSD Sessions (24h)', value: '8,901' },
  { label: 'SMS Messages Sent (24h)', value: '3,456' },
  { label: 'Average Response Time', value: '142ms' },
  { label: 'Error Rate (24h)', value: '0.02%' },
];

const recentIncidents = [
  { time: '2026-06-28 14:22', service: 'Video Call Service', issue: 'Latency spike — response time exceeded 800ms', status: 'monitoring', duration: '3 hrs' },
  { time: '2026-06-25 09:10', service: 'SMS Service', issue: 'Airtel SMS gateway timeout — switched to backup', status: 'resolved', duration: '12 min' },
  { time: '2026-06-20 03:45', service: 'Database', issue: 'Scheduled maintenance — read-only mode', status: 'resolved', duration: '45 min' },
];

export default function SystemHealthPage() {
  const { t } = useLanguage();
  const [services, setServices] = useState<Service[]>(buildServices);
  const [serverResources, setServerResources] = useState(buildResources);
  const [refreshing, setRefreshing] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<string>(new Date().toLocaleTimeString());

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setServices(buildServices());
      setServerResources(buildResources());
      setLastRefresh(new Date().toLocaleTimeString());
      setRefreshing(false);
    }, 800);
  }, []);

  const healthyCount = services.filter((s) => s.status === 'healthy').length;
  const warningCount = services.filter((s) => s.status === 'warning').length;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A] flex items-center gap-2">
              <Activity className="h-6 w-6 text-[#0891B2]" />
              {t('systemHealth')}
            </h1>
            <p className="mt-1 text-sm text-gray-500">Real-time monitoring of all HealthBridge Connect services. Last refreshed: {lastRefresh}</p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <RefreshCcw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
            {refreshing ? 'Refreshing...' : 'Refresh'}
          </button>
        </div>

        {/* Overall status */}
        <div className={`rounded-xl border p-4 flex items-center gap-3 ${
          warningCount === 0 ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'
        }`}>
          <CheckCircle2 className={`h-6 w-6 ${warningCount === 0 ? 'text-green-600' : 'text-amber-600'}`} />
          <div>
            <p className={`font-semibold ${warningCount === 0 ? 'text-green-800' : 'text-amber-800'}`}>
              {warningCount === 0 ? 'All Systems Operational' : 'Some Services Degraded'}
            </p>
            <p className={`text-sm ${warningCount === 0 ? 'text-green-600' : 'text-amber-600'}`}>
              {healthyCount} of {services.length} services healthy{warningCount > 0 ? ` · ${warningCount} degraded` : ''}
            </p>
          </div>
        </div>

        {/* Service status grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s) => (
            <div
              key={s.label}
              className={`rounded-xl border p-4 shadow-sm ${
                s.status === 'healthy'
                  ? 'border-gray-200 bg-white'
                  : s.status === 'warning'
                  ? 'border-amber-200 bg-amber-50'
                  : 'border-red-200 bg-red-50'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <s.icon className={`h-5 w-5 ${s.status === 'healthy' ? 'text-gray-500' : s.status === 'warning' ? 'text-amber-600' : 'text-red-600'}`} />
                <div className="flex items-center gap-1.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${
                    s.status === 'healthy' ? 'bg-green-500 animate-pulse' : s.status === 'warning' ? 'bg-amber-500 animate-pulse' : 'bg-red-500 animate-pulse'
                  }`} />
                  <span className={`text-xs font-medium capitalize ${
                    s.status === 'healthy' ? 'text-green-700' : s.status === 'warning' ? 'text-amber-700' : 'text-red-700'
                  }`}>
                    {s.status}
                  </span>
                </div>
              </div>
              <p className="text-sm font-semibold text-[#0F172A]">{s.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{s.value}</p>
              <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
                <span>{s.response}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{s.lastCheck}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Server resources + Metrics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Server Resources</h2>
            <div className="space-y-5">
              {serverResources.map((r) => {
                const pct = (r.value / r.max) * 100;
                const color = pct < 50 ? 'bg-green-500' : pct < 80 ? 'bg-amber-500' : 'bg-red-500';
                return (
                  <div key={r.label}>
                    <div className="flex items-center justify-between text-sm mb-1.5">
                      <span className="font-medium text-[#0F172A]">{r.label}</span>
                      <span className="text-gray-500">{r.value}{r.unit} / {r.max}{r.unit}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-gray-100 overflow-hidden">
                      <div className={`h-full rounded-full ${color} transition-all duration-500`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Platform Metrics (24h)</h2>
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((m) => (
                <div key={m.label} className="rounded-lg bg-gray-50 p-4">
                  <p className="text-xs text-gray-500">{m.label}</p>
                  <p className="text-xl font-bold text-[#0F172A] mt-1">{m.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent incidents */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
          <div className="border-b border-gray-100 px-6 py-4">
            <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              Recent Incidents
            </h2>
          </div>
          <div className="divide-y divide-gray-50">
            {recentIncidents.map((inc, i) => (
              <div key={i} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#0F172A]">{inc.service}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{inc.issue}</p>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-400">{inc.time}</span>
                  <span className="text-gray-400">Duration: {inc.duration}</span>
                  <span className={`font-medium px-2 py-0.5 rounded-full capitalize ${
                    inc.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {inc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

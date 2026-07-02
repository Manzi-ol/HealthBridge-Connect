'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  Stethoscope,
  ClipboardList,
  AlertTriangle,
  Clock,
  Play,
  X,
  BrainCircuit,
  Activity,
  ChevronRight,
  CalendarDays,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

/* ---------- mock data ---------- */

const stats = [
  { label: 'Total Patients', value: '1,247', icon: Users, color: 'bg-teal-50 text-teal-700', iconBg: 'bg-teal-100' },
  { label: "Today's Consultations", value: '8', icon: Stethoscope, color: 'bg-blue-50 text-blue-700', iconBg: 'bg-blue-100' },
  { label: 'Pending Review', value: '3', icon: ClipboardList, color: 'bg-amber-50 text-amber-700', iconBg: 'bg-amber-100' },
  { label: 'NCD Alerts', value: '5', icon: AlertTriangle, color: 'bg-red-50 text-red-700', iconBg: 'bg-red-100' },
];

interface QueuePatient {
  id: number;
  name: string;
  symptoms: string;
  severity: 'Low' | 'Medium' | 'High';
  waitTime: string;
  age: number;
  gender: string;
  triageResult: string;
  history: string;
  recommendedQuestions: string[];
  aiSummary: string;
}

const patientQueue: QueuePatient[] = [
  {
    id: 1,
    name: 'Uwimana Marie',
    symptoms: 'Persistent headache, dizziness, blurred vision',
    severity: 'High',
    waitTime: '12 min',
    age: 45,
    gender: 'Female',
    triageResult: 'Possible hypertensive crisis -- urgent review recommended',
    history: 'Diagnosed hypertension (2023), Type 2 diabetes, on Amlodipine 10mg',
    recommendedQuestions: [
      'Current blood pressure reading?',
      'Any recent medication changes?',
      'History of stroke or TIA?',
      'Salt intake and diet changes recently?',
    ],
    aiSummary:
      'Patient presents with classic hypertensive symptoms. Combined with existing HTN and diabetes history, this warrants urgent BP assessment. Consider medication adjustment and renal function check.',
  },
  {
    id: 2,
    name: 'Ndayisaba Jean',
    symptoms: 'Fever (38.5C), cough, night sweats for 2 weeks',
    severity: 'High',
    waitTime: '8 min',
    age: 32,
    gender: 'Male',
    triageResult: 'Suspected respiratory infection -- TB screening advised',
    history: 'No chronic conditions, previous malaria treatment (2024)',
    recommendedQuestions: [
      'Duration and nature of cough (productive/dry)?',
      'Any known TB contacts?',
      'Weight loss in recent weeks?',
      'HIV status known?',
    ],
    aiSummary:
      'Two-week fever with night sweats and cough in a young adult warrants TB investigation. GeneXpert test recommended. Consider chest X-ray and HIV screening per national guidelines.',
  },
  {
    id: 3,
    name: 'Mukamana Aline',
    symptoms: 'Stomach pain, nausea, missed period',
    severity: 'Medium',
    waitTime: '15 min',
    age: 28,
    gender: 'Female',
    triageResult: 'Possible early pregnancy -- needs confirmation and antenatal assessment',
    history: 'G2P1, previous normal delivery, no chronic conditions',
    recommendedQuestions: [
      'Last menstrual period date?',
      'Any vaginal bleeding or spotting?',
      'Previous pregnancy complications?',
      'Current medications or supplements?',
    ],
    aiSummary:
      'Amenorrhea with GI symptoms in a woman of reproductive age suggests early pregnancy. Recommend urine hCG test and if positive, schedule first antenatal care visit.',
  },
  {
    id: 4,
    name: 'Habimana Patrick',
    symptoms: 'Joint pain, fatigue, frequent urination',
    severity: 'Medium',
    waitTime: '20 min',
    age: 55,
    gender: 'Male',
    triageResult: 'NCD screening recommended -- possible undiagnosed diabetes',
    history: 'Family history of diabetes, BMI 29, sedentary lifestyle',
    recommendedQuestions: [
      'Frequency and volume of urination?',
      'Recent weight changes?',
      'Any tingling or numbness in extremities?',
      'Fasting blood glucose available?',
    ],
    aiSummary:
      'Classic triad of polyuria, fatigue, and arthralgia in a middle-aged male with family history and elevated BMI strongly suggests Type 2 diabetes. Fasting glucose and HbA1c recommended.',
  },
  {
    id: 5,
    name: 'Ingabire Claire',
    symptoms: 'Mild cough, runny nose, sore throat',
    severity: 'Low',
    waitTime: '25 min',
    age: 22,
    gender: 'Female',
    triageResult: 'Likely upper respiratory tract infection -- self-care may suffice',
    history: 'No chronic conditions, up-to-date vaccinations',
    recommendedQuestions: [
      'Duration of symptoms?',
      'Any difficulty breathing or wheezing?',
      'Fever present?',
      'Contact with anyone sick recently?',
    ],
    aiSummary:
      'Symptoms consistent with common cold / URTI. Low severity. Supportive care likely sufficient. Monitor for worsening -- advise return if fever develops or symptoms persist beyond 7 days.',
  },
];

const recentConsultations = [
  { date: '2026-06-30', patient: 'Niyonzima Eric', diagnosis: 'Acute bronchitis', status: 'Completed' },
  { date: '2026-06-30', patient: 'Uwase Diane', diagnosis: 'Urinary tract infection', status: 'Completed' },
  { date: '2026-06-29', patient: 'Mugisha Emmanuel', diagnosis: 'Malaria (P. falciparum)', status: 'Completed' },
  { date: '2026-06-29', patient: 'Kamana Grace', diagnosis: 'Prenatal checkup -- 24 weeks', status: 'Follow-up' },
];

const ncdAlerts = [
  { patient: 'Uwimana Marie', condition: 'Hypertension', alert: 'BP reading 180/110 mmHg -- above threshold', urgency: 'Critical' },
  { patient: 'Habimana Patrick', condition: 'Diabetes Risk', alert: 'Fasting glucose 11.2 mmol/L -- uncontrolled', urgency: 'High' },
  { patient: 'Nsabimana Joseph', condition: 'Diabetes', alert: 'Missed 2 follow-up appointments', urgency: 'Medium' },
  { patient: 'Mukagatare Rose', condition: 'Hypertension', alert: 'Medication refill overdue by 10 days', urgency: 'Medium' },
  { patient: 'Bizimana Claude', condition: 'Asthma', alert: 'Increased inhaler use reported via USSD', urgency: 'Low' },
];

/* ---------- helpers ---------- */

const severityColor: Record<string, string> = {
  Low: 'bg-green-100 text-green-800',
  Medium: 'bg-amber-100 text-amber-800',
  High: 'bg-red-100 text-red-800',
};

const urgencyColor: Record<string, string> = {
  Critical: 'bg-red-100 text-red-800',
  High: 'bg-orange-100 text-orange-800',
  Medium: 'bg-amber-100 text-amber-800',
  Low: 'bg-green-100 text-green-800',
};

/* ---------- component ---------- */

export default function DoctorDashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const [selectedPatient, setSelectedPatient] = useState<QueuePatient | null>(null);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-[#0F172A]">
            {t('welcome')}, {user?.name ?? 'Dr. Mugabo'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {t('doctorDashboardSubtitle') !== 'doctorDashboardSubtitle'
              ? t('doctorDashboardSubtitle')
              : "Here's your practice overview for today."}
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

        {/* Patient Queue + Side Panel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Queue Table */}
          <div className={`rounded-xl border border-gray-200 bg-white shadow-sm ${selectedPatient ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
                <Clock className="h-5 w-5 text-[#0891B2]" />
                Patient Queue
              </h2>
              <p className="text-sm text-gray-500 mt-1">Click a patient to view AI pre-consultation summary</p>
            </div>

            {/* Mobile cards */}
            <div className="block md:hidden divide-y divide-gray-100">
              {patientQueue.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPatient(selectedPatient?.id === p.id ? null : p)}
                  className={`w-full text-left px-4 py-4 hover:bg-gray-50 transition-colors ${selectedPatient?.id === p.id ? 'bg-teal-50' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#0F172A]">{p.name}</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${severityColor[p.severity]}`}>
                      {p.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1 line-clamp-1">{p.symptoms}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {p.waitTime}
                    </span>
                    <span onClick={(e) => { e.stopPropagation(); router.push('/doctor/consult'); }} className="text-xs font-medium text-[#0891B2] flex items-center gap-1">
                      Start Consult <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-gray-500 border-b border-gray-100">
                    <th className="px-6 py-3 font-medium">Patient Name</th>
                    <th className="px-6 py-3 font-medium">Symptoms</th>
                    <th className="px-6 py-3 font-medium">Severity</th>
                    <th className="px-6 py-3 font-medium">Wait Time</th>
                    <th className="px-6 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {patientQueue.map((p) => (
                    <tr
                      key={p.id}
                      onClick={() => setSelectedPatient(selectedPatient?.id === p.id ? null : p)}
                      className={`cursor-pointer hover:bg-gray-50 transition-colors ${selectedPatient?.id === p.id ? 'bg-teal-50' : ''}`}
                    >
                      <td className="px-6 py-4 font-medium text-[#0F172A] whitespace-nowrap">{p.name}</td>
                      <td className="px-6 py-4 text-gray-600 max-w-xs truncate">{p.symptoms}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${severityColor[p.severity]}`}>
                          {p.severity}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> {p.waitTime}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            router.push('/doctor/consult');
                          }}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0891B2] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#0891B2]/90 transition-colors"
                        >
                          <Play className="h-3 w-3" /> Start Consult
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pre-Consultation Summary Panel */}
          {selectedPatient && (
            <div className="lg:col-span-1 rounded-xl border border-[#0891B2]/20 bg-gradient-to-b from-teal-50 to-white shadow-sm">
              <div className="border-b border-[#0891B2]/10 px-5 py-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F172A] flex items-center gap-2">
                  <BrainCircuit className="h-4 w-4 text-[#0891B2]" />
                  AI Pre-Consultation Summary
                </h3>
                <button
                  onClick={() => setSelectedPatient(null)}
                  className="rounded-full p-1 hover:bg-gray-200 transition-colors"
                >
                  <X className="h-4 w-4 text-gray-400" />
                </button>
              </div>
              <div className="p-5 space-y-4 text-sm">
                {/* Patient info */}
                <div>
                  <p className="font-semibold text-[#0F172A]">{selectedPatient.name}</p>
                  <p className="text-gray-500">
                    {selectedPatient.age} yrs, {selectedPatient.gender}
                  </p>
                </div>

                {/* Triage result */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0891B2] mb-1">Triage Result</p>
                  <p className="text-gray-700 bg-white rounded-lg p-3 border border-gray-100">
                    {selectedPatient.triageResult}
                  </p>
                </div>

                {/* AI Summary */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0891B2] mb-1">AI Analysis</p>
                  <p className="text-gray-700 bg-white rounded-lg p-3 border border-gray-100 leading-relaxed">
                    {selectedPatient.aiSummary}
                  </p>
                </div>

                {/* Medical history */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0891B2] mb-1">Medical History</p>
                  <p className="text-gray-700 bg-white rounded-lg p-3 border border-gray-100">
                    {selectedPatient.history}
                  </p>
                </div>

                {/* Recommended questions */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0891B2] mb-1">
                    Recommended Questions
                  </p>
                  <ul className="space-y-1.5">
                    {selectedPatient.recommendedQuestions.map((q, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-700 bg-white rounded-lg p-2.5 border border-gray-100">
                        <ChevronRight className="h-3.5 w-3.5 mt-0.5 text-[#0891B2] shrink-0" />
                        <span>{q}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-gray-400 italic text-center pt-2">
                  AI-generated summary saves ~30% consultation prep time
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom sections */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Recent Consultations */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-[#0891B2]" />
                Recent Consultations
              </h2>
            </div>
            <div className="divide-y divide-gray-50">
              {recentConsultations.map((c, i) => (
                <div key={i} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-medium text-[#0F172A]">{c.patient}</p>
                    <p className="text-sm text-gray-500">{c.diagnosis}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-400">{c.date}</p>
                    <span
                      className={`mt-1 inline-block text-xs font-medium px-2 py-0.5 rounded-full ${
                        c.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {c.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* NCD Monitoring Alerts */}
          <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-6 py-4">
              <h2 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
                <Activity className="h-5 w-5 text-red-500" />
                NCD Monitoring Alerts
              </h2>
            </div>
            <div className="divide-y divide-gray-50">
              {ncdAlerts.map((a, i) => (
                <div key={i} className="px-6 py-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-[#0F172A]">{a.patient}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${urgencyColor[a.urgency]}`}>
                      {a.urgency}
                    </span>
                  </div>
                  <p className="text-xs text-[#0891B2] font-medium mt-0.5">{a.condition}</p>
                  <p className="text-sm text-gray-500 mt-1">{a.alert}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

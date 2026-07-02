'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneCall,
  Send,
  Plus,
  Trash2,
  CheckSquare,
  Square,
  FileText,
  Pill,
  X,
  User,
  Clock,
  AlertTriangle,
  CheckCircle2,
  PhoneOff,
  Monitor,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

const patientInfo = {
  name: 'Uwimana Marie',
  age: 45,
  gender: 'Female',
  phone: '+250 788 123 456',
  triageSummary: 'Persistent headache, dizziness, blurred vision -- Severity: High',
  history: 'Hypertension (2023), Type 2 diabetes, Amlodipine 10mg daily',
};

const initialSymptoms = [
  { id: 1, text: 'Persistent headache (frontal)', checked: true },
  { id: 2, text: 'Dizziness on standing', checked: true },
  { id: 3, text: 'Blurred vision (intermittent)', checked: true },
  { id: 4, text: 'Nausea', checked: false },
  { id: 5, text: 'Chest pain', checked: false },
];

const initialMessages = [
  { id: 1, sender: 'system', text: 'Consultation started. Patient connected.', time: '10:03 AM' },
  { id: 2, sender: 'patient', text: 'Muraho, Doctor. I have been having bad headaches for three days now and sometimes my vision gets blurry.', time: '10:04 AM' },
  { id: 3, sender: 'doctor', text: 'Muraho, Marie. I can see from your triage that your symptoms suggest elevated blood pressure. Have you been taking your Amlodipine regularly?', time: '10:05 AM' },
  { id: 4, sender: 'patient', text: 'I ran out of medication about a week ago and could not get to the health center to refill.', time: '10:06 AM' },
];

const patientAutoReplies = [
  'Yes, the headaches have been getting worse each day.',
  'I have not checked my blood pressure recently, no machine at home.',
  'Sometimes I feel like the room is spinning when I stand up quickly.',
  'I will try to get to the pharmacy tomorrow for the medication.',
  'Thank you Doctor, I understand the instructions.',
  'Should I come back if the symptoms get worse?',
  'I have been drinking more water as you suggested.',
];

interface Medication {
  id: number;
  name: string;
  dosage: string;
  frequency: string;
}

export default function DoctorConsultRoom() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const router = useRouter();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [symptoms, setSymptoms] = useState(initialSymptoms);
  const [diagnosis, setDiagnosis] = useState('Hypertensive urgency secondary to medication non-adherence');
  const [medications, setMedications] = useState<Medication[]>([
    { id: 1, name: 'Amlodipine', dosage: '10mg', frequency: 'Once daily' },
    { id: 2, name: 'Hydrochlorothiazide', dosage: '25mg', frequency: 'Once daily (morning)' },
  ]);
  const [newMed, setNewMed] = useState({ name: '', dosage: '', frequency: '' });
  const [messages, setMessages] = useState(initialMessages);
  const [messageInput, setMessageInput] = useState('');
  const [showSummary, setShowSummary] = useState(false);
  const [consultCompleted, setConsultCompleted] = useState(false);
  const [activeTab, setActiveTab] = useState<'symptoms' | 'diagnosis' | 'prescription'>('symptoms');

  // Call state
  const [callMode, setCallMode] = useState<'video' | 'voice' | 'none'>('video');
  const [callActive, setCallActive] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [callSeconds, setCallSeconds] = useState(0);
  const [screenShare, setScreenShare] = useState(false);
  const [patientVideoOn, setPatientVideoOn] = useState(true);
  const replyIndexRef = useRef(0);

  // Call timer
  useEffect(() => {
    if (!callActive) return;
    const interval = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [callActive]);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const toggleSymptom = (id: number) => {
    setSymptoms((prev) => prev.map((s) => (s.id === id ? { ...s, checked: !s.checked } : s)));
  };

  const addMedication = () => {
    if (!newMed.name.trim()) return;
    setMedications((prev) => [...prev, { id: Date.now(), name: newMed.name, dosage: newMed.dosage, frequency: newMed.frequency }]);
    setNewMed({ name: '', dosage: '', frequency: '' });
  };

  const removeMedication = (id: number) => {
    setMedications((prev) => prev.filter((m) => m.id !== id));
  };

  const sendMessage = useCallback(() => {
    if (!messageInput.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [...prev, { id: Date.now(), sender: 'doctor', text: messageInput, time: now }]);
    setMessageInput('');

    // Patient auto-reply
    setTimeout(() => {
      const reply = patientAutoReplies[replyIndexRef.current % patientAutoReplies.length];
      replyIndexRef.current++;
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: 'patient', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
    }, 1500 + Math.random() * 1500);
  }, [messageInput]);

  const endCall = () => {
    setCallActive(false);
  };

  const startCall = (mode: 'video' | 'voice') => {
    setCallMode(mode);
    setCallActive(true);
    setCallSeconds(0);
    setVideoOn(mode === 'video');
    setMicOn(true);
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'system', text: `${mode === 'video' ? 'Video' : 'Voice'} call resumed.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
  };

  const switchCallMode = (mode: 'video' | 'voice') => {
    setCallMode(mode);
    setVideoOn(mode === 'video');
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: 'system', text: `Switched to ${mode} call.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
  };

  const handleConfirmSave = () => {
    setConsultCompleted(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-4">
        {/* Patient Info Header */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-[#0891B2]/10 flex items-center justify-center shrink-0">
                <User className="h-6 w-6 text-[#0891B2]" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#0F172A]">{patientInfo.name}</h1>
                <p className="text-sm text-gray-500">{patientInfo.age} yrs, {patientInfo.gender} &middot; {patientInfo.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-2 bg-amber-50 rounded-lg p-3 border border-amber-100">
              <AlertTriangle className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-medium text-amber-800">Triage Summary</p>
                <p className="text-xs text-amber-700 mt-0.5">{patientInfo.triageSummary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Left side -- Call + Chat */}
          <div className="lg:col-span-3 space-y-4">
            {/* Video / Voice Call Area */}
            {callActive ? (
              <div className="rounded-xl border border-gray-200 bg-[#0F172A] shadow-sm overflow-hidden">
                {callMode === 'video' ? (
                  <div className="aspect-video flex items-center justify-center relative">
                    {/* Patient video area */}
                    {patientVideoOn ? (
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 flex items-center justify-center">
                        <div className="text-center">
                          <div className="h-24 w-24 rounded-full bg-[#0891B2]/20 border-2 border-[#0891B2]/40 flex items-center justify-center mx-auto mb-3">
                            <span className="text-3xl font-bold text-white/80">UM</span>
                          </div>
                          <p className="text-white/80 font-medium">{patientInfo.name}</p>
                          <p className="text-white/40 text-sm mt-1">Video connected</p>
                        </div>
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                        <div className="text-center">
                          <VideoOff className="h-12 w-12 text-white/30 mx-auto mb-2" />
                          <p className="text-white/50 text-sm">Patient camera off</p>
                        </div>
                      </div>
                    )}
                    {/* Timer overlay */}
                    <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 rounded-full px-3 py-1.5">
                      <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-white text-xs font-mono">{formatTime(callSeconds)}</span>
                    </div>
                    {/* Call quality */}
                    <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 rounded-full px-3 py-1.5">
                      <Volume2 className="h-3 w-3 text-green-400" />
                      <span className="text-green-400 text-xs">Good</span>
                    </div>
                    {/* Self-view */}
                    <div className="absolute bottom-3 right-3 w-28 h-20 sm:w-36 sm:h-24 rounded-lg border border-gray-600 overflow-hidden">
                      {videoOn ? (
                        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                          <p className="text-white/50 text-xs">Dr. {user?.name ?? 'You'}</p>
                        </div>
                      ) : (
                        <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                          <VideoOff className="h-5 w-5 text-white/30" />
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Voice call UI */
                  <div className="py-16 flex flex-col items-center justify-center">
                    <div className="h-28 w-28 rounded-full bg-[#0891B2]/20 border-2 border-[#0891B2]/40 flex items-center justify-center mb-4 animate-pulse">
                      <PhoneCall className="h-12 w-12 text-[#0891B2]" />
                    </div>
                    <p className="text-white/80 font-medium text-lg">{patientInfo.name}</p>
                    <p className="text-white/40 text-sm mt-1">Voice call active</p>
                    <div className="flex items-center gap-2 mt-3 bg-black/30 rounded-full px-4 py-1.5">
                      <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      <span className="text-white font-mono text-sm">{formatTime(callSeconds)}</span>
                    </div>
                    {/* Audio visualization bars */}
                    <div className="flex items-end gap-1 mt-4 h-8">
                      {[3, 5, 8, 4, 7, 3, 6, 4, 5, 7, 3, 5].map((h, i) => (
                        <div
                          key={i}
                          className="w-1 bg-[#0891B2] rounded-full animate-pulse"
                          style={{ height: `${h * 3}px`, animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Call Controls */}
                <div className="flex items-center justify-center gap-3 p-4 bg-[#0F172A]/90 border-t border-white/5">
                  <button
                    onClick={() => setMicOn(!micOn)}
                    className={`rounded-full p-3 transition-colors ${micOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
                    title={micOn ? 'Mute' : 'Unmute'}
                  >
                    {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
                  </button>
                  <button
                    onClick={() => {
                      if (callMode === 'video') {
                        setVideoOn(!videoOn);
                      } else {
                        switchCallMode('video');
                      }
                    }}
                    className={`rounded-full p-3 transition-colors ${callMode === 'video' && videoOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
                    title={callMode === 'video' ? (videoOn ? 'Turn off camera' : 'Turn on camera') : 'Switch to video'}
                  >
                    {callMode === 'video' && videoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
                  </button>
                  {callMode === 'video' && (
                    <button
                      onClick={() => switchCallMode('voice')}
                      className="rounded-full p-3 bg-gray-700 hover:bg-gray-600 text-white transition-colors"
                      title="Switch to voice only"
                    >
                      <PhoneCall className="h-5 w-5" />
                    </button>
                  )}
                  <button
                    onClick={() => setScreenShare(!screenShare)}
                    className={`rounded-full p-3 transition-colors ${screenShare ? 'bg-[#0891B2] text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
                    title={screenShare ? 'Stop sharing' : 'Share screen'}
                  >
                    <Monitor className="h-5 w-5" />
                  </button>
                  <button
                    onClick={endCall}
                    className="rounded-full p-3 bg-red-600 hover:bg-red-700 text-white transition-colors"
                    title="End call"
                  >
                    <Phone className="h-5 w-5 rotate-[135deg]" />
                  </button>
                </div>
              </div>
            ) : (
              /* Call ended / start call */
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-8 text-center">
                <PhoneOff className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600 font-medium mb-1">Call ended</p>
                <p className="text-sm text-gray-400 mb-4">Duration: {formatTime(callSeconds)}</p>
                <div className="flex justify-center gap-3">
                  <button onClick={() => startCall('video')} className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0891B2] text-white text-sm font-medium rounded-lg hover:bg-[#0891B2]/90 transition-colors">
                    <Video className="h-4 w-4" /> Resume Video Call
                  </button>
                  <button onClick={() => startCall('voice')} className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    <PhoneCall className="h-4 w-4" /> Resume Voice Call
                  </button>
                </div>
              </div>
            )}

            {/* Chat */}
            <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="border-b border-gray-100 px-4 py-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#0F172A]">Chat Messages</h2>
                <span className="text-xs text-gray-400">{messages.length} messages</span>
              </div>
              <div className="h-52 overflow-y-auto p-4 space-y-3">
                {messages.map((m) => (
                  <div key={m.id} className={`flex ${m.sender === 'doctor' ? 'justify-end' : m.sender === 'system' ? 'justify-center' : 'justify-start'}`}>
                    {m.sender === 'system' ? (
                      <p className="text-xs text-gray-400 bg-gray-50 rounded-full px-3 py-1">{m.text}</p>
                    ) : (
                      <div className={`max-w-[80%] rounded-xl px-4 py-2.5 ${m.sender === 'doctor' ? 'bg-[#0891B2] text-white rounded-br-sm' : 'bg-gray-100 text-gray-800 rounded-bl-sm'}`}>
                        <p className="text-sm">{m.text}</p>
                        <p className={`text-xs mt-1 ${m.sender === 'doctor' ? 'text-white/60' : 'text-gray-400'}`}>{m.time}</p>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>
              <div className="border-t border-gray-100 p-3 flex gap-2">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 focus:border-[#0891B2]"
                />
                <button onClick={sendMessage} className="rounded-lg bg-[#0891B2] p-2.5 text-white hover:bg-[#0891B2]/90 transition-colors">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right side -- Consultation Tools */}
          <div className="lg:col-span-2 space-y-4">
            {/* Tab Navigation */}
            <div className="flex rounded-lg border border-gray-200 bg-white overflow-hidden">
              {(['symptoms', 'diagnosis', 'prescription'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 px-3 py-2.5 text-xs font-medium capitalize transition-colors ${activeTab === tab ? 'bg-[#0891B2] text-white' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  {tab === 'symptoms' && <CheckSquare className="h-3.5 w-3.5 inline mr-1" />}
                  {tab === 'diagnosis' && <FileText className="h-3.5 w-3.5 inline mr-1" />}
                  {tab === 'prescription' && <Pill className="h-3.5 w-3.5 inline mr-1" />}
                  {tab}
                </button>
              ))}
            </div>

            {/* Symptoms Tab */}
            {activeTab === 'symptoms' && (
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-5">
                <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Symptoms Checklist</h3>
                <p className="text-xs text-gray-400 mb-3">Pre-filled from AI triage. Confirm or update.</p>
                <div className="space-y-2">
                  {symptoms.map((s) => (
                    <button key={s.id} onClick={() => toggleSymptom(s.id)} className="flex items-center gap-2.5 w-full text-left rounded-lg border border-gray-100 p-3 hover:bg-gray-50 transition-colors">
                      {s.checked ? <CheckSquare className="h-4 w-4 text-[#0891B2] shrink-0" /> : <Square className="h-4 w-4 text-gray-300 shrink-0" />}
                      <span className={`text-sm ${s.checked ? 'text-[#0F172A]' : 'text-gray-400'}`}>{s.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Diagnosis Tab */}
            {activeTab === 'diagnosis' && (
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-5">
                <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Diagnosis</h3>
                <textarea
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  rows={4}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 focus:border-[#0891B2] resize-none"
                  placeholder="Enter diagnosis..."
                />
                <div className="mt-3 bg-teal-50 rounded-lg p-3 border border-teal-100">
                  <p className="text-xs font-medium text-[#0891B2] mb-1">AI Suggestion</p>
                  <p className="text-xs text-gray-600">
                    Based on symptom pattern and medical history, consider: Hypertensive urgency (ICD-10: I16.0).
                    Patient&apos;s medication gap of ~7 days aligns with symptom onset timeline.
                  </p>
                </div>
                <div className="mt-3">
                  <label className="text-xs font-medium text-gray-500">Additional Notes</label>
                  <textarea
                    rows={2}
                    className="mt-1 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50 focus:border-[#0891B2] resize-none"
                    placeholder="Clinical notes..."
                    defaultValue="Patient reports running out of Amlodipine 7 days ago. Recommend BP monitoring and medication adherence counseling."
                  />
                </div>
              </div>
            )}

            {/* Prescription Tab */}
            {activeTab === 'prescription' && (
              <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-5">
                <h3 className="text-sm font-semibold text-[#0F172A] mb-3">Prescription</h3>
                <div className="space-y-2 mb-4">
                  {medications.map((m) => (
                    <div key={m.id} className="flex items-center justify-between rounded-lg border border-gray-100 p-3 bg-gray-50">
                      <div>
                        <p className="text-sm font-medium text-[#0F172A]">{m.name}</p>
                        <p className="text-xs text-gray-500">{m.dosage} &middot; {m.frequency}</p>
                      </div>
                      <button onClick={() => removeMedication(m.id)} className="rounded p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-100 pt-3">
                  <p className="text-xs font-medium text-gray-500 mb-2">Add Medication</p>
                  <div className="space-y-2">
                    <input type="text" value={newMed.name} onChange={(e) => setNewMed({ ...newMed, name: e.target.value })} placeholder="Medication name" className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                    <div className="grid grid-cols-2 gap-2">
                      <input type="text" value={newMed.dosage} onChange={(e) => setNewMed({ ...newMed, dosage: e.target.value })} placeholder="Dosage" className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                      <input type="text" value={newMed.frequency} onChange={(e) => setNewMed({ ...newMed, frequency: e.target.value })} placeholder="Frequency" className="rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/50" />
                    </div>
                    <button onClick={addMedication} className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border-2 border-dashed border-gray-300 py-2 text-sm text-gray-500 hover:border-[#0891B2] hover:text-[#0891B2] transition-colors">
                      <Plus className="h-4 w-4" /> Add Medication
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Complete Consultation Button */}
            <button onClick={() => setShowSummary(true)} className="w-full rounded-xl bg-[#0891B2] py-3 text-sm font-semibold text-white hover:bg-[#0891B2]/90 transition-colors shadow-sm">
              Complete Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => !consultCompleted && setShowSummary(false)}>
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {consultCompleted ? (
              /* Success state */
              <div className="px-6 py-10 text-center">
                <div className="mx-auto h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
                <h2 className="text-xl font-bold text-[#0F172A] mb-2">Consultation Saved</h2>
                <p className="text-sm text-gray-500 mb-1">Patient: {patientInfo.name}</p>
                <p className="text-sm text-gray-500 mb-1">Diagnosis: {diagnosis}</p>
                <p className="text-sm text-gray-500 mb-4">{medications.length} medication(s) prescribed</p>
                <div className="bg-green-50 rounded-lg p-3 border border-green-100 text-sm text-green-700 mb-6">
                  Consultation notes, prescription, and follow-up reminders have been saved to the patient&apos;s record.
                </div>
                <div className="flex gap-3">
                  <button onClick={() => router.push('/doctor/dashboard')} className="flex-1 rounded-lg bg-[#0891B2] py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90 transition-colors">
                    Back to Dashboard
                  </button>
                  <button onClick={() => { setShowSummary(false); setConsultCompleted(false); }} className="flex-1 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    View Notes
                  </button>
                </div>
              </div>
            ) : (
              /* Summary review */
              <>
                <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                  <h2 className="text-lg font-bold text-[#0F172A]">Consultation Summary</h2>
                  <button onClick={() => setShowSummary(false)} className="rounded-full p-1.5 hover:bg-gray-100 transition-colors">
                    <X className="h-5 w-5 text-gray-400" />
                  </button>
                </div>
                <div className="px-6 py-5 space-y-4 text-sm">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Patient</p>
                    <p className="text-[#0F172A] font-medium">{patientInfo.name} &middot; {patientInfo.age} yrs, {patientInfo.gender}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Call Duration</p>
                    <p className="text-[#0F172A] font-medium">{formatTime(callSeconds)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Confirmed Symptoms</p>
                    <ul className="space-y-1">
                      {symptoms.filter((s) => s.checked).map((s) => (
                        <li key={s.id} className="flex items-center gap-2 text-gray-700">
                          <CheckSquare className="h-3.5 w-3.5 text-[#0891B2]" /> {s.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Diagnosis</p>
                    <p className="text-gray-700 bg-gray-50 rounded-lg p-3">{diagnosis}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Prescription</p>
                    <div className="space-y-2">
                      {medications.map((m) => (
                        <div key={m.id} className="bg-gray-50 rounded-lg p-3">
                          <p className="font-medium text-[#0F172A]">{m.name}</p>
                          <p className="text-xs text-gray-500">{m.dosage} &middot; {m.frequency}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-3 pt-2">
                    <button onClick={() => setShowSummary(false)} className="flex-1 rounded-lg border border-gray-200 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                      Edit
                    </button>
                    <button onClick={handleConfirmSave} className="flex-1 rounded-lg bg-[#0891B2] py-2.5 text-sm font-medium text-white hover:bg-[#0891B2]/90 transition-colors">
                      Confirm & Save
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

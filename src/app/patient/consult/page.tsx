'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Star,
  Video,
  VideoOff,
  PhoneCall,
  PhoneOff,
  MessageSquare,
  X,
  Clock,
  CheckCircle2,
  Circle,
  Send,
  Calendar,
  User,
  XCircle,
  Mic,
  MicOff,
  Volume2,
  Monitor,
  Phone,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  online: boolean;
  rating: number;
  reviews: number;
  avatar: string;
}

const doctors: Doctor[] = [
  { id: '1', name: 'Dr. Keza Mutoni', specialization: 'General Practice', online: true, rating: 4.8, reviews: 124, avatar: 'KM' },
  { id: '2', name: 'Dr. Jean Habimana', specialization: 'Internal Medicine', online: true, rating: 4.9, reviews: 98, avatar: 'JH' },
  { id: '3', name: 'Dr. Aline Uwimana', specialization: 'Pediatrics', online: false, rating: 4.7, reviews: 156, avatar: 'AU' },
  { id: '4', name: 'Dr. Patrick Niyonzima', specialization: 'Mental Health', online: true, rating: 4.6, reviews: 73, avatar: 'PN' },
];

interface Consultation {
  id: string;
  doctor: string;
  date: string;
  time: string;
  type: 'video' | 'voice' | 'chat';
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}

const initialConsultations: Consultation[] = [
  { id: '1', doctor: 'Dr. Keza Mutoni', date: 'Jun 25, 2026', time: '10:00 AM', type: 'video', status: 'completed', notes: 'General checkup. Blood pressure normal.' },
  { id: '2', doctor: 'Dr. Jean Habimana', date: 'Jun 18, 2026', time: '2:30 PM', type: 'chat', status: 'completed', notes: 'Follow-up on lab results. All within normal range.' },
  { id: '3', doctor: 'Dr. Keza Mutoni', date: 'Jul 5, 2026', time: '9:00 AM', type: 'video', status: 'upcoming' },
  { id: '4', doctor: 'Dr. Aline Uwimana', date: 'Jun 10, 2026', time: '11:00 AM', type: 'voice', status: 'cancelled' },
];

interface ChatMsg {
  id: string;
  sender: 'user' | 'doctor' | 'system';
  text: string;
  time: string;
}

const doctorReplies = [
  'I understand. Can you tell me more about when this started?',
  'Thank you for sharing. Let me look into that for you.',
  'That is quite common. I would recommend monitoring it for a few days.',
  'I will prescribe something for that. Please make sure to take it with food.',
  'How long have you been experiencing these symptoms?',
  'Have you taken any medication for this?',
  'I recommend we schedule a follow-up in one week.',
];

const timeSlots = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
const availableDates = ['Jul 1, 2026', 'Jul 2, 2026', 'Jul 3, 2026', 'Jul 4, 2026', 'Jul 5, 2026', 'Jul 7, 2026', 'Jul 8, 2026'];

export default function ConsultPage() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Booking
  const [bookingDoctor, setBookingDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingType, setBookingType] = useState<'video' | 'voice' | 'chat'>('video');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [consultations, setConsultations] = useState(initialConsultations);

  // Active consultation
  const [activeConsult, setActiveConsult] = useState(false);
  const [consultMode, setConsultMode] = useState<'video' | 'voice' | 'chat'>('chat');
  const [activeDoctor] = useState(doctors[0]);
  const [consultMessages, setConsultMessages] = useState<ChatMsg[]>([
    { id: '0', sender: 'system', text: 'Consultation started with Dr. Keza Mutoni.', time: '10:00 AM' },
    { id: '1', sender: 'doctor', text: 'Hello! How can I help you today?', time: '10:00 AM' },
  ]);
  const [chatInput, setChatInput] = useState('');
  const replyIdx = useRef(0);

  // Call controls
  const [videoOn, setVideoOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [callSeconds, setCallSeconds] = useState(0);
  const [callActive, setCallActive] = useState(false);

  // Timer
  useEffect(() => {
    if (!callActive) return;
    const iv = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, [callActive]);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [consultMessages]);

  const fmt = (sec: number) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleBook = (doctor: Doctor) => {
    setBookingDoctor(doctor);
    setSelectedDate('');
    setSelectedTime('');
    setBookingType('video');
    setBookingConfirmed(false);
  };

  const confirmBooking = () => {
    if (selectedDate && selectedTime) {
      setBookingConfirmed(true);
      setConsultations((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          doctor: bookingDoctor!.name,
          date: selectedDate,
          time: selectedTime,
          type: bookingType,
          status: 'upcoming',
        },
      ]);
    }
  };

  const sendChatMessage = () => {
    if (!chatInput.trim()) return;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConsultMessages((prev) => [...prev, { id: Date.now().toString(), sender: 'user', text: chatInput.trim(), time: now }]);
    setChatInput('');
    setTimeout(() => {
      const reply = doctorReplies[replyIdx.current % doctorReplies.length];
      replyIdx.current++;
      setConsultMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), sender: 'doctor', text: reply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
    }, 1200 + Math.random() * 1200);
  };

  const startConsultation = (mode: 'video' | 'voice' | 'chat') => {
    setConsultMode(mode);
    setActiveConsult(true);
    if (mode !== 'chat') {
      setCallActive(true);
      setCallSeconds(0);
      setVideoOn(mode === 'video');
      setMicOn(true);
    }
    setConsultMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: 'system', text: `${mode === 'video' ? 'Video' : mode === 'voice' ? 'Voice' : 'Chat'} session started.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
  };

  const switchMode = (mode: 'video' | 'voice' | 'chat') => {
    if (mode === consultMode) return;
    setConsultMode(mode);
    if (mode === 'chat') {
      setCallActive(false);
    } else {
      setCallActive(true);
      setVideoOn(mode === 'video');
    }
    setConsultMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: 'system', text: `Switched to ${mode} mode.`, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
    ]);
  };

  const endConsultation = () => {
    setActiveConsult(false);
    setCallActive(false);
  };

  const statusBadge = (status: Consultation['status']) => {
    const cfg = {
      upcoming: { icon: Clock, cls: 'bg-blue-100 text-blue-700', label: 'Upcoming' },
      completed: { icon: CheckCircle2, cls: 'bg-green-100 text-green-700', label: 'Completed' },
      cancelled: { icon: XCircle, cls: 'bg-red-100 text-red-700', label: 'Cancelled' },
    }[status];
    const Icon = cfg.icon;
    return (
      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${cfg.cls}`}>
        <Icon className="h-3 w-3" /> {cfg.label}
      </span>
    );
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#0F172A]">{t('consultTitle')}</h1>
          <p className="text-gray-500 mt-1">{t('consultSubtitle')}</p>
        </div>

        {/* Available Doctors */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Available Doctors</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {doctors.map((doc) => (
              <div key={doc.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-12 w-12 rounded-full bg-[#0891B2] flex items-center justify-center text-white font-bold text-sm">{doc.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0F172A] truncate">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.specialization}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`flex items-center gap-1 text-xs ${doc.online ? 'text-green-600' : 'text-gray-400'}`}>
                    <Circle className={`h-2 w-2 ${doc.online ? 'fill-green-500 text-green-500' : 'fill-gray-300 text-gray-300'}`} />
                    {doc.online ? 'Online' : 'Offline'}
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-xs font-medium text-gray-700">{doc.rating}</span>
                    <span className="text-xs text-gray-400">({doc.reviews})</span>
                  </div>
                </div>
                <button
                  onClick={() => handleBook(doc)}
                  disabled={!doc.online}
                  className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${doc.online ? 'bg-[#0891B2] text-white hover:bg-[#0891B2]/90' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                >
                  {doc.online ? t('bookConsult') : 'Unavailable'}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Active Consultation */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">Active Consultation</h2>
          {activeConsult ? (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {/* Header */}
              <div className="bg-[#0F172A] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-[#0891B2] flex items-center justify-center text-white text-sm font-bold">{activeDoctor.avatar}</div>
                  <div>
                    <p className="text-white font-medium text-sm">{activeDoctor.name}</p>
                    <p className="text-white/60 text-xs">{consultMode === 'chat' ? 'Chat session' : `${consultMode} call active`}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {/* Mode switch buttons */}
                  <button onClick={() => switchMode('chat')} className={`p-2 rounded-lg transition-colors ${consultMode === 'chat' ? 'bg-[#0891B2] text-white' : 'bg-white/10 text-white hover:bg-white/20'}`} title="Chat">
                    <MessageSquare className="h-4 w-4" />
                  </button>
                  <button onClick={() => switchMode('voice')} className={`p-2 rounded-lg transition-colors ${consultMode === 'voice' ? 'bg-[#0891B2] text-white' : 'bg-white/10 text-white hover:bg-white/20'}`} title="Voice call">
                    <PhoneCall className="h-4 w-4" />
                  </button>
                  <button onClick={() => switchMode('video')} className={`p-2 rounded-lg transition-colors ${consultMode === 'video' ? 'bg-[#0891B2] text-white' : 'bg-white/10 text-white hover:bg-white/20'}`} title="Video call">
                    <Video className="h-4 w-4" />
                  </button>
                  <button onClick={endConsultation} className="p-2 rounded-lg bg-red-500/80 text-white hover:bg-red-500 transition-colors" title="End session">
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Video / Voice call area */}
              {consultMode !== 'chat' && callActive && (
                <div className="bg-[#0F172A]">
                  {consultMode === 'video' ? (
                    <div className="aspect-video max-h-[300px] flex items-center justify-center relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 flex items-center justify-center">
                        <div className="text-center">
                          <div className="h-20 w-20 rounded-full bg-[#0891B2]/20 border-2 border-[#0891B2]/40 flex items-center justify-center mx-auto mb-3">
                            <span className="text-2xl font-bold text-white/80">{activeDoctor.avatar}</span>
                          </div>
                          <p className="text-white/80 font-medium">{activeDoctor.name}</p>
                        </div>
                      </div>
                      {/* Timer */}
                      <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 rounded-full px-3 py-1.5">
                        <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                        <span className="text-white text-xs font-mono">{fmt(callSeconds)}</span>
                      </div>
                      {/* Quality */}
                      <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 rounded-full px-3 py-1.5">
                        <Volume2 className="h-3 w-3 text-green-400" />
                        <span className="text-green-400 text-xs">Good</span>
                      </div>
                      {/* Self-view */}
                      <div className="absolute bottom-3 right-3 w-24 h-16 sm:w-32 sm:h-20 rounded-lg border border-gray-600 overflow-hidden">
                        {videoOn ? (
                          <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                            <p className="text-white/50 text-xs">{user?.name ?? 'You'}</p>
                          </div>
                        ) : (
                          <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                            <VideoOff className="h-4 w-4 text-white/30" />
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* Voice call */
                    <div className="py-10 flex flex-col items-center justify-center">
                      <div className="h-20 w-20 rounded-full bg-[#0891B2]/20 border-2 border-[#0891B2]/40 flex items-center justify-center mb-3 animate-pulse">
                        <PhoneCall className="h-8 w-8 text-[#0891B2]" />
                      </div>
                      <p className="text-white/80 font-medium">{activeDoctor.name}</p>
                      <p className="text-white/40 text-sm mt-1">Voice call</p>
                      <div className="flex items-center gap-2 mt-2 bg-black/30 rounded-full px-3 py-1">
                        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-white font-mono text-sm">{fmt(callSeconds)}</span>
                      </div>
                      <div className="flex items-end gap-1 mt-3 h-6">
                        {[3, 5, 7, 4, 6, 3, 5, 4, 6, 7, 3, 5].map((h, i) => (
                          <div key={i} className="w-1 bg-[#0891B2] rounded-full animate-pulse" style={{ height: `${h * 2.5}px`, animationDelay: `${i * 0.1}s` }} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Call controls */}
                  <div className="flex items-center justify-center gap-3 p-3 bg-[#0F172A]/90 border-t border-white/5">
                    <button onClick={() => setMicOn(!micOn)} className={`rounded-full p-2.5 transition-colors ${micOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 text-white'}`}>
                      {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                    </button>
                    {consultMode === 'video' && (
                      <button onClick={() => setVideoOn(!videoOn)} className={`rounded-full p-2.5 transition-colors ${videoOn ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-red-500 text-white'}`}>
                        {videoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                      </button>
                    )}
                    <button onClick={() => { setCallActive(false); switchMode('chat'); }} className="rounded-full p-2.5 bg-red-600 hover:bg-red-700 text-white transition-colors">
                      <Phone className="h-4 w-4 rotate-[135deg]" />
                    </button>
                  </div>
                </div>
              )}

              {/* Chat messages */}
              <div className="h-56 overflow-y-auto p-4 space-y-3 bg-gray-50">
                {consultMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : msg.sender === 'system' ? 'justify-center' : 'justify-start'}`}>
                    {msg.sender === 'system' ? (
                      <p className="text-xs text-gray-400 bg-gray-100 rounded-full px-3 py-1">{msg.text}</p>
                    ) : (
                      <div className={`max-w-[70%] px-3 py-2 rounded-xl text-sm ${msg.sender === 'user' ? 'bg-[#0891B2] text-white rounded-br-sm' : 'bg-white border border-gray-200 text-[#0F172A] rounded-bl-sm'}`}>
                        <p>{msg.text}</p>
                        <p className={`text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-white/60' : 'text-gray-400'}`}>{msg.time}</p>
                      </div>
                    )}
                  </div>
                ))}
                <div ref={chatEndRef} />
              </div>

              {/* Chat input */}
              <div className="border-t border-gray-200 px-4 py-3 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendChatMessage()}
                  placeholder="Type a message..."
                  className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/30 focus:border-[#0891B2]"
                />
                <button onClick={sendChatMessage} disabled={!chatInput.trim()} className="h-10 w-10 rounded-full bg-[#0891B2] flex items-center justify-center text-white hover:bg-[#0891B2]/90 disabled:opacity-40">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <MessageSquare className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 text-sm mb-4">No active consultation right now.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <button onClick={() => startConsultation('video')} className="inline-flex items-center gap-2 px-4 py-2 bg-[#0891B2] text-white text-sm font-medium rounded-lg hover:bg-[#0891B2]/90 transition-colors">
                  <Video className="h-4 w-4" /> Start Video Call
                </button>
                <button onClick={() => startConsultation('voice')} className="inline-flex items-center gap-2 px-4 py-2 border border-[#0891B2] text-[#0891B2] text-sm font-medium rounded-lg hover:bg-teal-50 transition-colors">
                  <PhoneCall className="h-4 w-4" /> Start Voice Call
                </button>
                <button onClick={() => startConsultation('chat')} className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  <MessageSquare className="h-4 w-4" /> Start Chat
                </button>
              </div>
            </div>
          )}
        </section>

        {/* My Consultations */}
        <section>
          <h2 className="text-lg font-semibold text-[#0F172A] mb-4">My Consultations</h2>
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Mobile cards */}
            <div className="block md:hidden divide-y divide-gray-100">
              {consultations.map((c) => (
                <div key={c.id} className="px-4 py-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-[#0F172A] text-sm">{c.doctor}</p>
                    {statusBadge(c.status)}
                  </div>
                  <p className="text-xs text-gray-500">{c.date} at {c.time}</p>
                  <span className="inline-flex items-center gap-1 text-xs text-gray-500 mt-1">
                    {c.type === 'video' ? <Video className="h-3 w-3" /> : c.type === 'voice' ? <PhoneCall className="h-3 w-3" /> : <MessageSquare className="h-3 w-3" />}
                    {c.type.charAt(0).toUpperCase() + c.type.slice(1)}
                  </span>
                  {c.notes && <p className="text-xs text-gray-400 mt-1">{c.notes}</p>}
                </div>
              ))}
            </div>
            {/* Desktop table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Doctor</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Date</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Time</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Type</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {consultations.map((c) => (
                    <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                      <td className="px-4 py-3 font-medium text-[#0F172A]">{c.doctor}</td>
                      <td className="px-4 py-3 text-gray-600">{c.date}</td>
                      <td className="px-4 py-3 text-gray-600">{c.time}</td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center gap-1 text-xs text-gray-600">
                          {c.type === 'video' ? <Video className="h-3 w-3" /> : c.type === 'voice' ? <PhoneCall className="h-3 w-3" /> : <MessageSquare className="h-3 w-3" />}
                          {c.type.charAt(0).toUpperCase() + c.type.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3">{statusBadge(c.status)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Booking Modal */}
      {bookingDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setBookingDoctor(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h3 className="font-semibold text-[#0F172A]">
                {bookingConfirmed ? 'Booking Confirmed!' : `Book with ${bookingDoctor.name}`}
              </h3>
              <button onClick={() => setBookingDoctor(null)} className="p-1 rounded-lg hover:bg-gray-100">
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>

            <div className="px-6 py-5">
              {bookingConfirmed ? (
                <div className="text-center py-4">
                  <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto mb-3" />
                  <p className="font-medium text-[#0F172A] mb-1">Appointment Booked</p>
                  <p className="text-sm text-gray-500 mb-1">{bookingDoctor.name} - {bookingDoctor.specialization}</p>
                  <p className="text-sm text-gray-600 font-medium">{selectedDate} at {selectedTime}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {bookingType === 'video' ? 'Video' : bookingType === 'voice' ? 'Voice' : 'Chat'} consultation
                  </p>
                  <button onClick={() => setBookingDoctor(null)} className="mt-4 px-6 py-2 bg-[#0891B2] text-white text-sm font-medium rounded-lg hover:bg-[#0891B2]/90 transition-colors">
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-100">
                    <div className="h-12 w-12 rounded-full bg-[#0891B2] flex items-center justify-center text-white font-bold">{bookingDoctor.avatar}</div>
                    <div>
                      <p className="font-medium text-[#0F172A]">{bookingDoctor.name}</p>
                      <p className="text-sm text-gray-500">{bookingDoctor.specialization}</p>
                    </div>
                  </div>

                  {/* Consultation type */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">Consultation Type</label>
                    <div className="grid grid-cols-3 gap-2">
                      {([
                        { value: 'video' as const, icon: Video, label: 'Video' },
                        { value: 'voice' as const, icon: PhoneCall, label: 'Voice' },
                        { value: 'chat' as const, icon: MessageSquare, label: 'Chat' },
                      ]).map(({ value, icon: Icon, label }) => (
                        <button
                          key={value}
                          onClick={() => setBookingType(value)}
                          className={`flex flex-col items-center gap-1 p-3 rounded-lg border text-sm font-medium transition-colors ${
                            bookingType === value
                              ? 'border-[#0891B2] bg-teal-50 text-[#0891B2]'
                              : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date */}
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">
                      <Calendar className="h-4 w-4 inline mr-1" /> Select Date
                    </label>
                    <select value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/30 focus:border-[#0891B2]">
                      <option value="">Choose a date</option>
                      {availableDates.map((d) => (<option key={d} value={d}>{d}</option>))}
                    </select>
                  </div>

                  {/* Time */}
                  <div className="mb-5">
                    <label className="block text-sm font-medium text-[#0F172A] mb-2">
                      <Clock className="h-4 w-4 inline mr-1" /> Select Time
                    </label>
                    <select value={selectedTime} onChange={(e) => setSelectedTime(e.target.value)} className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/30 focus:border-[#0891B2]">
                      <option value="">Choose a time</option>
                      {timeSlots.map((ts) => (<option key={ts} value={ts}>{ts}</option>))}
                    </select>
                  </div>

                  <button onClick={confirmBooking} disabled={!selectedDate || !selectedTime} className="w-full py-2.5 bg-[#0891B2] text-white text-sm font-medium rounded-lg hover:bg-[#0891B2]/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                    Confirm Booking
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}

'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Send,
  Bot,
  User,
  AlertTriangle,
  CheckCircle2,
  Phone,
  MessageCircle,
  Loader2,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';
import {
  triageQuestions,
  calculateTriageResult,
  symptomKeywords,
  type TriageResult,
} from '@/data/triage-rules';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
  options?: { label: string; value: string; severity: number }[];
  triageResult?: TriageResult;
}

const greetings: Record<string, string> = {
  en: "Hello! I'm your HealthBridge AI assistant. I'm here to help you understand your symptoms and guide you to the right care. Please describe how you're feeling today.",
  rw: "Muraho! Ndi umufasha wa HealthBridge ukoresha AI. Ndi hano kugufasha gusobanukirwa ibimenyetso byawe no kukuyobora ku buvuzi bukwiye. Sobanura uko wiyumva uyu munsi.",
  fr: "Bonjour ! Je suis l'assistant IA HealthBridge. Je suis ici pour vous aider a comprendre vos symptomes et vous orienter vers les soins adaptes. Decrivez comment vous vous sentez aujourd'hui.",
};

export default function TriagePage() {
  const { locale, t } = useLanguage();
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(-1);
  const [userSymptoms, setUserSymptoms] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, { value: string; severity: number }>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [triageDone, setTriageDone] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Initialize with greeting
  useEffect(() => {
    const greeting: ChatMessage = {
      id: 'greeting',
      sender: 'bot',
      text: greetings[locale] || greetings.en,
      timestamp: new Date(),
    };
    setMessages([greeting]);
  }, [locale]);

  const addBotMessage = (text: string, options?: ChatMessage['options'], triageResult?: TriageResult) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const msg: ChatMessage = {
        id: Date.now().toString(),
        sender: 'bot',
        text,
        timestamp: new Date(),
        options,
        triageResult,
      };
      setMessages((prev) => [...prev, msg]);
    }, 800 + Math.random() * 600);
  };

  const handleSendSymptoms = () => {
    if (!input.trim() || triageDone) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: input.trim(),
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setUserSymptoms([input.trim()]);
    setInput('');

    // Detect keywords
    const lower = input.toLowerCase();
    const matched: string[] = [];
    for (const [keyword, data] of Object.entries(symptomKeywords)) {
      if (lower.includes(keyword)) {
        matched.push(keyword);
      }
    }

    const detectedText =
      matched.length > 0
        ? locale === 'rw'
          ? `Nashyize ahagaragara: ${matched.join(', ')}. Reka nkubaze ibibazo bike.`
          : locale === 'fr'
          ? `J'ai detecte: ${matched.join(', ')}. Permettez-moi de vous poser quelques questions.`
          : `I detected: ${matched.join(', ')}. Let me ask you a few follow-up questions.`
        : locale === 'rw'
        ? 'Urakoze. Reka nkubaze ibibazo bike kugirango nkugire inama neza.'
        : locale === 'fr'
        ? 'Merci. Permettez-moi de vous poser quelques questions pour mieux vous conseiller.'
        : 'Thank you. Let me ask you a few follow-up questions to better assess your condition.';

    // Move to first question
    setCurrentQuestionIndex(0);
    const firstQ = triageQuestions[0];
    const qOptions = firstQ.options.map((o) => ({
      label: o.label[locale] || o.label.en,
      value: o.value,
      severity: o.severity ?? 0,
    }));

    addBotMessage(detectedText);
    setTimeout(() => {
      addBotMessage(firstQ.text[locale] || firstQ.text.en, qOptions);
    }, 1800);
  };

  const handleOptionSelect = (optionValue: string, severity: number, label: string) => {
    if (triageDone) return;

    const currentQ = triageQuestions[currentQuestionIndex];

    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: label,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);

    // Record answer
    const newAnswers = {
      ...answers,
      [currentQ.id]: { value: optionValue, severity },
    };
    setAnswers(newAnswers);

    const nextIndex = currentQuestionIndex + 1;

    if (nextIndex < triageQuestions.length) {
      // Ask next question
      setCurrentQuestionIndex(nextIndex);
      const nextQ = triageQuestions[nextIndex];
      const qOptions = nextQ.options.map((o) => ({
        label: o.label[locale] || o.label.en,
        value: o.value,
        severity: o.severity ?? 0,
      }));
      addBotMessage(nextQ.text[locale] || nextQ.text.en, qOptions);
    } else {
      // Calculate result
      setTriageDone(true);
      const result = calculateTriageResult(userSymptoms, newAnswers);

      const summaryText =
        locale === 'rw'
          ? 'Urakoze gusubiza ibibazo byose. Dore ibisubizo byanjye:'
          : locale === 'fr'
          ? 'Merci d\'avoir repondu a toutes les questions. Voici mon evaluation:'
          : 'Thank you for answering all the questions. Here is my assessment:';

      addBotMessage(summaryText, undefined, result);
    }
  };

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const levelConfig = {
    'self-care': {
      bg: 'bg-green-50 border-green-200',
      badge: 'bg-green-100 text-green-800',
      icon: CheckCircle2,
      iconColor: 'text-green-600',
    },
    teleconsult: {
      bg: 'bg-amber-50 border-amber-200',
      badge: 'bg-amber-100 text-amber-800',
      icon: Phone,
      iconColor: 'text-amber-600',
    },
    emergency: {
      bg: 'bg-red-50 border-red-200',
      badge: 'bg-red-100 text-red-800',
      icon: AlertTriangle,
      iconColor: 'text-red-600',
    },
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A]">
            {t('triageTitle')}
          </h1>
          <p className="text-gray-500 mt-1">{t('triageSubtitle')}</p>
        </div>

        {/* Chat container */}
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Chat header */}
          <div className="bg-[#0891B2] px-4 py-3 flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-white font-medium text-sm">
                HealthBridge AI
              </p>
              <p className="text-white/70 text-xs">
                {isTyping
                  ? locale === 'rw'
                    ? 'Arimo yandika...'
                    : locale === 'fr'
                    ? 'En train d\'ecrire...'
                    : 'Typing...'
                  : locale === 'rw'
                  ? 'Kuri interineti'
                  : locale === 'fr'
                  ? 'En ligne'
                  : 'Online'}
              </p>
            </div>
          </div>

          {/* Messages area */}
          <div className="h-[500px] overflow-y-auto p-4 space-y-4 bg-[#ECE5DD]/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] ${
                    msg.sender === 'user'
                      ? 'bg-[#DCF8C6] rounded-2xl rounded-tr-sm'
                      : 'bg-white rounded-2xl rounded-tl-sm shadow-sm'
                  } px-4 py-2.5`}
                >
                  <p className="text-sm text-[#0F172A] leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>

                  {/* Option buttons */}
                  {msg.options && !triageDone && msg === messages[messages.length - 1] && (
                    <div className="mt-3 space-y-2">
                      {msg.options.map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() =>
                            handleOptionSelect(opt.value, opt.severity, opt.label)
                          }
                          className="block w-full text-left px-3 py-2 rounded-lg border border-[#0891B2]/30 text-sm text-[#0891B2] hover:bg-[#0891B2]/10 transition-colors"
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Triage result card */}
                  {msg.triageResult && (
                    <div
                      className={`mt-3 rounded-xl border-2 p-4 ${
                        levelConfig[msg.triageResult.level].bg
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {React.createElement(
                          levelConfig[msg.triageResult.level].icon,
                          {
                            className: `h-5 w-5 ${
                              levelConfig[msg.triageResult.level].iconColor
                            }`,
                          }
                        )}
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            levelConfig[msg.triageResult.level].badge
                          }`}
                        >
                          {t(msg.triageResult.level === 'self-care' ? 'selfCare' : msg.triageResult.level === 'teleconsult' ? 'teleconsult' : 'emergency')}
                        </span>
                      </div>
                      <h3 className="font-semibold text-[#0F172A] text-sm mb-1">
                        {msg.triageResult.title[locale] ||
                          msg.triageResult.title.en}
                      </h3>
                      <p className="text-xs text-gray-600 mb-3">
                        {msg.triageResult.description[locale] ||
                          msg.triageResult.description.en}
                      </p>
                      <ul className="space-y-1.5">
                        {(
                          msg.triageResult.recommendations[locale] ||
                          msg.triageResult.recommendations.en
                        ).map((rec, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-gray-700"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 text-green-500 mt-0.5 shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                      {msg.triageResult.level === 'teleconsult' && (
                        <Link
                          href="/patient/consult"
                          className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-[#0891B2] text-white text-sm font-medium rounded-lg hover:bg-[#0891B2]/90 transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                          {t('bookConsult')}
                        </Link>
                      )}
                    </div>
                  )}

                  <p
                    className={`text-[10px] mt-1 ${
                      msg.sender === 'user' ? 'text-gray-500' : 'text-gray-400'
                    } text-right`}
                  >
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white rounded-2xl rounded-tl-sm shadow-sm px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="border-t border-gray-200 bg-white px-4 py-3">
            {currentQuestionIndex === -1 && !triageDone ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendSymptoms();
                }}
                className="flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t('typeSymptom')}
                  className="flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0891B2]/30 focus:border-[#0891B2]"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="h-10 w-10 rounded-full bg-[#0891B2] flex items-center justify-center text-white hover:bg-[#0891B2]/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            ) : triageDone ? (
              <div className="text-center py-2">
                <p className="text-sm text-gray-500">
                  {locale === 'rw'
                    ? 'Isuzuma ryarangiye. Urakoze gukoresha HealthBridge.'
                    : locale === 'fr'
                    ? 'Evaluation terminee. Merci d\'utiliser HealthBridge.'
                    : 'Assessment complete. Thank you for using HealthBridge.'}
                </p>
                <button
                  onClick={() => {
                    setMessages([
                      {
                        id: 'greeting',
                        sender: 'bot',
                        text: greetings[locale] || greetings.en,
                        timestamp: new Date(),
                      },
                    ]);
                    setCurrentQuestionIndex(-1);
                    setUserSymptoms([]);
                    setAnswers({});
                    setTriageDone(false);
                  }}
                  className="mt-2 text-sm text-[#0891B2] font-medium hover:underline"
                >
                  {locale === 'rw'
                    ? 'Tangira bundi bushya'
                    : locale === 'fr'
                    ? 'Recommencer'
                    : 'Start a new check'}
                </button>
              </div>
            ) : (
              <p className="text-center text-sm text-gray-400 py-2">
                {locale === 'rw'
                  ? 'Hitamo igisubizo hejuru'
                  : locale === 'fr'
                  ? 'Selectionnez une option ci-dessus'
                  : 'Select an option above to continue'}
              </p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

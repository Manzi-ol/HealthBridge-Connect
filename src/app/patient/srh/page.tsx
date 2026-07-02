'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import {
  Shield,
  Heart,
  Baby,
  ShieldAlert,
  Brain,
  Droplets,
  Users,
  Send,
  Bot,
  ArrowLeft,
  MessageCircle,
  Lock,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface Topic {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  faqs: { question: string; answer: string }[];
}

const topics: Topic[] = [
  {
    id: 'sexual-health',
    title: 'Sexual Health',
    description: 'Learn about healthy relationships, consent, and sexual wellness in a safe space.',
    icon: Heart,
    color: 'text-pink-600',
    bgColor: 'bg-pink-50',
    faqs: [
      {
        question: 'What does it mean to have a healthy sexual relationship?',
        answer:
          'A healthy sexual relationship is built on mutual respect, open communication, and enthusiastic consent from both partners. It means feeling safe, comfortable, and able to say no at any time without fear. Remember, you always have the right to set your boundaries.',
      },
      {
        question: 'How do I talk to my partner about boundaries?',
        answer:
          'Start the conversation in a calm, private setting. Use "I" statements like "I feel comfortable with..." or "I would prefer...". A caring partner will respect your boundaries. If someone pressures you or makes you feel guilty, that is not a healthy relationship. You deserve respect.',
      },
      {
        question: 'Where can I get tested?',
        answer:
          'You can get tested at any health center in Rwanda. Testing is free, confidential, and available to everyone. Youth-friendly health centers in Kigali, Huye, and Musanze offer private, judgment-free testing. You do not need a parent or guardian to get tested.',
      },
    ],
  },
  {
    id: 'contraception',
    title: 'Contraception',
    description: 'Understand your options for family planning and contraceptive methods.',
    icon: Baby,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    faqs: [
      {
        question: 'What contraceptive methods are available?',
        answer:
          'Several methods are available in Rwanda: condoms (male and female), oral contraceptive pills, injectable contraceptives (like Depo-Provera), implants (Implanon), IUDs, and natural family planning methods. Each has different effectiveness rates and benefits. A healthcare provider can help you choose what works best for you.',
      },
      {
        question: 'Are condoms effective?',
        answer:
          'When used correctly every time, male condoms are about 98% effective at preventing pregnancy and are the only method that also protects against STIs. They are widely available at pharmacies, health centers, and community health workers across Rwanda - often for free.',
      },
      {
        question: 'Can I get contraception without my parents knowing?',
        answer:
          'In Rwanda, young people can access reproductive health services confidentially. Youth-friendly health centers are designed to provide these services in a private, non-judgmental way. Your health decisions are your own, and healthcare providers are bound by confidentiality.',
      },
    ],
  },
  {
    id: 'sti-prevention',
    title: 'STI Prevention',
    description: 'Information about sexually transmitted infections and how to stay safe.',
    icon: ShieldAlert,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50',
    faqs: [
      {
        question: 'What are common signs of an STI?',
        answer:
          'Common signs include unusual discharge, pain during urination, sores or bumps in the genital area, itching, or unusual bleeding. However, many STIs have NO symptoms at all, which is why regular testing is so important. If you notice anything unusual, visit a health center — there is no shame in taking care of your health.',
      },
      {
        question: 'How can I protect myself from STIs?',
        answer:
          'The most effective ways include: using condoms correctly every time, limiting the number of sexual partners, getting tested regularly (and encouraging partners to do the same), getting vaccinated against HPV and Hepatitis B, and avoiding sharing needles. Open communication with your partner about testing is also important.',
      },
      {
        question: 'Where can I get treated if I think I have an STI?',
        answer:
          'All health centers in Rwanda can diagnose and treat common STIs. Treatment is confidential and often free. Please do not try to self-treat with traditional remedies or over-the-counter medications — some STIs need specific antibiotics. Early treatment prevents complications and protects your partners.',
      },
    ],
  },
  {
    id: 'mental-health',
    title: 'Mental Health',
    description: 'Your emotional wellbeing matters. Learn about stress, anxiety, and where to find support.',
    icon: Brain,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    faqs: [
      {
        question: 'Is it normal to feel anxious about relationships and sexuality?',
        answer:
          'Absolutely. It is completely normal to have questions, worries, or mixed feelings about relationships and sexuality. These are natural parts of growing up. What matters is that you have access to accurate information and someone trustworthy to talk to. You are not alone in feeling this way.',
      },
      {
        question: 'How do I deal with peer pressure?',
        answer:
          'Peer pressure is common, but you always have the right to make your own choices. Strategies include: practicing saying "no" confidently, surrounding yourself with supportive friends, remembering that your value is not determined by what others think, and reaching out to a trusted adult or counselor when you need support.',
      },
      {
        question: 'Where can I talk to a counselor?',
        answer:
          'You can reach out to: school counselors, youth-friendly health centers, community health workers (Abajyanama b\'ubuzima), or dial the toll-free helpline for young people. HealthBridge Connect also offers confidential teleconsultation with trained mental health professionals. You deserve support.',
      },
    ],
  },
  {
    id: 'menstrual-health',
    title: 'Menstrual Health',
    description: 'Understanding your menstrual cycle and managing period health.',
    icon: Droplets,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    faqs: [
      {
        question: 'What is a normal menstrual cycle?',
        answer:
          'A typical cycle lasts 21-35 days, with bleeding lasting 3-7 days. Cycles can be irregular during the first few years after your first period — this is normal. Tracking your cycle can help you understand your body better. If your periods are very painful, very heavy, or suddenly change, visit a health center.',
      },
      {
        question: 'How can I manage period pain?',
        answer:
          'Natural remedies include: placing a warm water bottle on your lower abdomen, gentle exercise or stretching, staying hydrated, and eating nutritious foods. Over-the-counter pain relievers like ibuprofen can also help. If the pain is severe enough to keep you from daily activities, please consult a healthcare provider.',
      },
      {
        question: 'What menstrual products are available?',
        answer:
          'Options include disposable pads, reusable cloth pads (widely available and economical in Rwanda), menstrual cups, and tampons. Each person may prefer different products. Reusable pads are environmentally friendly and cost-effective. What matters most is that you feel comfortable and can maintain good hygiene.',
      },
    ],
  },
  {
    id: 'relationships',
    title: 'Relationships',
    description: 'Building healthy relationships and recognizing unhealthy patterns.',
    icon: Users,
    color: 'text-teal-600',
    bgColor: 'bg-teal-50',
    faqs: [
      {
        question: 'What makes a relationship healthy?',
        answer:
          'Healthy relationships are built on: mutual respect, trust, honest communication, supporting each other\'s goals, and equality. Both partners should feel safe and valued. Warning signs of an unhealthy relationship include control, jealousy, isolation from friends/family, threats, or any form of violence.',
      },
      {
        question: 'What should I do if I am in an abusive relationship?',
        answer:
          'Your safety is the most important thing. If you are in danger, reach out to: Isange One Stop Centers (available in all district hospitals), the national GBV hotline, a trusted adult like a teacher or family member, or community leaders. You deserve to be safe, and help is available. You are not to blame for someone else\'s behavior.',
      },
      {
        question: 'How do I know if I am ready for a relationship?',
        answer:
          'Being ready for a relationship means: you feel good about yourself, you can communicate openly, you understand consent and boundaries, and you are not being pressured by anyone. There is no rush — take your time. Focus on your education, personal growth, and building strong friendships first. A good relationship will add to your happiness, not be the source of it.',
      },
    ],
  },
];

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
  isQuestion?: boolean;
}

export default function SRHPage() {
  const { locale, t } = useLanguage();
  const { user } = useAuth();
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages]);

  const openTopic = (topic: Topic) => {
    setActiveTopic(topic);
    const welcomeMsg: ChatMessage = {
      id: '1',
      sender: 'bot',
      text: `Welcome to the ${topic.title} section. This is a safe, private space. Feel free to ask any question — there is no judgment here. Here are some common questions you might have:`,
      timestamp: new Date(),
    };
    const questionMessages: ChatMessage[] = topic.faqs.map((faq, i) => ({
      id: `q-${i}`,
      sender: 'bot' as const,
      text: faq.question,
      timestamp: new Date(),
      isQuestion: true,
    }));
    setChatMessages([welcomeMsg, ...questionMessages]);
  };

  const closeTopic = () => {
    setActiveTopic(null);
    setChatMessages([]);
    setChatInput('');
  };

  const handleQuestionClick = (question: string) => {
    if (!activeTopic) return;

    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: question,
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMsg]);

    // Find answer
    const faq = activeTopic.faqs.find((f) => f.question === question);
    if (faq) {
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: faq.answer,
          timestamp: new Date(),
        };
        setChatMessages((prev) => [...prev, botMsg]);
      }, 600);
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim() || !activeTopic) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: chatInput.trim(),
      timestamp: new Date(),
    };
    setChatMessages((prev) => [...prev, userMsg]);
    setChatInput('');

    // Smart reply based on keywords
    const lower = chatInput.toLowerCase();
    setTimeout(() => {
      let reply =
        'Thank you for your question. That is a really important topic. For personalized guidance, I recommend speaking with a trained counselor through our teleconsultation service. They can give you the specific support you need in complete confidence.';

      if (lower.includes('help') || lower.includes('scared') || lower.includes('afraid')) {
        reply =
          'I hear you, and I want you to know that reaching out takes courage. You are not alone. If you need immediate support, you can connect with a trained counselor through our teleconsultation service. Everything you share is completely confidential.';
      } else if (lower.includes('test') || lower.includes('check')) {
        reply =
          'Getting tested is a responsible and brave decision. You can visit any youth-friendly health center in Rwanda for confidential testing. No appointment is needed, and services are free. Would you like to connect with a healthcare provider through teleconsultation?';
      } else if (lower.includes('pregnant') || lower.includes('pregnancy')) {
        reply =
          'Thank you for trusting me with this. Whether this is a concern or a question, it is important to get proper medical advice. I recommend speaking with a healthcare provider who can guide you through your options with care and confidentiality. You can book a teleconsultation right now.';
      } else if (lower.includes('thank') || lower.includes('helpful')) {
        reply =
          'You are very welcome! Remember, taking care of your health is important and there is no question too small or silly. I am here whenever you need me. Stay well!';
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: reply,
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, botMsg]);
    }, 800);
  };

  const formatTime = (d: Date) => {
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A]">
            {t('srhTitle')}
          </h1>
          <p className="text-gray-500 mt-1">{t('srhSubtitle')}</p>
        </div>

        {/* Privacy banner */}
        <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
          <div className="p-2 bg-green-100 rounded-lg shrink-0">
            <Shield className="h-5 w-5 text-green-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-green-800">
              {t('srhAnonymous')}
            </p>
            <p className="text-xs text-green-600 mt-0.5">
              All conversations are encrypted and never linked to your identity.
            </p>
          </div>
          <Lock className="h-4 w-4 text-green-400 shrink-0" />
        </div>

        {activeTopic ? (
          /* Chat interface for selected topic */
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Topic chat header */}
            <div className={`px-4 py-3 flex items-center gap-3 ${activeTopic.bgColor}`}>
              <button
                onClick={closeTopic}
                className="p-1.5 rounded-lg hover:bg-white/50 transition-colors"
              >
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </button>
              <div className={`p-2 rounded-lg bg-white/60`}>
                <activeTopic.icon className={`h-5 w-5 ${activeTopic.color}`} />
              </div>
              <div>
                <p className="font-medium text-[#0F172A] text-sm">
                  {activeTopic.title}
                </p>
                <p className="text-xs text-gray-500">
                  Safe & confidential space
                </p>
              </div>
            </div>

            {/* Messages */}
            <div className="h-[450px] overflow-y-auto p-4 space-y-3 bg-gray-50/50">
              {chatMessages.map((msg) => {
                if (msg.isQuestion) {
                  return (
                    <div key={msg.id} className="flex justify-start">
                      <button
                        onClick={() => handleQuestionClick(msg.text)}
                        className="max-w-[85%] text-left px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-[#0891B2] hover:bg-[#0891B2]/5 hover:border-[#0891B2]/30 transition-colors shadow-sm"
                      >
                        {msg.text}
                      </button>
                    </div>
                  );
                }
                return (
                  <div
                    key={msg.id}
                    className={`flex ${
                      msg.sender === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-[#0891B2] text-white rounded-2xl rounded-tr-sm'
                          : 'bg-white border border-gray-200 text-[#0F172A] rounded-2xl rounded-tl-sm shadow-sm'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                      <p
                        className={`text-[10px] mt-1 text-right ${
                          msg.sender === 'user'
                            ? 'text-white/60'
                            : 'text-gray-400'
                        }`}
                      >
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input + counselor button */}
            <div className="border-t border-gray-200 bg-white px-4 py-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2 mb-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask anything — your question is private..."
                  className="flex-1 rounded-full border border-gray-300 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0891B2]/30 focus:border-[#0891B2]"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="h-10 w-10 rounded-full bg-[#0891B2] flex items-center justify-center text-white hover:bg-[#0891B2]/90 disabled:opacity-40"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
              <Link
                href="/patient/consult"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border-2 border-dashed border-[#0891B2]/30 text-sm font-medium text-[#0891B2] hover:bg-[#0891B2]/5 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Talk to a Counselor (Confidential)
              </Link>
            </div>
          </div>
        ) : (
          /* Topic cards grid */
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {topics.map((topic) => {
                const Icon = topic.icon;
                return (
                  <button
                    key={topic.id}
                    onClick={() => openTopic(topic)}
                    className="text-left bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-gray-300 transition-all group"
                  >
                    <div
                      className={`inline-flex p-3 rounded-xl ${topic.bgColor} mb-3 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className={`h-6 w-6 ${topic.color}`} />
                    </div>
                    <h3 className="font-semibold text-[#0F172A] mb-1">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {topic.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Talk to counselor CTA */}
            <div className="bg-gradient-to-r from-[#0891B2]/10 to-[#0F172A]/5 rounded-xl border border-[#0891B2]/20 p-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-semibold text-[#0F172A] mb-1">
                  Need to talk to someone?
                </h3>
                <p className="text-sm text-gray-600">
                  Our trained counselors are available for private, judgment-free
                  conversations. Everything you share stays confidential.
                </p>
              </div>
              <Link
                href="/patient/consult"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-[#0891B2] text-white text-sm font-medium rounded-xl hover:bg-[#0891B2]/90 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Talk to a Counselor
              </Link>
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
}

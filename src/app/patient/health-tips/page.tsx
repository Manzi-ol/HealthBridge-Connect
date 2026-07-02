'use client';

import { useState } from 'react';
import {
  Lightbulb,
  Heart,
  Apple,
  Dumbbell,
  Brain,
  Droplets,
  Sun,
  Shield,
  ChevronDown,
  ChevronUp,
  BookOpen,
  Clock,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import DashboardLayout from '@/components/layout/DashboardLayout';

interface Tip {
  id: number;
  title: string;
  category: string;
  icon: React.ElementType;
  color: string;
  iconBg: string;
  summary: string;
  details: string[];
  readTime: string;
}

const healthTips: Tip[] = [
  {
    id: 1,
    title: 'Managing Hypertension',
    category: 'NCD',
    icon: Heart,
    color: 'text-red-600',
    iconBg: 'bg-red-100',
    summary: 'Simple daily habits to keep your blood pressure under control.',
    readTime: '3 min',
    details: [
      'Reduce salt intake to less than 5g per day — avoid adding extra salt to meals.',
      'Eat more fruits and vegetables, especially bananas, spinach, and avocados rich in potassium.',
      'Walk for at least 30 minutes daily — even light walking helps lower blood pressure.',
      'Take your medication at the same time every day and never skip doses.',
      'Reduce alcohol and avoid smoking — both raise blood pressure significantly.',
      'Check your blood pressure regularly at the nearest health center.',
    ],
  },
  {
    id: 2,
    title: 'Healthy Eating in Rwanda',
    category: 'Nutrition',
    icon: Apple,
    color: 'text-green-600',
    iconBg: 'bg-green-100',
    summary: 'Balanced nutrition using locally available foods.',
    readTime: '4 min',
    details: [
      'Include a variety of food groups: beans, sweet potatoes, cassava, vegetables, and fruits.',
      'Eat dark leafy greens like isombe (cassava leaves) and dodo — they are rich in iron and vitamins.',
      'Add protein to every meal — beans, eggs, small fish (isambaza), or milk.',
      'Limit sugar in tea and porridge — try reducing gradually.',
      'Drink clean, safe water throughout the day — at least 6-8 glasses.',
      'Avoid too much fried food — boiling and steaming preserve more nutrients.',
    ],
  },
  {
    id: 3,
    title: 'Staying Active',
    category: 'Fitness',
    icon: Dumbbell,
    color: 'text-blue-600',
    iconBg: 'bg-blue-100',
    summary: 'Easy exercises you can do at home or in your community.',
    readTime: '2 min',
    details: [
      'Walk briskly for 30 minutes a day — to the market, to church, or around your neighborhood.',
      'Do simple stretches every morning to keep your joints flexible.',
      'Take the stairs instead of elevators when possible.',
      'Join community sports — football, volleyball, or jogging groups.',
      'If you sit for long periods, stand up and move every 30 minutes.',
      'Dancing is excellent exercise — enjoy traditional or modern music while staying fit!',
    ],
  },
  {
    id: 4,
    title: 'Mental Health Matters',
    category: 'Mental Health',
    icon: Brain,
    color: 'text-purple-600',
    iconBg: 'bg-purple-100',
    summary: 'Tips for managing stress and maintaining emotional wellbeing.',
    readTime: '3 min',
    details: [
      'Talk to someone you trust when you feel overwhelmed — a friend, family member, or counselor.',
      'Get 7-8 hours of sleep each night — good sleep improves mood and thinking.',
      'Take breaks during work or study to rest your mind.',
      'Practice deep breathing: breathe in for 4 seconds, hold for 4, breathe out for 4.',
      'Stay connected with your community — attend church, umuganda, or social gatherings.',
      'It is okay to seek professional help — visit a mental health counselor at your health center.',
    ],
  },
  {
    id: 5,
    title: 'Water & Hygiene',
    category: 'Prevention',
    icon: Droplets,
    color: 'text-cyan-600',
    iconBg: 'bg-cyan-100',
    summary: 'Clean water and hygiene practices to prevent disease.',
    readTime: '2 min',
    details: [
      'Always wash hands with soap before eating, after using the toilet, and after handling waste.',
      'Drink boiled or treated water if you are unsure about the source.',
      'Keep your living area clean and free of stagnant water to prevent malaria.',
      'Cover food to protect it from flies and contamination.',
      'Use a latrine or toilet — open defecation spreads cholera and other diseases.',
      'Bathe regularly and keep clothes clean to prevent skin infections.',
    ],
  },
  {
    id: 6,
    title: 'Diabetes Prevention',
    category: 'NCD',
    icon: Shield,
    color: 'text-amber-600',
    iconBg: 'bg-amber-100',
    summary: 'Reduce your risk of developing Type 2 diabetes.',
    readTime: '3 min',
    details: [
      'Reduce sugary drinks — replace soda with water or unsweetened tea.',
      'Eat whole grains instead of refined foods — brown bread, whole maize, and sorghum.',
      'Maintain a healthy weight — even losing 5-10% of body weight significantly lowers risk.',
      'Be physically active for at least 150 minutes per week.',
      'Know your family history — if parents or siblings have diabetes, get screened regularly.',
      'Visit the health center for blood sugar testing at least once a year after age 35.',
    ],
  },
  {
    id: 7,
    title: 'Sun & Skin Protection',
    category: 'Prevention',
    icon: Sun,
    color: 'text-orange-600',
    iconBg: 'bg-orange-100',
    summary: 'Protect your skin from sun damage and common conditions.',
    readTime: '2 min',
    details: [
      'Wear a hat or head covering when working outdoors for long periods.',
      'Apply petroleum jelly or shea butter to keep skin moisturized, especially in dry season.',
      'Treat cuts and wounds promptly to prevent infection.',
      'See a healthcare worker if you notice unusual skin changes, moles, or persistent rashes.',
      'Drink plenty of water to keep skin healthy from within.',
      'Avoid sharing towels and personal items to prevent skin infections.',
    ],
  },
  {
    id: 8,
    title: 'Malaria Prevention',
    category: 'Prevention',
    icon: Shield,
    color: 'text-teal-600',
    iconBg: 'bg-teal-100',
    summary: 'Protect your family from malaria with simple measures.',
    readTime: '2 min',
    details: [
      'Sleep under an insecticide-treated mosquito net (ITN) every night.',
      'Remove stagnant water around your home where mosquitoes breed.',
      'Wear long sleeves and trousers in the evening when mosquitoes are active.',
      'If you have fever, headache, and body aches — visit the health center immediately for a malaria test.',
      'Pregnant women and children under 5 are most at risk — ensure they sleep under nets.',
      'Take malaria medication as prescribed — complete the full course even if you feel better.',
    ],
  },
];

const categories = ['All', 'NCD', 'Nutrition', 'Fitness', 'Mental Health', 'Prevention'];

export default function HealthTipsPage() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedTip, setExpandedTip] = useState<number | null>(null);

  const filtered = activeCategory === 'All' ? healthTips : healthTips.filter((tip) => tip.category === activeCategory);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A] flex items-center gap-2">
            <Lightbulb className="h-6 w-6 text-[#0891B2]" />
            {t('healthTips')}
          </h1>
          <p className="mt-1 text-sm text-gray-500">Evidence-based health tips tailored for Rwanda. Stay informed, stay healthy.</p>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 flex-wrap mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                activeCategory === cat ? 'bg-[#0891B2] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tips list */}
        <div className="space-y-4">
          {filtered.map((tip) => {
            const Icon = tip.icon;
            const isExpanded = expandedTip === tip.id;
            return (
              <div key={tip.id} className="rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden transition-all hover:shadow-md">
                <button
                  onClick={() => setExpandedTip(isExpanded ? null : tip.id)}
                  className="w-full text-left px-5 py-4 flex items-start gap-4"
                >
                  <div className={`rounded-lg p-2.5 ${tip.iconBg} shrink-0 mt-0.5`}>
                    <Icon className={`h-5 w-5 ${tip.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-[#0891B2] bg-teal-50 px-2 py-0.5 rounded-full">{tip.category}</span>
                      <span className="text-xs text-gray-400 flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {tip.readTime} read
                      </span>
                    </div>
                    <h3 className="font-semibold text-[#0F172A]">{tip.title}</h3>
                    <p className="text-sm text-gray-500 mt-0.5">{tip.summary}</p>
                  </div>
                  <div className="shrink-0 mt-2">
                    {isExpanded ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 pt-0">
                    <div className="ml-[52px] border-t border-gray-100 pt-4">
                      <ul className="space-y-3">
                        {tip.details.map((detail, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                            <span className="h-5 w-5 rounded-full bg-[#0891B2]/10 flex items-center justify-center text-xs font-bold text-[#0891B2] shrink-0 mt-0.5">{i + 1}</span>
                            {detail}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-4 bg-teal-50 rounded-lg p-3 border border-teal-100 flex items-start gap-2">
                        <BookOpen className="h-4 w-4 text-[#0891B2] mt-0.5 shrink-0" />
                        <p className="text-xs text-[#0891B2]">
                          Source: Rwanda Ministry of Health guidelines and WHO recommendations.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Lightbulb className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No tips in this category yet.</p>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

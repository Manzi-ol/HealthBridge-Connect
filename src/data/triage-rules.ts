export interface TriageQuestion {
  id: string;
  text: Record<string, string>;
  options: {
    label: Record<string, string>;
    value: string;
    nextQuestion?: string;
    severity?: number;
  }[];
}

export interface TriageResult {
  level: 'self-care' | 'teleconsult' | 'emergency';
  title: Record<string, string>;
  description: Record<string, string>;
  recommendations: Record<string, string[]>;
}

export const symptomKeywords: Record<string, { category: string; severity: number }> = {
  headache: { category: 'neurological', severity: 1 },
  umutwe: { category: 'neurological', severity: 1 },
  'mal de tête': { category: 'neurological', severity: 1 },
  fever: { category: 'infection', severity: 2 },
  umuriro: { category: 'infection', severity: 2 },
  fièvre: { category: 'infection', severity: 2 },
  cough: { category: 'respiratory', severity: 1 },
  inkorora: { category: 'respiratory', severity: 1 },
  toux: { category: 'respiratory', severity: 1 },
  'chest pain': { category: 'cardiac', severity: 3 },
  'kubabara mu gatuza': { category: 'cardiac', severity: 3 },
  'douleur thoracique': { category: 'cardiac', severity: 3 },
  'difficulty breathing': { category: 'respiratory', severity: 3 },
  'guhumeka nabi': { category: 'respiratory', severity: 3 },
  'difficulté à respirer': { category: 'respiratory', severity: 3 },
  fatigue: { category: 'general', severity: 1 },
  umunaniro: { category: 'general', severity: 1 },
  thirst: { category: 'metabolic', severity: 2 },
  inyota: { category: 'metabolic', severity: 2 },
  soif: { category: 'metabolic', severity: 2 },
  dizziness: { category: 'neurological', severity: 2 },
  ibizunguzungu: { category: 'neurological', severity: 2 },
  'stomach pain': { category: 'gastrointestinal', severity: 2 },
  'kubabara mu nda': { category: 'gastrointestinal', severity: 2 },
  vomiting: { category: 'gastrointestinal', severity: 2 },
  kuruka: { category: 'gastrointestinal', severity: 2 },
  diarrhea: { category: 'gastrointestinal', severity: 2 },
  impiswi: { category: 'gastrointestinal', severity: 2 },
  'skin rash': { category: 'dermatological', severity: 1 },
  'joint pain': { category: 'musculoskeletal', severity: 1 },
  'blurred vision': { category: 'neurological', severity: 2 },
  'weight loss': { category: 'metabolic', severity: 2 },
  anxiety: { category: 'mental_health', severity: 1 },
  depression: { category: 'mental_health', severity: 2 },
  insomnia: { category: 'mental_health', severity: 1 },
  'frequent urination': { category: 'metabolic', severity: 2 },
  'high blood pressure': { category: 'cardiac', severity: 2 },
};

export const triageQuestions: TriageQuestion[] = [
  {
    id: 'duration',
    text: {
      en: 'How long have you had these symptoms?',
      rw: 'Hashize igihe kingana iki ufite ibyo bimenyetso?',
      fr: 'Depuis combien de temps avez-vous ces symptômes?',
    },
    options: [
      { label: { en: 'Less than 24 hours', rw: 'Munsi y\'amasaha 24', fr: 'Moins de 24 heures' }, value: 'acute', severity: 1 },
      { label: { en: '1-3 days', rw: 'Iminsi 1-3', fr: '1-3 jours' }, value: 'short', severity: 1 },
      { label: { en: '4-7 days', rw: 'Iminsi 4-7', fr: '4-7 jours' }, value: 'medium', severity: 2 },
      { label: { en: 'More than a week', rw: 'Irenga icyumweru', fr: 'Plus d\'une semaine' }, value: 'long', severity: 2 },
    ],
  },
  {
    id: 'severity_pain',
    text: {
      en: 'How would you rate your pain/discomfort? (1 = mild, 5 = severe)',
      rw: 'Ububabare bwawe bungana iki? (1 = buke, 5 = bukabije)',
      fr: 'Comment évaluez-vous votre douleur? (1 = légère, 5 = sévère)',
    },
    options: [
      { label: { en: '1-2 (Mild)', rw: '1-2 (Buke)', fr: '1-2 (Légère)' }, value: 'mild', severity: 0 },
      { label: { en: '3 (Moderate)', rw: '3 (Hagati)', fr: '3 (Modérée)' }, value: 'moderate', severity: 1 },
      { label: { en: '4-5 (Severe)', rw: '4-5 (Bukabije)', fr: '4-5 (Sévère)' }, value: 'severe', severity: 3 },
    ],
  },
  {
    id: 'chronic',
    text: {
      en: 'Do you have any existing conditions? (diabetes, hypertension, asthma, etc.)',
      rw: 'Hari indwara usanzwe urwaye? (diyabete, tension, asima, n\'ibindi)',
      fr: 'Avez-vous des conditions existantes? (diabète, hypertension, asthme, etc.)',
    },
    options: [
      { label: { en: 'No', rw: 'Oya', fr: 'Non' }, value: 'none', severity: 0 },
      { label: { en: 'Yes - Diabetes', rw: 'Yego - Diyabete', fr: 'Oui - Diabète' }, value: 'diabetes', severity: 2 },
      { label: { en: 'Yes - Hypertension', rw: 'Yego - Tension', fr: 'Oui - Hypertension' }, value: 'hypertension', severity: 2 },
      { label: { en: 'Yes - Other', rw: 'Yego - Ibindi', fr: 'Oui - Autre' }, value: 'other', severity: 1 },
    ],
  },
  {
    id: 'age_group',
    text: {
      en: 'What is your age group?',
      rw: 'Uri mu itsinda ry\'imyaka ingahe?',
      fr: 'Quel est votre groupe d\'âge?',
    },
    options: [
      { label: { en: 'Under 18', rw: 'Munsi y\'imyaka 18', fr: 'Moins de 18 ans' }, value: 'minor', severity: 1 },
      { label: { en: '18-35', rw: '18-35', fr: '18-35' }, value: 'young_adult', severity: 0 },
      { label: { en: '36-60', rw: '36-60', fr: '36-60' }, value: 'adult', severity: 1 },
      { label: { en: 'Over 60', rw: 'Hejuru y\'imyaka 60', fr: 'Plus de 60 ans' }, value: 'senior', severity: 2 },
    ],
  },
];

export function calculateTriageResult(
  symptoms: string[],
  answers: Record<string, { value: string; severity: number }>
): TriageResult {
  let totalSeverity = 0;

  for (const symptom of symptoms) {
    const lower = symptom.toLowerCase();
    for (const [keyword, data] of Object.entries(symptomKeywords)) {
      if (lower.includes(keyword)) {
        totalSeverity += data.severity;
      }
    }
  }

  for (const answer of Object.values(answers)) {
    totalSeverity += answer.severity;
  }

  if (totalSeverity >= 7) {
    return {
      level: 'emergency',
      title: {
        en: 'Seek Emergency Care Immediately',
        rw: 'Gera ku Bitaro Byihutirwa',
        fr: 'Consultez les Urgences Immédiatement',
      },
      description: {
        en: 'Based on your symptoms, we recommend you visit the nearest health facility or call emergency services immediately.',
        rw: 'Dukurikije ibimenyetso byawe, tugusaba kujya ku ivuriro rya hafi cyangwa guhamagara ubufasha bwihutirwa.',
        fr: 'Selon vos symptômes, nous vous recommandons de vous rendre au centre de santé le plus proche ou d\'appeler les urgences.',
      },
      recommendations: {
        en: ['Call emergency services or go to the nearest hospital', 'Do not delay seeking care', 'Bring any medications you are currently taking'],
        rw: ['Hamagara ubufasha bwihutirwa cyangwa ujye ku bitaro bya hafi', 'Ntutinde gushaka ubuvuzi', 'Zana imiti uri gufata'],
        fr: ['Appelez les urgences ou rendez-vous à l\'hôpital le plus proche', 'Ne tardez pas à consulter', 'Apportez vos médicaments actuels'],
      },
    };
  }

  if (totalSeverity >= 4) {
    return {
      level: 'teleconsult',
      title: {
        en: 'Teleconsultation Recommended',
        rw: 'Kubonana n\'Umuganga Bifashwe',
        fr: 'Téléconsultation Recommandée',
      },
      description: {
        en: 'Your symptoms suggest you should consult a doctor. You can book a teleconsultation right now.',
        rw: 'Ibimenyetso byawe bigaragaza ko ugomba kubonana n\'umuganga. Ushobora gufata gahunda yo kubonana n\'umuganga ubu.',
        fr: 'Vos symptômes suggèrent une consultation médicale. Vous pouvez réserver une téléconsultation maintenant.',
      },
      recommendations: {
        en: ['Book a teleconsultation with a doctor', 'Keep track of your symptoms', 'Stay hydrated and rest'],
        rw: ['Fata gahunda yo kubonana n\'umuganga', 'Komeza ukurikirana ibimenyetso byawe', 'Nywa amazi menshi kandi uruhuke'],
        fr: ['Réservez une téléconsultation', 'Suivez vos symptômes', 'Restez hydraté et reposez-vous'],
      },
    };
  }

  return {
    level: 'self-care',
    title: {
      en: 'Self-Care Guidance',
      rw: 'Inama zo Kwivuza',
      fr: 'Conseils d\'Auto-soins',
    },
    description: {
      en: 'Your symptoms appear mild. Here are some self-care recommendations. Monitor your symptoms and consult a doctor if they worsen.',
      rw: 'Ibimenyetso byawe bigaragara ko ari ibyoroheje. Dore inama zo kwivuza. Komeza ukurikirana ibimenyetso byawe kandi ubonane n\'umuganga nibikomeye.',
      fr: 'Vos symptômes semblent légers. Voici des recommandations d\'auto-soins. Surveillez vos symptômes et consultez si ils s\'aggravent.',
    },
    recommendations: {
      en: ['Rest and stay hydrated', 'Take over-the-counter pain relief if needed', 'Monitor symptoms for 48 hours', 'Seek medical help if symptoms worsen'],
      rw: ['Ruhuka kandi unywe amazi menshi', 'Fata imiti y\'ububabare niba bikenewe', 'Kurikirana ibimenyetso mu masaha 48', 'Shaka ubuvuzi nibikomeye'],
      fr: ['Reposez-vous et restez hydraté', 'Prenez un analgésique si nécessaire', 'Surveillez les symptômes pendant 48h', 'Consultez si les symptômes s\'aggravent'],
    },
  };
}

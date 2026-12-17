export const PHONE_DISPLAY = '585-603-8400';
export const PHONE_TEL = 'tel:+15856038400';
export const PHONE_SMS = 'sms:+15856038400';
export const PHONE_SMS_RAW = '+15856038400';
export const INSTAGRAM_HANDLE = '@jandl_heatingandcooling';

export const SERVICE_OPTIONS = [
  'Heating repair',
  'Cooling repair',
  'Maintenance',
  'Not sure',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];

export const WHEN_OPTIONS = [
  'As soon as possible',
  'Today',
  'Tomorrow morning',
  'Tomorrow afternoon',
  'This week — flexible',
] as const;

export interface SymptomItem {
  number: string;
  title: string;
  description: string;
  service: ServiceOption;
  note: string;
}

export const SYMPTOM_ITEMS: SymptomItem[] = [
  {
    number: '/01',
    title: "Furnace won\u2019t start",
    description: 'Thermostat is calling for heat, but the house keeps getting colder.',
    service: 'Heating repair',
    note: 'My furnace will not start.',
  },
  {
    number: '/02',
    title: 'AC blowing warm',
    description: 'The fan runs, the air does not cool, and the upstairs is unbearable.',
    service: 'Cooling repair',
    note: 'My AC is blowing warm air.',
  },
  {
    number: '/03',
    title: 'Uneven rooms',
    description: 'One floor is fine, another never reaches the thermostat setting.',
    service: 'Not sure',
    note: 'Some rooms are much hotter or colder than others.',
  },
  {
    number: '/04',
    title: 'Noise or short cycling',
    description: 'Banging, rattling, or a system that starts and stops over and over.',
    service: 'Not sure',
    note: 'My system is making strange noises or turning on and off repeatedly.',
  },
];

export interface ServiceCardData {
  id: 'heating' | 'cooling' | 'maintenance';
  number: string;
  title: string;
  description: string;
  bullets: string[];
  buttonLabel: string;
  service: ServiceOption;
  featured?: boolean;
}

export const SERVICE_CARDS: ServiceCardData[] = [
  {
    id: 'heating',
    number: '01',
    title: 'Heating',
    description:
      'When the furnace quits in a Rochester winter, you need it diagnosed and dealt with — not a lecture.',
    bullets: [
      'Furnace repair & diagnostics',
      'No-heat troubleshooting',
      'Heating system maintenance',
      'Thermostat & controls check',
    ],
    buttonLabel: 'Book heating service',
    service: 'Heating repair',
  },
  {
    id: 'cooling',
    number: '02',
    title: 'Cooling',
    description:
      'Warm air, weak airflow, or a condenser sitting silent on the hottest week of the year.',
    bullets: [
      'AC repair & diagnostics',
      'Condenser & airflow issues',
      'Cooling system maintenance',
      'Seasonal start-up checks',
    ],
    buttonLabel: 'Book cooling service',
    service: 'Cooling repair',
    featured: true,
  },
  {
    id: 'maintenance',
    number: '03',
    title: 'Maintenance',
    description:
      'Regular checks catch small problems while they are still small — before the coldest or hottest night.',
    bullets: [
      'Seasonal system check-ups',
      'Filter & airflow review',
      'Strange-noise investigation',
      'Not-sure diagnostics',
    ],
    buttonLabel: 'Book maintenance',
    service: 'Maintenance',
  },
];

export interface FaqItem {
  question: string;
  type: 'hours' | 'area' | 'ready' | 'cost' | 'book';
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Are you really open 24 hours?',
    type: 'hours',
  },
  {
    question: 'Which area do you serve?',
    type: 'area',
  },
  {
    question: 'What should I have ready when I call?',
    type: 'ready',
  },
  {
    question: 'How much will the repair cost?',
    type: 'cost',
  },
  {
    question: 'How do I book — call, text, or form?',
    type: 'book',
  },
];

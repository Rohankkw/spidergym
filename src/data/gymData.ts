export interface HeroTelemetryItem {
  value: string;
  ghostMask: string;
  label: string;
  ariaLabel: string;
}

export type HeroBackdropKind = 'wordmark' | 'barbell-plate' | 'clock-matrix' | 'track-lanes';

export interface HeroSlide {
  id: string;
  indexLabel: string;
  tabLabel: string;
  headlineLines: [string, string, string];
  subcopy: string;
  ctaLabel: string;
  backdropKind: HeroBackdropKind;
  backdropTitle: string;
  backdropSubtitle: string;
  imageSrc: string;
  imageAlt: string;
  telemetry: [HeroTelemetryItem, HeroTelemetryItem, HeroTelemetryItem];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'strength-conditioning',
    indexLabel: '01',
    tabLabel: 'Strength',
    headlineLines: ['PRECISION', 'STRENGTH &', 'CONDITIONING'],
    subcopy:
      'Structured barbell progression, timed EMOM intervals, and live scoreboard accountability.',
    ctaLabel: 'Book a Free Trial',
    backdropKind: 'wordmark',
    backdropTitle: 'SPIDER GYM',
    backdropSubtitle: 'EVERY REP COUNTED',
    imageSrc: '/assets/plates/hero-bodybuilder.png',
    imageAlt:
      'Indian bodybuilder in black training tank top emerging in front of Spider Gym poster typography',
    telemetry: [
      { value: '04:00', ghostMask: '88:88', label: 'EMOM', ariaLabel: '4 minute EMOM interval' },
      { value: '85%', ghostMask: '888%', label: '1RM', ariaLabel: '85 percent 1RM target' },
      { value: '92%', ghostMask: '888%', label: 'RETENTION', ariaLabel: '92 percent member retention' },
    ],
  },
  {
    id: 'barbell-floor',
    indexLabel: '02',
    tabLabel: 'Barbell',
    headlineLines: ['BUILT ON', 'THE BARBELL', 'PLATFORM'],
    subcopy:
      'Periodized squat, press, and Olympic pull cycles coached with calibrated competition steel.',
    ctaLabel: 'Book a Free Trial',
    backdropKind: 'barbell-plate',
    backdropTitle: '220 KG',
    backdropSubtitle: 'CALIBRATED STEEL',
    imageSrc: '/assets/plates/hero-barbell.png',
    imageAlt:
      'Indian Olympic weightlifter holding a barbell in front-rack stance in front of calibrated weight plate geometry',
    telemetry: [
      { value: '06:00', ghostMask: '88:88', label: 'FIRST LIFT', ariaLabel: '06:00 first lift block' },
      { value: '12', ghostMask: '88', label: 'WEEK CYCLE', ariaLabel: '12 week training cycle' },
      { value: '100%', ghostMask: '888%', label: 'COACHED', ariaLabel: '100 percent coached floor' },
    ],
  },
  {
    id: 'engine-blocks',
    indexLabel: '03',
    tabLabel: 'Engine',
    headlineLines: ['ENGINE &', 'THRESHOLD', 'INTERVALS'],
    subcopy:
      'Forty-five minute metabolic conditioning blocks paced off synchronized eight-cell gym clocks.',
    ctaLabel: 'Book a Free Trial',
    backdropKind: 'clock-matrix',
    backdropTitle: '45:00',
    backdropSubtitle: 'PACE THE CLOCK',
    imageSrc: '/assets/plates/hero-kettlebell.png',
    imageAlt:
      'Indian conditioning trainer pressing a kettlebell in front of oversized seven-segment clock digits',
    telemetry: [
      { value: '45:00', ghostMask: '88:88', label: 'BLOCK TIME', ariaLabel: '45 minute conditioning block' },
      { value: '185', ghostMask: '888', label: 'PEAK BPM', ariaLabel: '185 peak heart rate beats per minute' },
      { value: '16', ghostMask: '88', label: 'TURF LANES', ariaLabel: '16 conditioning turf lanes' },
    ],
  },
  {
    id: 'mobility-speed',
    indexLabel: '04',
    tabLabel: 'Durability',
    headlineLines: ['BUILT TO', 'STAY', 'DURABLE'],
    subcopy:
      'End-range joint strength, explosive turf acceleration, and structured recovery between heavy sessions.',
    ctaLabel: 'Book a Free Trial',
    backdropKind: 'track-lanes',
    backdropTitle: 'NO LIMITS',
    backdropSubtitle: 'ZERO WEAK LINKS',
    imageSrc: '/assets/plates/hero-mobility.png',
    imageAlt:
      'Indian sprint and mobility athlete in black training kit framed by track lane hairlines',
    telemetry: [
      { value: '03:00', ghostMask: '88:88', label: 'RECOVERY', ariaLabel: '3 minute recovery interval' },
      { value: '96%', ghostMask: '888%', label: 'MOBILITY', ariaLabel: '96 percent mobility benchmark' },
      { value: '15', ghostMask: '88', label: 'HRS OPEN', ariaLabel: '15 hours open daily' },
    ],
  },
];

export interface TrainingBlock {
  id: string;
  time: string;
  ghostMask: string;
  tone: 'red' | 'amber';
  title: string;
  subtitle: string;
  coach: string;
  duration: string;
  spotsLeft: number;
}

export interface ProgramTrack {
  code: string;
  name: string;
  cadence: string;
  focus: string;
  metric: string;
}

export interface CoachProfile {
  name: string;
  role: string;
  specialty: string;
  shift: string;
}

export interface MembershipPlan {
  tier: string;
  access: string;
  price: string;
  cadence: string;
}

export interface TimerPreset {
  id: string;
  label: string;
  seconds: number;
  note: string;
}

export const TRAINING_BLOCKS: TrainingBlock[] = [
  {
    id: 'strength-base',
    time: '06:00',
    ghostMask: '88:88',
    tone: 'red',
    title: 'STRENGTH BASE',
    subtitle: 'BARBELL 80%',
    coach: 'Marcus Vance',
    duration: '60 MIN',
    spotsLeft: 4,
  },
  {
    id: 'engine-emom',
    time: '09:30',
    ghostMask: '88:88',
    tone: 'amber',
    title: 'ENGINE EMOM',
    subtitle: '40 MIN',
    coach: 'Sarah Chen',
    duration: '45 MIN',
    spotsLeft: 6,
  },
  {
    id: 'power-sprint',
    time: '12:15',
    ghostMask: '88:88',
    tone: 'red',
    title: 'POWER & SPRINT',
    subtitle: 'INTERVAL',
    coach: 'Devon Brooks',
    duration: '45 MIN',
    spotsLeft: 5,
  },
  {
    id: 'conditioning',
    time: '17:30',
    ghostMask: '88:88',
    tone: 'amber',
    title: 'CONDITIONING',
    subtitle: 'THRESHOLD',
    coach: 'Elena Rostova',
    duration: '50 MIN',
    spotsLeft: 3,
  },
  {
    id: 'heavy-compound',
    time: '19:00',
    ghostMask: '88:88',
    tone: 'red',
    title: 'HEAVY COMPOUND',
    subtitle: '1RM TEST',
    coach: 'Marcus Vance',
    duration: '60 MIN',
    spotsLeft: 2,
  },
];

export const TIMER_PRESETS: TimerPreset[] = [
  {
    id: 'emom-4',
    label: 'EMOM 04:00',
    seconds: 240,
    note: 'Every minute on the minute: 3 heavy cleans + 60m sled push',
  },
  {
    id: 'threshold-12',
    label: 'THRESHOLD 12:00',
    seconds: 720,
    note: 'Sustained aerobic output tracked across 4 x 3-minute erg splits',
  },
  {
    id: 'sprint-90',
    label: 'SPRINT 01:30',
    seconds: 90,
    note: 'Max-effort turf drive with full 90-second phosphagen recovery',
  },
];

export const PROGRAM_TRACKS: ProgramTrack[] = [
  {
    code: '01',
    name: 'BARBELL PROGRESSION',
    cadence: '4 DAYS / WK',
    focus: 'Squat, press, and pull cycles programmed at 75–90% 1RM',
    metric: '12-WK BLOCK',
  },
  {
    code: '02',
    name: 'SCOREBOARD METCON',
    cadence: 'DAILY',
    focus: 'Timed EMOM and threshold blocks anchored to live gym clocks',
    metric: '45 MIN',
  },
  {
    code: '03',
    name: 'OLYMPIC & POWER',
    cadence: '3 DAYS / WK',
    focus: 'Snatch, clean & jerk velocity work with barbell video feedback',
    metric: '60 MIN',
  },
  {
    code: '04',
    name: 'MOBILITY & TISSUE LAB',
    cadence: '2 DAYS / WK',
    focus: 'End-range joint strength, thoracic work, and recovery protocol',
    metric: '40 MIN',
  },
];

export const COACHES: CoachProfile[] = [
  {
    name: 'MARCUS VANCE',
    role: 'Head of Strength',
    specialty: 'Powerlifting & linear periodization',
    shift: '06:00 – 14:00',
  },
  {
    name: 'ELENA ROSTOVA',
    role: 'Conditioning Lead',
    specialty: 'Lactate threshold & ergometer pacing',
    shift: '11:00 – 20:00',
  },
  {
    name: 'DEVON BROOKS',
    role: 'Sprint & Olympic',
    specialty: 'Turf acceleration & clean/snatch mechanics',
    shift: '07:00 – 16:00',
  },
  {
    name: 'SARAH CHEN',
    role: 'Movement & Mobility',
    specialty: 'Joint durability & return-to-load coaching',
    shift: '09:00 – 19:00',
  },
];

export const MEMBERSHIPS: MembershipPlan[] = [
  {
    tier: 'OPEN FLOOR',
    access: 'Full barbell bays, 30m sprint turf, and calibrated plates (06:00–21:00)',
    price: '₹4,999',
    cadence: '/ MO (SAMPLE)',
  },
  {
    tier: 'UNLIMITED BLOCKS',
    access: 'All daily coached sessions, live scoreboard tracking, and 12-week cycles',
    price: '₹8,499',
    cadence: '/ MO (SAMPLE)',
  },
  {
    tier: 'COACHING LAB 1:1',
    access: 'Unlimited blocks plus weekly private coaching and 1RM telemetry audits',
    price: '₹12,999',
    cadence: '/ MO (SAMPLE)',
  },
];

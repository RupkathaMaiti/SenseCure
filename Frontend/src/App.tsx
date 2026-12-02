import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode, SVGProps } from 'react';
import { DashboardRouter } from './Dashboards';
import aiHealthAssistant from './assets/ai-health-assistant.png';
import familyHealth from './assets/family-health.png';
import geneticDna from './assets/genetic-dna.png';
import healthHistory from './assets/health-history.png';
import medicalImaging from './assets/medical-imaging.png';
import realisticRedHeart from './assets/realistic-red-heart.png';
import reportAnalyzer from './assets/report-analyzer.png';

type IconProps = SVGProps<SVGSVGElement>;

const Icon = ({ children, className = '', ...props }: IconProps & { children: ReactNode }) => (
  <svg
    className={`size-6 ${className}`}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    {children}
  </svg>
);

const ArrowIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const CheckIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="m7 12 3 3 7-7" />
  </Icon>
);

const features: Array<{
  title: string;
  description: string;
  color: string;
  icon: ReactNode;
  image?: string;
}> = [
  {
    title: 'Disease Risk Assessment',
    description: 'Understand your risk factors with intelligent, personalized health assessments.',
    color: 'bg-[#eaf2ff] text-[#2563eb]',
    image: realisticRedHeart,
    icon: (
      <Icon>
        <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.25A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />
        <path d="M8.5 13h2l1.25-2.5 1.5 5 1.25-2.5h1" />
      </Icon>
    ),
  },
  {
    title: 'Genetic Health Intelligence',
    description: 'Translate complex genetic information into clear, actionable health insights.',
    color: 'bg-[#eef2ff] text-[#4f46e5]',
    image: geneticDna,
    icon: (
      <Icon>
        <path d="M8 3c0 6 8 12 8 18M16 3c0 6-8 12-8 18M9.5 6h5M8.5 10h7M8.5 14h7M9.5 18h5" />
      </Icon>
    ),
  },
  {
    title: 'Couple & Family Health',
    description: 'Build a healthier future together with insights designed for every generation.',
    color: 'bg-[#eff6ff] text-[#1d4ed8]',
    image: familyHealth,
    icon: (
      <Icon>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="10" r="2.5" />
        <path d="M3.5 19c.5-3.4 2.3-5 5.5-5s5 1.6 5.5 5M14 15c3.8-.9 6.1.5 6.5 4" />
      </Icon>
    ),
  },
  {
    title: 'Medical Image Analysis',
    description: 'Use AI-assisted analysis to identify meaningful patterns in medical images.',
    color: 'bg-[#e0f2fe] text-[#0369a1]',
    image: medicalImaging,
    icon: (
      <Icon>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <circle cx="9" cy="9" r="1.5" />
        <path d="m6.5 17 4-4 2.5 2 2.5-3 2 2.5" />
      </Icon>
    ),
  },
  {
    title: 'Medical Report Analyzer',
    description: 'Turn dense medical reports into simple summaries you can understand.',
    color: 'bg-[#eef2ff] text-[#4338ca]',
    image: reportAnalyzer,
    icon: (
      <Icon>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v5h4M10 12h5M10 16h5" />
      </Icon>
    ),
  },
  {
    title: 'AI Health Assistant',
    description: 'Ask health questions and get supportive guidance whenever you need it.',
    color: 'bg-[#e8f3ff] text-[#0284c7]',
    image: aiHealthAssistant,
    icon: (
      <Icon>
        <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5v-7Z" />
        <path d="M8 10h.01M12 10h.01M16 10h.01" />
      </Icon>
    ),
  },
  {
    title: 'Health History',
    description: 'Keep assessments, reports and health measurement trends organized in one private timeline.',
    color: 'bg-[#eaf2ff] text-[#2563eb]',
    image: healthHistory,
    icon: (
      <Icon>
        <path d="M4 19V9M10 19V5M16 19v-7M22 19H2" />
      </Icon>
    ),
  },
];

const steps = [
  {
    number: '01',
    title: 'Select your health profile',
    description: 'Choose the area of health you want to explore and tell us what matters to you.',
  },
  {
    number: '02',
    title: 'Complete an assessment',
    description: 'Answer a few focused questions or securely add the health information you have.',
  },
  {
    number: '03',
    title: 'Understand your results',
    description: 'Get clear, personalized insights with practical next steps for your health journey.',
  },
];

const predictionFields = [
  { key: 'age', label: 'Age', type: 'number', value: '52', min: 18, max: 100 },
  {
    key: 'fastingBloodSugar',
    label: 'Fasting Blood Sugar > 120 mg/dl',
    type: 'select',
    value: '0',
    options: [
      { value: '0', label: 'No' },
      { value: '1', label: 'Yes' },
    ],
  },
  { key: 'oldpeak', label: 'Oldpeak (ST depression)', type: 'number', value: '1.0', min: 0, max: 10, step: 0.1 },
  {
    key: 'sex',
    label: 'Sex',
    type: 'select',
    value: '0',
    options: [
      { value: '0', label: 'Female' },
      { value: '1', label: 'Male' },
    ],
  },
  { key: 'restingEcg', label: 'Resting ECG', type: 'number', value: '1', min: 0, max: 2 },
  { key: 'slope', label: 'ST Slope', type: 'number', value: '2', min: 0, max: 2 },
  { key: 'chestPain', label: 'Chest Pain Type', type: 'number', value: '0', min: 0, max: 3 },
  { key: 'maxHeartRate', label: 'Maximum Heart Rate', type: 'number', value: '168', min: 50, max: 250 },
  { key: 'majorVessels', label: 'Number of Major Vessels', type: 'number', value: '0', min: 0, max: 4 },
  { key: 'restingBloodPressure', label: 'Resting Blood Pressure', type: 'number', value: '125', min: 70, max: 250 },
  {
    key: 'exerciseAngina',
    label: 'Exercise Induced Angina',
    type: 'select',
    value: '0',
    options: [
      { value: '0', label: 'No' },
      { value: '1', label: 'Yes' },
    ],
  },
  { key: 'thal', label: 'Thalassemia', type: 'number', value: '2', min: 0, max: 3 },
  { key: 'cholesterol', label: 'Cholesterol', type: 'number', value: '212', min: 80, max: 600 },
] as const;

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a href="#" className="flex items-center gap-2.5" aria-label="SenseCure home">
      <span className="relative grid size-9 place-items-center rounded-xl bg-[#2563eb] text-white shadow-sm">
        <span className="absolute h-4 w-1.5 rounded-full bg-white/95" />
        <span className="absolute h-1.5 w-4 rounded-full bg-white/95" />
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-[#60a5fa]" />
      </span>
      <span className={`text-[21px] font-bold tracking-[-0.04em] ${inverse ? 'text-white' : 'text-[#0f2f63]'}`}>
        Sense<span className={inverse ? 'text-[#bfdbfe]' : 'text-[#3b82f6]'}>Cure</span>
      </span>
    </a>
  );
}

function HealthVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[530px] lg:mr-0">
      <div className="absolute inset-[10%] rounded-full bg-[#cfe1ff]/60 blur-3xl" />
      <div className="relative overflow-hidden rounded-[34px] border border-white/90 bg-white/75 p-4 shadow-[0_30px_80px_rgba(37,99,235,0.14)] backdrop-blur-xl sm:p-6">
        <div className="rounded-[24px] bg-[#f7faff] p-5 sm:p-7">
          <div className="mb-7 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7185a6]">Health overview</p>
              <p className="mt-1 text-lg font-bold text-[#102f60]">Your wellness snapshot</p>
            </div>
            <div className="grid size-10 place-items-center rounded-full bg-white text-[#2563eb] shadow-sm">
              <Icon className="size-5">
                <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1" />
                <circle cx="12" cy="12" r="4" />
              </Icon>
            </div>
          </div>

          <div className="grid grid-cols-[1.1fr_0.9fr] gap-3">
            <div className="rounded-2xl bg-[#2563eb] p-5 text-white">
              <p className="text-xs font-medium text-white/65">Health score</p>
              <div className="mt-3 flex items-end gap-1.5">
                <span className="text-4xl font-bold tracking-[-0.05em]">84</span>
                <span className="mb-1 text-sm text-white/60">/ 100</span>
              </div>
              <div className="mt-5 h-1.5 rounded-full bg-white/20">
                <div className="h-full w-[84%] rounded-full bg-[#93c5fd]" />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#dbeafe]">
                <CheckIcon className="size-4 rounded-full bg-white/10" /> Looking good
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl border border-[#dfe8f5] bg-white p-5">
              <div className="flex size-9 items-center justify-center rounded-xl bg-[#eaf2ff] text-[#3b82f6]">
                <Icon className="size-5">
                  <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.25A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />
                </Icon>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#102f60]">12</p>
                <p className="text-xs leading-5 text-[#7084a5]">health insights found</p>
              </div>
            </div>
          </div>

          <div className="mt-3 rounded-2xl border border-[#dfe8f5] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-[#173968]">Assessment progress</p>
                <p className="mt-1 text-xs text-[#7c8fac]">Personal health profile</p>
              </div>
              <span className="rounded-full bg-[#e8f1ff] px-3 py-1 text-xs font-bold text-[#2563eb]">72%</span>
            </div>
            <div className="mt-4 flex h-10 items-end gap-2">
              {[45, 65, 48, 78, 62, 88, 72].map((height, index) => (
                <span
                  key={index}
                  className={`flex-1 rounded-t-md ${index === 5 ? 'bg-[#60a5fa]' : 'bg-[#bfdbfe]'}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -left-5 top-[22%] hidden items-center gap-3 rounded-2xl border border-white bg-white/95 p-3.5 shadow-[0_14px_35px_rgba(37,99,235,0.13)] sm:flex">
        <span className="grid size-9 place-items-center rounded-xl bg-[#eaf2ff] text-[#2563eb]">
          <CheckIcon className="size-5" />
        </span>
        <div>
          <p className="text-xs font-bold text-[#183a6b]">Data protected</p>
          <p className="text-[10px] text-[#8192ad]">Private & secure</p>
        </div>
      </div>
    </div>
  );
}

function DiseasePredictionPage() {
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(predictionFields.map((field) => [field.key, field.value])),
  );
  const [result, setResult] = useState<'lower' | 'elevated' | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const score =
      (Number(values.age) >= 55 ? 1 : 0) +
      (Number(values.cholesterol) >= 240 ? 1 : 0) +
      (Number(values.restingBloodPressure) >= 140 ? 1 : 0) +
      Number(values.exerciseAngina) +
      Number(values.fastingBloodSugar);
    setResult(score >= 2 ? 'elevated' : 'lower');
  };

  return (
    <main className="min-h-screen bg-[#f8faff] text-[#102f60]">
      <header className="border-b border-[#e1e9f5] bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <Logo />
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full border border-[#d5e0f0] px-4 py-2 text-sm font-bold text-[#264b7d] transition hover:border-[#9bb9e6] hover:bg-[#f2f7ff]"
          >
            <Icon className="size-4">
              <path d="m15 18-6-6 6-6" />
            </Icon>
            Back to home
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden px-5 py-14 sm:py-20 lg:px-8">
        <div className="absolute -right-24 -top-32 size-[30rem] rounded-full bg-[#e5efff] blur-3xl" />
        <div className="absolute -left-36 bottom-0 size-80 rounded-full bg-[#edf4ff] blur-3xl" />
        <div className="relative mx-auto max-w-[1180px]">
          <div className="mb-10 max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#eaf2ff] px-3.5 py-2 text-xs font-bold text-[#2563eb]">
              <Icon className="size-4">
                <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.25A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />
                <path d="M8.5 13h2l1.25-2.5 1.5 5 1.25-2.5h1" />
              </Icon>
              Disease risk assessment
            </div>
            <h1 className="text-4xl font-bold tracking-[-0.045em] text-[#0b2a5b] sm:text-5xl">Heart Disease Risk Predictor</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#637897]">
              Enter the health details below to receive an AI-assisted risk estimate. Your information stays private and
              is not stored.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-[28px] border border-[#dfe8f5] bg-white p-6 shadow-[0_24px_70px_rgba(37,99,235,0.09)] sm:p-9 lg:p-11"
          >
            <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#e1e9f5] pb-7 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">Patient details</p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#102f60] sm:text-3xl">
                  Complete the assessment
                </h2>
              </div>
              <p className="text-xs font-medium text-[#7185a6]">All fields are required</p>
            </div>

            <div className="grid gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-3">
              {predictionFields.map((field) => (
                <label key={field.key} className="block">
                  <span className="mb-2.5 block text-sm font-semibold text-[#264b7d]">{field.label}</span>
                  {field.type === 'select' ? (
                    <select
                      value={values[field.key]}
                      onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                      className="h-12 w-full appearance-none rounded-xl border border-[#dfe8f5] bg-[#f2f6fc] px-4 text-sm font-semibold text-[#173968] outline-none transition focus:border-[#60a5fa] focus:bg-white focus:ring-4 focus:ring-[#dbeafe]"
                    >
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type="number"
                      required
                      value={values[field.key]}
                      min={field.min}
                      max={field.max}
                      step={'step' in field ? field.step : 1}
                      onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                      className="h-12 w-full rounded-xl border border-[#dfe8f5] bg-[#f2f6fc] px-4 text-sm font-semibold text-[#173968] outline-none transition focus:border-[#60a5fa] focus:bg-white focus:ring-4 focus:ring-[#dbeafe]"
                    />
                  )}
                </label>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-5 border-t border-[#e1e9f5] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xl text-xs leading-5 text-[#7185a6]">
                This tool provides an informational estimate only and does not replace evaluation or advice from a
                qualified healthcare professional.
              </p>
              <button
                type="submit"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2563eb] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,99,235,0.22)] transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
              >
                Predict risk <ArrowIcon className="size-4" />
              </button>
            </div>

            {result && (
              <div
                className={`mt-7 rounded-2xl border p-5 ${
                  result === 'lower'
                    ? 'border-[#bfdbfe] bg-[#eff6ff] text-[#1e40af]'
                    : 'border-[#93c5fd] bg-[#eaf2ff] text-[#0b2a5b]'
                }`}
                role="status"
              >
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white text-[#2563eb]">
                    <Icon className="size-5">
                      <path d="M12 8v4M12 16h.01" />
                      <circle cx="12" cy="12" r="9" />
                    </Icon>
                  </span>
                  <div>
                    <p className="font-bold">
                      {result === 'lower' ? 'Lower risk indicators detected' : 'Some elevated risk indicators detected'}
                    </p>
                    <p className="mt-1 text-sm leading-6 opacity-80">
                      Discuss this estimate and your complete health history with a healthcare professional.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (hash === '#disease-prediction') {
    return <DashboardRouter hash="#dashboard/disease" />;
  }

  if (hash.startsWith('#dashboard/') || hash.startsWith('#assessment/')) {
    return <DashboardRouter hash={hash} />;
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8faff] text-[#102f60]">
      <header className="relative z-20 border-b border-[#e1e9f5] bg-[#f8faff]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between px-5 lg:px-8">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
            {[
              ['Home', '#'],
              ['Health Categories', '#dashboard/health'],
              ['Disease Prediction', '#dashboard/disease'],
              ['Genetic Health', '#dashboard/genetic'],
              ['About Us', '#about-us'],
            ].map(([item, href], index) => (
              <a
                key={item}
                href={href}
                className={`text-[13px] font-semibold transition-colors hover:text-[#2563eb] ${
                  index === 0 ? 'text-[#2563eb]' : 'text-[#506784]'
                }`}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <a href="#sign-in" className="hidden px-3 py-2 text-sm font-semibold text-[#405a7c] hover:text-[#2563eb] sm:block">
              Sign In
            </a>
            <a
              href="#get-started"
              className="rounded-full bg-[#2563eb] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1d4ed8] sm:px-5 sm:text-sm"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      <section className="relative">
        <div className="absolute -left-24 top-20 size-72 rounded-full bg-[#e5efff]/70 blur-3xl" />
        <div className="absolute right-[-8rem] top-[-6rem] size-[30rem] rounded-full bg-[#edf4ff]/70 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 pb-24 pt-16 lg:grid-cols-[1.06fr_0.94fr] lg:px-8 lg:pb-28 lg:pt-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9e5f7] bg-white px-3.5 py-2 text-xs font-bold text-[#315f9d] shadow-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#60a5fa] opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-[#3b82f6]" />
              </span>
              A smarter way to understand your health
            </div>
            <h1 className="max-w-[690px] text-[48px] font-bold leading-[1.04] tracking-[-0.055em] text-[#0b2a5b] sm:text-[64px] lg:text-[72px]">
              Your Health. <br />
              Your Data. <br />
              <span className="text-[#2563eb]">Your Intelligence.</span>
            </h1>
            <p className="mt-7 max-w-[620px] text-[16px] leading-8 text-[#637897] sm:text-[18px]">
              An AI-powered health intelligence platform bringing disease-risk assessments, genetic insights and medical
              report analysis together in one place.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#dashboard/health"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563eb] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,99,235,0.2)] transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
              >
                Explore Health Assessments <ArrowIcon className="size-4" />
              </a>
              <a
                href="#get-started"
                className="inline-flex items-center justify-center rounded-full border border-[#d5e0f0] bg-white px-6 py-3.5 text-sm font-bold text-[#264b7d] transition hover:border-[#9bb9e6] hover:bg-[#f2f7ff]"
              >
                Get Started
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-[#6d819f]">
              {['Private by design', 'AI-powered insights', 'Easy to understand'].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="grid size-4 place-items-center rounded-full bg-[#e5efff] text-[#2563eb]">
                    <CheckIcon className="size-3" />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <HealthVisual />
        </div>
      </section>

      <section id="health-categories" className="border-y border-[#e2eaf5] bg-white py-24">
        <div className="mx-auto max-w-[1240px] px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563eb]">One connected health platform</p>
              <h2 className="mt-4 max-w-[680px] text-4xl font-bold tracking-[-0.045em] text-[#0d2e5f] sm:text-5xl">
                Understand more about your health
              </h2>
            </div>
            <p className="max-w-[390px] text-sm leading-7 text-[#687d9b]">
              Explore intelligent tools built to make personal and family health information clearer and more useful.
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <a
                key={feature.title}
                href={
                  {
                    'Disease Risk Assessment': '#dashboard/disease',
                    'Genetic Health Intelligence': '#dashboard/genetic',
                    'Couple & Family Health': '#dashboard/family',
                    'Medical Image Analysis': '#dashboard/imaging',
                    'Medical Report Analyzer': '#dashboard/reports',
                    'AI Health Assistant': '#dashboard/assistant',
                    'Health History': '#dashboard/history',
                  }[feature.title]
                }
                className="group rounded-[24px] border border-[#dfe8f5] bg-[#fbfcff] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#bfd0e9] hover:bg-white hover:shadow-[0_18px_45px_rgba(37,99,235,0.09)]"
              >
                {feature.image && (
                  <div className="-mx-6 -mt-6 mb-5 h-40 overflow-hidden rounded-t-[24px] border-b border-[#dfe8f5] bg-[#eaf2ff]">
                    <img
                      src={feature.image}
                      alt=""
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className={`grid size-12 place-items-center rounded-2xl ${feature.color}`}>
                  <span className="size-6">{feature.icon}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold tracking-[-0.02em] text-[#153665]">{feature.title}</h3>
                <p className="mt-2.5 min-h-[48px] text-sm leading-6 text-[#6f829f]">{feature.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#2563eb]">
                  Learn more
                  <ArrowIcon className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="get-started" className="relative bg-[#f0f5fd] py-24 lg:py-28">
        <div className="absolute left-1/2 top-0 h-px w-24 -translate-x-1/2 bg-[#b9cce8]" />
        <div className="mx-auto max-w-[1120px] px-5 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#2563eb]">Simple by design</p>
            <h2 className="mt-4 text-4xl font-bold tracking-[-0.045em] text-[#0d2e5f] sm:text-5xl">How SenseCure works</h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#687d9b]">
              From questions to clarity in three straightforward steps.
            </p>
          </div>

          <div className="relative mt-16 grid gap-5 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-9 hidden border-t border-dashed border-[#b8c9e2] md:block" />
            {steps.map((step, index) => (
              <div key={step.number} className="relative rounded-[24px] border border-[#dbe5f2] bg-white p-7 shadow-[0_12px_35px_rgba(37,99,235,0.06)]">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="grid size-[58px] place-items-center rounded-2xl bg-[#2563eb] text-base font-bold text-white shadow-[0_8px_20px_rgba(37,99,235,0.18)]">
                    {step.number}
                  </span>
                  {index < 2 && <ArrowIcon className="size-5 text-[#91a9ca] md:hidden" />}
                </div>
                <h3 className="mt-7 text-xl font-bold tracking-[-0.03em] text-[#153665]">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#6c819f]">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-[#60a5fa] px-7 py-3.5 text-sm font-bold text-[#0b2a5b] shadow-[0_10px_25px_rgba(37,99,235,0.16)] transition hover:-translate-y-0.5 hover:bg-[#3b82f6]"
            >
              Start your health journey <ArrowIcon className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-[#0b2550] py-7 text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-5 sm:flex-row lg:px-8">
          <Logo inverse />
          <p className="text-xs text-white/55">Your health insights, made clear.</p>
          <p className="text-xs text-white/45">© 2025 SenseCure. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

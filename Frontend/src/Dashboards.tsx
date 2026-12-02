import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode, SVGProps } from 'react';
import realisticRedHeart from './assets/realistic-red-heart.png';
import { HeartDiseaseAssessment } from './HeartDiseaseAssessment';
import { HypertensionAssessment } from './HypertensionAssessment';

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, className = '', ...props }: IconProps & { children: ReactNode }) {
  return (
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
}

const Arrow = ({ className = '' }: { className?: string }) => (
  <Icon className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Icon>
);

const Check = ({ className = '' }: { className?: string }) => (
  <Icon className={className}>
    <path d="m6 12 4 4 8-8" />
  </Icon>
);

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5" aria-label="SenseCure home">
      <span className="relative grid size-9 place-items-center rounded-xl bg-[#2563eb] text-white shadow-sm">
        <span className="absolute h-4 w-1.5 rounded-full bg-white" />
        <span className="absolute h-1.5 w-4 rounded-full bg-white" />
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-white bg-[#60a5fa]" />
      </span>
      <span className="text-[21px] font-bold tracking-[-0.04em] text-[#0f2f63]">
        Sense<span className="text-[#3b82f6]">Cure</span>
      </span>
    </a>
  );
}

const workspaceLinks = [
  { name: 'Health Categories', href: '#dashboard/health', icon: 'HC' },
  { name: 'Disease Prediction', href: '#dashboard/disease', icon: 'DP' },
  { name: 'Genetic Health', href: '#dashboard/genetic', icon: 'GH' },
  { name: 'Couple & Family', href: '#dashboard/family', icon: 'CF' },
  { name: 'Medical Imaging', href: '#dashboard/imaging', icon: 'MI' },
  { name: 'Report Analyzer', href: '#dashboard/reports', icon: 'RA' },
  { name: 'AI Assistant', href: '#dashboard/assistant', icon: 'AI' },
  { name: 'Health History', href: '#dashboard/history', icon: 'HH' },
];

function DashboardShell({
  active,
  eyebrow,
  title,
  description,
  children,
}: {
  active: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f5f8fd] text-[#102f60]">
      <header className="sticky top-0 z-30 border-b border-[#dfe8f5] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 lg:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <a href="#" className="hidden text-sm font-semibold text-[#637897] hover:text-[#2563eb] sm:block">
              Return home
            </a>
            <span className="grid size-9 place-items-center rounded-full bg-[#eaf2ff] text-xs font-bold text-[#2563eb]">SC</span>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-[1440px] lg:grid-cols-[245px_1fr]">
        <aside className="hidden min-h-[calc(100vh-72px)] border-r border-[#dfe8f5] bg-white p-5 lg:block">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#91a4c0]">Health workspace</p>
          <nav className="space-y-1">
            {workspaceLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition ${
                  active === link.name ? 'bg-[#eaf2ff] text-[#2563eb]' : 'text-[#5d7393] hover:bg-[#f5f8fd] hover:text-[#1d4ed8]'
                }`}
              >
                <span className="grid size-7 place-items-center rounded-lg bg-white text-base shadow-sm">{link.icon}</span>
                {link.name}
              </a>
            ))}
          </nav>
          <div className="mt-8 rounded-2xl bg-[#0b2a5b] p-4 text-white">
            <p className="text-xs font-bold">Medical safety</p>
            <p className="mt-2 text-[11px] leading-5 text-white/65">SenseCure supports informed conversations. It does not replace professional care.</p>
          </div>
        </aside>
        <div className="min-w-0 p-5 sm:p-8 lg:p-10">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#3b82f6]">{eyebrow}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-[-0.04em] text-[#0b2a5b] sm:text-4xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#637897]">{description}</p>
          </div>
          {children}
        </div>
      </div>
    </main>
  );
}

const diseaseCategories = [
  ['Cardiovascular Diseases', ['Heart Disease', 'Hypertension', 'Stroke Risk']],
  ['Endocrine and Hormonal Disorders', ['Thyroid Disorder', 'PCOS', 'Adrenal Dysfunction']],
  ['Metabolic Disorders', ['Type 2 Diabetes', 'Metabolic Syndrome', 'Obesity Risk']],
  ['Kidney and Urinary Disorders', ['Chronic Kidney Disease', 'Kidney Stone Risk', 'UTI Risk']],
  ['Liver and Digestive Diseases', ['Fatty Liver Disease', 'Cirrhosis Risk', 'IBS Assessment']],
  ['Cancer and Tumor Classification', ['Breast Tumor Classification', 'Lung Cancer Risk', 'Skin Lesion Review']],
  ['Neurological Disorders', ['Parkinson’s Risk', 'Migraine Pattern', 'Cognitive Decline']],
  ['Respiratory Diseases', ['Asthma Control', 'COPD Risk', 'Pneumonia Risk']],
  ['Blood Disorders', ['Anemia Classification', 'Clotting Risk', 'Thalassemia Screening']],
  ['Bone and Joint Disorders', ['Osteoporosis Risk', 'Arthritis Assessment', 'Gout Risk']],
  ['Infectious Diseases', ['Dengue Risk', 'Malaria Screening', 'Hepatitis Risk']],
  ['Skin Disorders', ['Acne Severity', 'Eczema Assessment', 'Psoriasis Risk']],
  ['Mental and Cognitive Health', ['Anxiety Screening', 'Depression Screening', 'Sleep Health']],
  ['Nutritional Deficiencies', ['Iron Deficiency', 'Vitamin D Deficiency', 'B12 Deficiency']],
  ['Eye Diseases', ['Diabetic Retinopathy', 'Glaucoma Risk', 'Macular Degeneration']],
] as const;

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const allConditions = diseaseCategories.flatMap(([category, conditions]) =>
  conditions.map((name) => ({ name, category, slug: slugify(name) })),
);

function ConditionLink({ name, compact = false }: { name: string; compact?: boolean }) {
  return (
    <a
      href={`#assessment/${slugify(name)}`}
      className={`group flex items-center justify-between rounded-xl border border-[#dfe8f5] bg-white transition hover:-translate-y-0.5 hover:border-[#93b7ef] hover:shadow-[0_8px_25px_rgba(37,99,235,0.08)] ${
        compact ? 'px-4 py-3' : 'p-4'
      }`}
    >
      <span className="text-sm font-semibold text-[#264b7d] group-hover:text-[#1d4ed8]">{name}</span>
      <Arrow className="size-4 text-[#91a4c0] transition group-hover:translate-x-1 group-hover:text-[#2563eb]" />
    </a>
  );
}

function DiseaseDashboard() {
  const [query, setQuery] = useState('');
  const filtered = diseaseCategories
    .map(([category, conditions]) => [category, conditions.filter((condition) => condition.toLowerCase().includes(query.toLowerCase()))] as const)
    .filter(([category, conditions]) => category.toLowerCase().includes(query.toLowerCase()) || conditions.length);

  return (
    <DashboardShell
      active="Disease Prediction"
      eyebrow="Clinical assessment library"
      title="Disease Prediction Dashboard"
      description="Explore assessments by health category. Each tool collects relevant parameters and provides an educational, non-diagnostic risk estimate."
    >
      <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-[#dfe8f5] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full max-w-md">
          <Icon className="absolute left-3.5 top-3 size-5 text-[#91a4c0]">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </Icon>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search conditions or categories"
            className="h-11 w-full rounded-xl bg-[#f2f6fc] pl-11 pr-4 text-sm outline-none ring-[#bfdbfe] focus:ring-4"
          />
        </div>
        <p className="text-xs font-semibold text-[#7185a6]">{allConditions.length} assessment pathways</p>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {filtered.map(([category, conditions], index) => (
          <section key={category} className="overflow-hidden rounded-2xl border border-[#dfe8f5] bg-white p-5 shadow-[0_8px_30px_rgba(37,99,235,0.04)]">
            {category === 'Cardiovascular Diseases' && (
              <div className="relative -mx-5 -mt-5 mb-5 h-44 overflow-hidden border-b border-[#dfe8f5] bg-[#eaf2ff]">
                <img
                  src={realisticRedHeart}
                  alt="Realistic red anatomical heart"
                  className="h-full w-full object-cover object-center transition duration-500 hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b2a5b]/40 to-transparent" />
                <span className="absolute bottom-3 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#2563eb] backdrop-blur">
                  Cardiovascular care
                </span>
              </div>
            )}
            <div className="mb-4 flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-[#eaf2ff] text-sm font-bold text-[#2563eb]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="font-bold tracking-[-0.02em] text-[#153665]">{category}</h2>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {conditions.map((condition) => (
                <ConditionLink key={condition} name={condition} compact />
              ))}
            </div>
          </section>
        ))}
      </div>
    </DashboardShell>
  );
}

const healthProfiles = [
  {
    title: 'Female / Reproductive Health',
    description: 'Assess menstrual, hormonal, fertility and preventive health concerns with respectful, private workflows.',
    accent: 'from-[#dbeafe] to-[#eff6ff]',
    icon: '01',
    assessments: ['PCOS', 'Endometriosis Risk', 'Menstrual Health', 'Breast Health', 'Pregnancy Wellness'],
  },
  {
    title: 'Male / Reproductive Health',
    description: 'Explore hormonal, reproductive, prostate and preventive health assessments designed for men.',
    accent: 'from-[#dbeafe] to-[#e0f2fe]',
    icon: '02',
    assessments: ['Prostate Health', 'Testosterone Health', 'Male Fertility', 'Erectile Health', 'Testicular Health'],
  },
  {
    title: 'General Health',
    description: 'Start with whole-body health checks for common risks, lifestyle factors and long-term wellness.',
    accent: 'from-[#e0e7ff] to-[#eff6ff]',
    icon: '03',
    assessments: ['Heart Disease', 'Type 2 Diabetes', 'Anemia Classification', 'Sleep Health', 'Nutritional Wellness'],
  },
];

function HealthNavigation() {
  return (
    <DashboardShell
      active="Health Categories"
      eyebrow="Personalized navigation"
      title="Choose your health profile"
      description="Begin with the profile that best fits your health question. These pathways organize assessments only and do not limit which tools you can access."
    >
      <div className="grid gap-6 xl:grid-cols-3">
        {healthProfiles.map((profile) => (
          <section key={profile.title} className="overflow-hidden rounded-[26px] border border-[#dfe8f5] bg-white">
            <div className={`relative h-44 bg-gradient-to-br ${profile.accent} p-6`}>
              <div className="absolute -right-8 -top-8 size-36 rounded-full border-[24px] border-white/35" />
              <div className="absolute bottom-[-50px] right-4 size-32 rounded-full bg-white/30 blur-xl" />
              <span className="grid size-16 place-items-center rounded-2xl bg-white text-3xl font-bold text-[#2563eb] shadow-[0_16px_35px_rgba(37,99,235,0.14)]">
                {profile.icon}
              </span>
              <div className="absolute bottom-5 left-6 right-6 flex h-8 items-end gap-1.5 opacity-50">
                {[30, 55, 42, 70, 48, 80, 60, 92, 66].map((height, index) => (
                  <span key={index} className="flex-1 rounded-t bg-[#3b82f6]" style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold tracking-[-0.03em] text-[#0b2a5b]">{profile.title}</h2>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#637897]">{profile.description}</p>
              <div className="mt-5 space-y-2">
                {profile.assessments.map((assessment) => (
                  <ConditionLink key={assessment} name={assessment} compact />
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </DashboardShell>
  );
}

function AssessmentPage({ slug }: { slug: string }) {
  const condition = allConditions.find((item) => item.slug === slug) ?? {
    name: slug
      .split('-')
      .map((word) => word[0]?.toUpperCase() + word.slice(1))
      .join(' '),
    category: 'Personal Health Assessment',
    slug,
  };

  // Heart Disease uses the real ML-powered assessment
  if (slug === 'heart-disease') {
    return (
      <DashboardShell
        active="Disease Prediction"
        eyebrow="Cardiovascular Diseases"
        title="Heart Disease Risk Assessment"
        description="Enter your clinical measurements below. Our ML model (Random Forest, 82% accuracy) will predict your probability of heart disease."
      >
        <HeartDiseaseAssessment />
      </DashboardShell>
    );
  }

  // Hypertension uses the real ML-powered assessment
  if (slug === 'hypertension') {
    return (
      <DashboardShell
        active="Disease Prediction"
        eyebrow="Cardiovascular Diseases"
        title="Hypertension Risk Assessment"
        description="Enter your health details below. Our ML model (Random Forest) will predict your probability of having hypertension."
      >
        <HypertensionAssessment />
      </DashboardShell>
    );
  }

  const [state, setState] = useState<'form' | 'loading' | 'result'>('form');

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setState('loading');
    window.setTimeout(() => setState('result'), 1200);
  };

  return (
    <DashboardShell
      active="Disease Prediction"
      eyebrow={condition.category}
      title={`${condition.name} Assessment`}
      description={`This guided assessment reviews common factors associated with ${condition.name.toLowerCase()}. Complete the required health parameters to receive an educational summary.`}
    >
      <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-[#7185a6]">
        <a href="#dashboard/disease" className="hover:text-[#2563eb]">Disease dashboard</a>
        <span>/</span>
        <span className="text-[#2563eb]">{condition.name}</span>
      </div>

      {state === 'form' && (
        <form onSubmit={submit} className="rounded-[26px] border border-[#dfe8f5] bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.06)] sm:p-9">
          <div className="mb-8 flex items-start gap-4 border-b border-[#e1e9f5] pb-7">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#eaf2ff] text-[#2563eb]">
              <Icon><path d="M4 12h4l2-5 4 10 2-5h4" /></Icon>
            </span>
            <div>
              <h2 className="text-xl font-bold text-[#153665]">Required health parameters</h2>
              <p className="mt-1 text-sm leading-6 text-[#7185a6]">Use recent measurements where possible. Fields marked required must be completed.</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Age', 'number', '42'],
              ['Biological sex', 'select', 'Select an option'],
              ['Primary symptom severity (0–10)', 'number', '3'],
              ['Symptom duration (weeks)', 'number', '2'],
              ['Family history', 'select', 'Select an option'],
              ['Current medications', 'text', 'List medications or none'],
              ['Resting blood pressure', 'number', '120'],
              ['Recent relevant lab value', 'number', '0'],
              ['Lifestyle activity level', 'select', 'Select an option'],
            ].map(([label, type, placeholder]) => (
              <label key={label} className="block">
                <span className="mb-2 block text-sm font-semibold text-[#264b7d]">{label}</span>
                {type === 'select' ? (
                  <select required defaultValue="" className="h-12 w-full rounded-xl border border-[#dfe8f5] bg-[#f2f6fc] px-4 text-sm text-[#405a7c] outline-none focus:border-[#60a5fa] focus:ring-4 focus:ring-[#dbeafe]">
                    <option value="" disabled>{placeholder}</option>
                    <option>No / Low</option>
                    <option>Yes / Moderate</option>
                    <option>High / Unsure</option>
                  </select>
                ) : (
                  <input
                    required
                    type={type}
                    placeholder={placeholder}
                    className="h-12 w-full rounded-xl border border-[#dfe8f5] bg-[#f2f6fc] px-4 text-sm outline-none focus:border-[#60a5fa] focus:ring-4 focus:ring-[#dbeafe]"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-[#f2f6fc] p-4 text-xs leading-6 text-[#637897]">
            <strong className="text-[#264b7d]">Privacy note:</strong> This prototype processes form values only in your current browser session and does not save them.
          </div>
          <button className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2563eb] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8]">
            Submit assessment <Arrow className="size-4" />
          </button>
        </form>
      )}

      {state === 'loading' && (
        <div className="grid min-h-[420px] place-items-center rounded-[26px] border border-[#dfe8f5] bg-white p-8 text-center">
          <div>
            <span className="mx-auto block size-14 animate-spin rounded-full border-4 border-[#dbeafe] border-t-[#2563eb]" />
            <h2 className="mt-6 text-xl font-bold text-[#153665]">Reviewing your health parameters</h2>
            <p className="mt-2 text-sm text-[#7185a6]">Preparing your educational assessment summary…</p>
          </div>
        </div>
      )}

      {state === 'result' && (
        <div className="rounded-[26px] border border-[#dfe8f5] bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.06)] sm:p-9">
          <div className="flex flex-col gap-6 border-b border-[#e1e9f5] pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">Assessment result</p>
              <h2 className="mt-2 text-2xl font-bold text-[#0b2a5b]">Clinical review may be helpful</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#637897]">Some responses may warrant a conversation with a qualified healthcare professional. This is not a diagnosis.</p>
            </div>
            <div className="relative grid size-28 shrink-0 place-items-center rounded-full bg-[#eaf2ff]">
              <div className="grid size-20 place-items-center rounded-full bg-white text-center shadow-sm">
                <span className="text-lg font-bold text-[#2563eb]">Review</span>
              </div>
            </div>
          </div>
          <div className="grid gap-5 py-8 lg:grid-cols-3">
            {[
              ['Factors reviewed', '9', 'Health and lifestyle inputs'],
              ['Suggested next step', 'Consult', 'Share concerns with a clinician'],
              ['Assessment type', 'Educational', 'Not a clinical diagnosis'],
            ].map(([label, value, detail]) => (
              <div key={label} className="rounded-2xl border border-[#dfe8f5] bg-[#f8faff] p-5">
                <p className="text-xs font-semibold text-[#7185a6]">{label}</p>
                <p className="mt-2 text-xl font-bold text-[#153665]">{value}</p>
                <p className="mt-1 text-xs leading-5 text-[#7185a6]">{detail}</p>
              </div>
            ))}
          </div>
          <div className="rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
            <h3 className="font-bold text-[#1e40af]">Model limitations and medical disclaimer</h3>
            <p className="mt-2 text-sm leading-6 text-[#315f9d]">
              Results can be incomplete or inaccurate and may not account for every symptom, medication, condition, or population. Do not delay care or change treatment based on this result. Seek urgent medical help for severe or sudden symptoms.
            </p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <button onClick={() => setState('form')} className="rounded-full border border-[#bfd0e9] px-6 py-3 text-sm font-bold text-[#264b7d] hover:bg-[#f2f7ff]">Update answers</button>
            <a href="#dashboard/disease" className="rounded-full bg-[#2563eb] px-6 py-3 text-sm font-bold text-white hover:bg-[#1d4ed8]">Explore more assessments</a>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

function StatCard({ title, value, detail }: { title: string; value: string; detail: string }) {
  return (
    <div className="rounded-2xl border border-[#dfe8f5] bg-white p-5">
      <p className="text-xs font-semibold text-[#7185a6]">{title}</p>
      <p className="mt-2 text-2xl font-bold text-[#153665]">{value}</p>
      <p className="mt-1 text-xs text-[#91a4c0]">{detail}</p>
    </div>
  );
}

function GeneticDashboard() {
  const cards = [
    ['My Genetic Profile', 'A private overview of uploaded variants and inherited health themes.'],
    ['Upload Genetic Report', 'Add a supported PDF or raw genetic data file for educational review.'],
    ['Known Genetic Variants', 'Review documented variants with evidence-aware explanations.'],
    ['Carrier Screening', 'Understand carrier findings and what they may mean for family planning.'],
    ['Inherited Conditions', 'Explore condition-specific inheritance information and limitations.'],
    ['Family Medical History', 'Map health patterns across generations to support clinical conversations.'],
  ];
  return (
    <DashboardShell active="Genetic Health" eyebrow="Genomic intelligence" title="Genetic Health Dashboard" description="Bring genetic reports, known variants, carrier information and family history into one understandable, privacy-conscious view.">
      <div className="mb-6 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="relative overflow-hidden rounded-[26px] bg-[#0b2a5b] p-7 text-white sm:p-9">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b2a5b] via-[#0b2a5b] to-[#174b98]" />
          <div className="relative z-10 max-w-[58%]">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#93c5fd]">Your genetic story</p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.04em]">Complex data, made human.</h2>
            <p className="mt-4 text-sm leading-7 text-white/65">Explore genetic information as educational context—not as a deterministic prediction of your health.</p>
          </div>
          <svg className="absolute -right-4 top-1/2 h-64 w-64 -translate-y-1/2 opacity-55" viewBox="0 0 200 200" fill="none" aria-hidden="true">
            <path d="M55 5c0 62 90 128 90 190M145 5c0 62-90 128-90 190" stroke="#60a5fa" strokeWidth="6" />
            {[25, 50, 75, 100, 125, 150, 175].map((y, i) => <path key={y} d={`M${70 + (i % 2) * 15} ${y}h${60 - (i % 2) * 30}`} stroke="#dbeafe" strokeWidth="3" />)}
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <StatCard title="Reports" value="0" detail="Add your first report" />
          <StatCard title="Variants" value="—" detail="Awaiting data" />
          <StatCard title="Privacy" value="You" detail="Control sharing" />
          <StatCard title="Profile" value="New" detail="Set up history" />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map(([title, description], index) => (
          <button key={title} className="group text-left rounded-2xl border border-[#dfe8f5] bg-white p-6 transition hover:-translate-y-1 hover:border-[#93b7ef] hover:shadow-[0_12px_35px_rgba(37,99,235,0.08)]">
            <span className="grid size-11 place-items-center rounded-xl bg-[#eaf2ff] text-sm font-bold text-[#2563eb]">0{index + 1}</span>
            <h2 className="mt-5 font-bold text-[#153665]">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#7185a6]">{description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-[#2563eb]">Open workspace <Arrow className="size-4 group-hover:translate-x-1" /></span>
          </button>
        ))}
      </div>
    </DashboardShell>
  );
}

function FamilyDashboard() {
  const partner = (name: string, number: number) => (
    <div className="rounded-2xl border border-[#dfe8f5] bg-white p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-full bg-[#eaf2ff] text-sm font-bold text-[#2563eb]">P{number}</span>
          <div><h2 className="font-bold text-[#153665]">{name}</h2><p className="text-xs text-[#7185a6]">Private genetic profile</p></div>
        </div>
        <span className="rounded-full bg-[#f2f6fc] px-3 py-1 text-[10px] font-bold text-[#637897]">Not shared</span>
      </div>
      <div className="mt-5 space-y-3">
        {['Genetic report', 'Carrier screening', 'Family medical history'].map((item) => (
          <button key={item} className="flex w-full items-center justify-between rounded-xl border border-[#dfe8f5] px-4 py-3 text-left text-sm font-semibold text-[#405a7c] hover:bg-[#f8faff]">
            {item}<span className="text-[#2563eb]">Add</span>
          </button>
        ))}
      </div>
      <label className="mt-5 flex items-start gap-3 rounded-xl bg-[#eff6ff] p-3 text-xs leading-5 text-[#315f9d]">
        <input type="checkbox" className="mt-1 accent-[#2563eb]" />
        Voluntarily share selected profile information for this joint assessment.
      </label>
    </div>
  );
  const summary = encodeURIComponent('SenseCure family assessment summary\n\nThis educational summary contains no compatibility score or deterministic prediction. Consult a genetic counsellor for personalized guidance.');
  return (
    <DashboardShell active="Couple & Family" eyebrow="Consent-led family insights" title="Couple & Family Dashboard" description="A shared educational space for two consenting partners. Each person controls their profile and chooses what to share.">
      <section className="relative mb-5 overflow-hidden rounded-[26px] border border-[#dfe8f5] bg-gradient-to-r from-white to-[#eaf2ff]">
        <div className="flex flex-col justify-center p-7 sm:p-9 lg:pr-64">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">Shared with consent</p>
          <h2 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-[#0b2a5b]">Understand inherited health, together.</h2>
          <p className="mt-3 text-sm leading-7 text-[#637897]">
            Combine only the information both partners choose to share, explore inheritance concepts, and prepare thoughtful questions for a genetic counsellor.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['Private profiles', 'Voluntary sharing', 'No compatibility scores'].map((item) => (
              <span key={item} className="rounded-full bg-[#eaf2ff] px-3 py-1.5 text-[10px] font-bold text-[#2563eb]">{item}</span>
            ))}
          </div>
        </div>
        <div className="absolute -right-8 top-1/2 hidden -translate-y-1/2 items-center lg:flex">
          <span className="grid size-28 place-items-center rounded-full border-8 border-white bg-[#bfdbfe] text-2xl font-bold text-[#1d4ed8] shadow-xl">P1</span>
          <span className="-ml-5 grid size-28 place-items-center rounded-full border-8 border-white bg-[#93c5fd] text-2xl font-bold text-[#0b2a5b] shadow-xl">P2</span>
        </div>
      </section>
      <div className="grid gap-5 xl:grid-cols-2">{partner('Partner 1', 1)}{partner('Partner 2', 2)}</div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <section className="rounded-2xl border border-[#dfe8f5] bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">Inheritance calculator</p>
          <h2 className="mt-2 text-xl font-bold text-[#153665]">Punnett square</h2>
          <p className="mt-2 text-sm leading-6 text-[#7185a6]">Explore theoretical genotype probabilities for a selected single-gene example.</p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center text-sm font-bold">
            {['', 'A', 'a', 'A', 'AA', 'Aa', 'a', 'Aa', 'aa'].map((value, index) => (
              <div key={index} className={`grid aspect-square place-items-center rounded-xl ${index === 0 ? '' : index < 3 || index % 3 === 0 ? 'bg-[#dbeafe] text-[#1d4ed8]' : 'bg-[#f2f6fc] text-[#405a7c]'}`}>{value}</div>
            ))}
          </div>
        </section>
        <section className="rounded-2xl border border-[#dfe8f5] bg-white p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">Theoretical example</p>
          <h2 className="mt-2 text-xl font-bold text-[#153665]">Offspring genotype probabilities</h2>
          <div className="mt-6 space-y-5">
            {[['AA', '25%', 25], ['Aa', '50%', 50], ['aa', '25%', 25]].map(([name, value, width]) => (
              <div key={name}>
                <div className="mb-2 flex justify-between text-sm font-semibold text-[#405a7c]"><span>{name}</span><span>{value}</span></div>
                <div className="h-2 rounded-full bg-[#eaf2ff]"><div className="h-full rounded-full bg-[#3b82f6]" style={{ width: `${width}%` }} /></div>
              </div>
            ))}
          </div>
          <p className="mt-6 rounded-xl bg-[#eff6ff] p-4 text-xs leading-6 text-[#315f9d]">Probabilities are theoretical and do not predict a future child’s health. Real inheritance can involve many genes, environment, and uncertainty.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`data:text/plain;charset=utf-8,${summary}`} download="sensecure-family-summary.txt" className="rounded-full bg-[#2563eb] px-5 py-2.5 text-xs font-bold text-white">Download summary</a>
            <button className="rounded-full border border-[#bfd0e9] px-5 py-2.5 text-xs font-bold text-[#264b7d]">Genetic counselling info</button>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function ImagingDashboard() {
  const [mode, setMode] = useState('MRI');
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'done'>('idle');
  useEffect(() => {
    if (!file || !file.type.startsWith('image/')) { setPreview(''); return; }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const analyze = () => {
    setStatus('analyzing');
    window.setTimeout(() => setStatus('done'), 1400);
  };
  return (
    <DashboardShell active="Medical Imaging" eyebrow="AI-assisted visual review" title="Medical Imaging Dashboard" description="Upload a supported image for a conceptual AI analysis workflow with validation, progress, results and clear confidence limitations.">
      <div className="mb-5 flex flex-wrap gap-2">
        {['MRI', 'X-ray', 'Skin image'].map((item) => <button key={item} onClick={() => setMode(item)} className={`rounded-full px-5 py-2.5 text-sm font-bold ${mode === item ? 'bg-[#2563eb] text-white' : 'border border-[#d5e0f0] bg-white text-[#637897]'}`}>{item}</button>)}
      </div>
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-2xl border border-[#dfe8f5] bg-white p-6">
          <label className="grid min-h-[300px] cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-[#b9cce8] bg-[#f8faff] p-8 text-center transition hover:border-[#60a5fa] hover:bg-[#f2f7ff]">
            <input type="file" accept="image/*,.dcm" className="sr-only" onChange={(event) => { setFile(event.target.files?.[0] ?? null); setStatus('idle'); }} />
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#eaf2ff] text-[#2563eb]"><Icon><path d="M12 16V4M7 9l5-5 5 5M5 14v5h14v-5" /></Icon></span>
              <h2 className="mt-5 font-bold text-[#153665]">Drop your {mode} here</h2>
              <p className="mt-2 text-sm text-[#7185a6]">or click to browse your device</p>
              <span className="mt-5 inline-flex rounded-full bg-[#2563eb] px-5 py-2.5 text-xs font-bold text-white shadow-sm">
                Choose scan or X-ray
              </span>
              <p className="mt-4 text-xs text-[#91a4c0]">JPG, PNG or DICOM • Maximum 20 MB</p>
            </div>
          </label>
          {file && <div className="mt-4 flex items-center justify-between rounded-xl bg-[#eff6ff] p-4 text-sm"><span className="truncate font-semibold text-[#264b7d]">{file.name}</span><span className="ml-3 text-xs font-bold text-[#2563eb]">Validated</span></div>}
          <button disabled={!file || status === 'analyzing'} onClick={analyze} className="mt-5 w-full rounded-full bg-[#2563eb] py-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{status === 'analyzing' ? 'Analyzing image…' : 'Analyze image'}</button>
        </section>
        <section className="min-h-[480px] rounded-2xl border border-[#dfe8f5] bg-[#0b2a5b] p-6 text-white">
          <div className="flex items-center justify-between"><h2 className="font-bold">Image preview</h2><span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold">{mode}</span></div>
          <div className="mt-5 grid h-64 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-black/20">
            {preview ? <img src={preview} alt="Uploaded medical preview" className="h-full w-full object-contain" /> : <div className="text-center text-white/45"><Icon className="mx-auto size-10"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="m6 17 5-5 3 3 2-2 2 2" /></Icon><p className="mt-3 text-sm">Preview appears here</p></div>}
          </div>
          {status === 'analyzing' && <div className="mt-5"><div className="mb-2 flex justify-between text-xs text-white/65"><span>Analysis in progress</span><span>Processing</span></div><div className="h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full w-2/3 animate-pulse rounded-full bg-[#60a5fa]" /></div></div>}
          {status === 'done' && <div className="mt-5 rounded-2xl bg-white/10 p-5"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#93c5fd]">Classification result</p><p className="mt-2 text-xl font-bold">No definitive classification</p><p className="mt-2 text-xs leading-5 text-white/60">Confidence is insufficient for a reliable interpretation. Image quality, acquisition settings and model coverage can affect results. A radiologist or dermatologist must review medical images.</p></div>}
        </section>
      </div>
    </DashboardShell>
  );
}

function ReportsDashboard() {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'extracting' | 'done'>('idle');
  const reportTypes = ['CBC', 'Lipid profile', 'Thyroid function', 'Liver function', 'Kidney function', 'HbA1c', 'Vitamin & iron'];
  const analyzeReport = () => {
    setStatus('extracting');
    window.setTimeout(() => setStatus('done'), 1400);
  };
  return (
    <DashboardShell active="Report Analyzer" eyebrow="Document intelligence" title="Medical Report Analyzer" description="Upload a PDF or image, review conceptual OCR extraction, verify values and receive plain-language educational explanations.">
      <div className="mb-5 flex flex-wrap gap-2">{reportTypes.map((type) => <span key={type} className="rounded-full border border-[#d5e0f0] bg-white px-4 py-2 text-xs font-semibold text-[#637897]">{type}</span>)}</div>
      <div className="grid gap-5 xl:grid-cols-[0.7fr_1.3fr]">
        <section className="rounded-2xl border border-[#dfe8f5] bg-white p-6">
          <label className="grid min-h-64 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-[#b9cce8] bg-[#f8faff] p-6 text-center hover:border-[#60a5fa]">
            <input type="file" accept="application/pdf,image/*" className="sr-only" onChange={(event) => { setFile(event.target.files?.[0] ?? null); setStatus('idle'); }} />
            <div>
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#eaf2ff] text-[#2563eb]"><Icon><path d="M7 3h7l4 4v14H7zM14 3v5h4" /></Icon></span>
              <h2 className="mt-4 font-bold text-[#153665]">Upload lab report</h2>
              <p className="mt-2 text-sm text-[#7185a6]">Choose an image from your gallery or add a PDF</p>
              <span className="mt-5 inline-flex rounded-full bg-[#2563eb] px-5 py-2.5 text-xs font-bold text-white shadow-sm">Choose report image</span>
              <p className="mt-3 text-xs text-[#91a4c0]">PDF, JPG or PNG</p>
            </div>
          </label>
          {file && <div className="mt-4 rounded-xl bg-[#eff6ff] p-4"><p className="truncate text-sm font-bold text-[#264b7d]">{file.name}</p><p className="mt-1 text-xs text-[#3b82f6]">Ready for OCR extraction preview</p></div>}
          <button
            disabled={!file || status === 'extracting'}
            onClick={analyzeReport}
            className="mt-4 w-full rounded-full bg-[#2563eb] py-3.5 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            {status === 'extracting' ? 'Analyzing report…' : 'Analyze report'}
          </button>
          <div className="mt-5 rounded-xl border border-[#dfe8f5] p-4"><p className="text-xs font-bold text-[#264b7d]">Extraction workflow</p>{['Upload document', 'Review OCR values', 'Verify parameters', 'Read explanations'].map((step, i) => <div key={step} className="mt-3 flex items-center gap-3 text-xs text-[#7185a6]"><span className="grid size-6 place-items-center rounded-full bg-[#eaf2ff] font-bold text-[#2563eb]">{i + 1}</span>{step}</div>)}</div>
        </section>
        <section className="overflow-hidden rounded-2xl border border-[#dfe8f5] bg-white">
          <div className="border-b border-[#dfe8f5] p-6"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">OCR extraction preview</p><h2 className="mt-2 text-xl font-bold text-[#153665]">Extracted parameters</h2><p className="mt-1 text-xs text-[#7185a6]">Verify each value against the original report before continuing.</p></div>
          {status === 'idle' && (
            <div className="grid min-h-[390px] place-items-center p-8 text-center">
              <div>
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-[#f2f6fc] text-[#91a4c0]"><Icon><path d="M7 3h7l4 4v14H7zM10 13h5M10 17h5" /></Icon></span>
                <p className="mt-4 font-bold text-[#405a7c]">Your extracted values will appear here</p>
                <p className="mt-2 text-sm text-[#91a4c0]">Choose a report image and select Analyze report.</p>
              </div>
            </div>
          )}
          {status === 'extracting' && (
            <div className="grid min-h-[390px] place-items-center p-8 text-center">
              <div>
                <span className="mx-auto block size-12 animate-spin rounded-full border-4 border-[#dbeafe] border-t-[#2563eb]" />
                <p className="mt-5 font-bold text-[#264b7d]">Reading your report</p>
                <p className="mt-2 text-sm text-[#7185a6]">Extracting text and identifying laboratory parameters…</p>
              </div>
            </div>
          )}
          {status === 'done' && (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] text-left text-sm">
                  <thead className="bg-[#f2f6fc] text-xs text-[#637897]"><tr><th className="p-4">Parameter</th><th className="p-4">Extracted value</th><th className="p-4">Reference range</th><th className="p-4">Verify</th></tr></thead>
                  <tbody className="divide-y divide-[#e1e9f5]">
                    {[['Hemoglobin', '13.4 g/dL', '12.0–15.5'], ['WBC', '7.2 ×10⁹/L', '4.5–11.0'], ['Platelets', '245 ×10⁹/L', '150–450'], ['MCV', '88 fL', '80–100']].map((row) => <tr key={row[0]}><td className="p-4 font-semibold text-[#264b7d]">{row[0]}</td><td className="p-4"><input defaultValue={row[1]} className="rounded-lg bg-[#f2f6fc] px-3 py-2 outline-none focus:ring-2 focus:ring-[#93c5fd]" /></td><td className="p-4 text-[#7185a6]">{row[2]}</td><td className="p-4"><input type="checkbox" className="size-4 accent-[#2563eb]" aria-label={`Verify ${row[0]}`} /></td></tr>)}
                  </tbody>
                </table>
              </div>
              <div className="m-5 rounded-xl bg-[#eff6ff] p-4 text-xs leading-6 text-[#315f9d]"><strong>Educational explanation:</strong> Hemoglobin carries oxygen through the body. Reference ranges vary by laboratory, age, sex, pregnancy status and clinical context.</div>
            </>
          )}
        </section>
      </div>
    </DashboardShell>
  );
}

function AssistantDashboard() {
  const [messages, setMessages] = useState([{ role: 'assistant', text: 'Hello, I’m the SenseCure health assistant. I can explain assessments and reports in plain language. What would you like to understand?' }]);
  const [input, setInput] = useState('');
  const send = (text = input) => {
    if (!text.trim()) return;
    setMessages((current) => [...current, { role: 'user', text }, { role: 'assistant', text: 'I can help explain that in general terms. For advice specific to your symptoms, diagnosis or treatment, please speak with a qualified healthcare professional.' }]);
    setInput('');
  };
  return (
    <DashboardShell active="AI Assistant" eyebrow="Educational health guidance" title="AI Health Assistant" description="Ask questions, unpack report terminology and understand assessment results with clear medical safety boundaries.">
      <div className="grid overflow-hidden rounded-[26px] border border-[#dfe8f5] bg-white lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-[#dfe8f5] bg-[#f8faff] p-5 lg:border-b-0 lg:border-r">
          <button className="w-full rounded-full bg-[#2563eb] py-3 text-sm font-bold text-white">+ New conversation</button>
          <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.16em] text-[#91a4c0]">Message history</p>
          {['Understanding my CBC', 'Heart assessment results', 'What does HbA1c mean?'].map((item, index) => <button key={item} className={`mt-2 w-full rounded-xl p-3 text-left text-xs font-semibold ${index === 0 ? 'bg-white text-[#2563eb] shadow-sm' : 'text-[#637897] hover:bg-white'}`}>{item}</button>)}
        </aside>
        <section className="flex min-h-[620px] flex-col">
          <div className="border-b border-[#dfe8f5] bg-[#eff6ff] px-5 py-3 text-center text-xs leading-5 text-[#315f9d]">SenseCure does not diagnose or provide emergency advice. If symptoms are severe or urgent, contact local emergency services.</div>
          <div className="flex-1 space-y-4 overflow-auto p-5 sm:p-7">
            {messages.map((message, index) => <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'rounded-br-md bg-[#2563eb] text-white' : 'rounded-bl-md bg-[#f2f6fc] text-[#405a7c]'}`}>{message.text}</div></div>)}
          </div>
          <div className="border-t border-[#dfe8f5] p-5">
            <div className="mb-3 flex flex-wrap gap-2">{['Explain my report', 'Explain an assessment', 'What questions should I ask my doctor?'].map((question) => <button key={question} onClick={() => send(question)} className="rounded-full border border-[#d5e0f0] px-3 py-2 text-[11px] font-semibold text-[#637897] hover:border-[#93b7ef]">{question}</button>)}</div>
            <form onSubmit={(event) => { event.preventDefault(); send(); }} className="flex gap-3"><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask a health question…" className="h-12 flex-1 rounded-full bg-[#f2f6fc] px-5 text-sm outline-none focus:ring-4 focus:ring-[#dbeafe]" /><button className="grid size-12 place-items-center rounded-full bg-[#2563eb] text-white"><Arrow className="size-5" /></button></form>
          </div>
        </section>
      </div>
    </DashboardShell>
  );
}

function HistoryDashboard() {
  return (
    <DashboardShell active="Health History" eyebrow="Your private timeline" title="Health History" description="Review previous assessments, uploaded reports and measurement trends, with controls for exporting or removing your data.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><StatCard title="Assessments" value="12" detail="3 in the last 30 days" /><StatCard title="Reports" value="6" detail="2 awaiting verification" /><StatCard title="Measurements" value="48" detail="Across 5 health metrics" /><StatCard title="Last updated" value="Today" detail="Private to your account" /></div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
        <section className="rounded-2xl border border-[#dfe8f5] bg-white p-6">
          <div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">Measurement history</p><h2 className="mt-2 text-xl font-bold text-[#153665]">Health trends</h2></div><select className="rounded-lg bg-[#f2f6fc] px-3 py-2 text-xs font-semibold text-[#637897]"><option>Blood pressure</option><option>Blood glucose</option><option>Weight</option></select></div>
          <div className="mt-7 flex h-48 items-end gap-3 border-b border-l border-[#dfe8f5] px-4">{[42, 55, 48, 65, 62, 72, 58, 78, 68, 74, 82, 76].map((height, index) => <div key={index} className="flex-1 rounded-t-md bg-gradient-to-t from-[#2563eb] to-[#93c5fd]" style={{ height: `${height}%` }} />)}</div>
          <div className="mt-3 flex justify-between text-[10px] text-[#91a4c0]"><span>Jan</span><span>Mar</span><span>May</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
        </section>
        <section className="rounded-2xl border border-[#dfe8f5] bg-white p-6"><p className="text-xs font-bold uppercase tracking-[0.14em] text-[#3b82f6]">Recent activity</p><div className="mt-4 space-y-4">{[['Heart Disease Assessment', 'Assessment', 'Today'], ['Complete Blood Count', 'Medical report', 'Mar 12'], ['Blood pressure entry', 'Measurement', 'Mar 10'], ['Vitamin D Report', 'Medical report', 'Mar 02']].map(([title, type, date]) => <div key={title} className="flex items-center gap-3 border-b border-[#e1e9f5] pb-4 last:border-0"><span className="grid size-9 place-items-center rounded-xl bg-[#eaf2ff] text-[#2563eb]"><Check className="size-4" /></span><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-[#264b7d]">{title}</p><p className="text-xs text-[#91a4c0]">{type}</p></div><span className="text-[10px] font-semibold text-[#7185a6]">{date}</span></div>)}</div></section>
      </div>
      <section className="mt-5 rounded-2xl border border-[#dfe8f5] bg-white p-6"><div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div><h2 className="font-bold text-[#153665]">Data privacy controls</h2><p className="mt-1 text-sm text-[#7185a6]">Download a summary, manage report access or remove health history.</p></div><div className="flex flex-wrap gap-3"><button className="rounded-full bg-[#2563eb] px-5 py-2.5 text-xs font-bold text-white">Download summary</button><button className="rounded-full border border-[#bfd0e9] px-5 py-2.5 text-xs font-bold text-[#264b7d]">Manage privacy</button><button className="rounded-full border border-[#fecaca] px-5 py-2.5 text-xs font-bold text-[#b91c1c]">Delete data</button></div></div></section>
    </DashboardShell>
  );
}

export function DashboardRouter({ hash }: { hash: string }) {
  const [section, detail] = hash.replace(/^#/, '').split('/');
  if (section === 'assessment') return <AssessmentPage slug={detail ?? 'health-assessment'} />;
  if (section !== 'dashboard') return null;
  switch (detail) {
    case 'health': return <HealthNavigation />;
    case 'genetic': return <GeneticDashboard />;
    case 'family': return <FamilyDashboard />;
    case 'imaging': return <ImagingDashboard />;
    case 'reports': return <ReportsDashboard />;
    case 'assistant': return <AssistantDashboard />;
    case 'history': return <HistoryDashboard />;
    case 'disease':
    default: return <DiseaseDashboard />;
  }
}

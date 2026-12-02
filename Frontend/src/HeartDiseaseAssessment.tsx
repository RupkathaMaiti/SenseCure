import { useState } from 'react';
import type { FormEvent, ReactNode, SVGProps } from 'react';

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

type Field =
  | { key: string; label: string; type: 'number'; defaultValue: string; min: number; max: number; step?: number; hint: string }
  | { key: string; label: string; type: 'select'; defaultValue: string; options: { value: string; label: string }[]; hint: string };

const heartFields: Field[] = [
  { key: 'age', label: 'Age (years)', type: 'number', defaultValue: '52', min: 18, max: 100, hint: 'Your current age' },
  {
    key: 'sex', label: 'Biological Sex', type: 'select', defaultValue: '1',
    options: [{ value: '1', label: 'Male' }, { value: '0', label: 'Female' }],
    hint: 'Biological sex at birth',
  },
  {
    key: 'cp', label: 'Chest Pain Type', type: 'select', defaultValue: '0',
    options: [
      { value: '0', label: '0 — Typical angina' },
      { value: '1', label: '1 — Atypical angina' },
      { value: '2', label: '2 — Non-anginal pain' },
      { value: '3', label: '3 — Asymptomatic' },
    ],
    hint: 'Type of chest pain experienced',
  },
  { key: 'trestbps', label: 'Resting Blood Pressure (mm Hg)', type: 'number', defaultValue: '125', min: 70, max: 250, hint: 'Measured at rest' },
  { key: 'chol', label: 'Serum Cholesterol (mg/dl)', type: 'number', defaultValue: '212', min: 80, max: 600, hint: 'Total cholesterol level' },
  {
    key: 'fbs', label: 'Fasting Blood Sugar > 120 mg/dl', type: 'select', defaultValue: '0',
    options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }],
    hint: 'Is fasting blood sugar above 120 mg/dl?',
  },
  {
    key: 'restecg', label: 'Resting ECG Results', type: 'select', defaultValue: '1',
    options: [
      { value: '0', label: '0 — Normal' },
      { value: '1', label: '1 — ST-T wave abnormality' },
      { value: '2', label: '2 — Left ventricular hypertrophy' },
    ],
    hint: 'Resting electrocardiographic results',
  },
  { key: 'thalach', label: 'Maximum Heart Rate Achieved', type: 'number', defaultValue: '168', min: 50, max: 250, hint: 'Peak heart rate during exercise' },
  {
    key: 'exang', label: 'Exercise Induced Angina', type: 'select', defaultValue: '0',
    options: [{ value: '0', label: 'No' }, { value: '1', label: 'Yes' }],
    hint: 'Chest pain triggered by exercise?',
  },
  { key: 'oldpeak', label: 'ST Depression (Oldpeak)', type: 'number', defaultValue: '1.0', min: 0, max: 10, step: 0.1, hint: 'ST depression induced by exercise vs rest' },
  {
    key: 'slope', label: 'Slope of Peak Exercise ST Segment', type: 'select', defaultValue: '2',
    options: [
      { value: '0', label: '0 — Downsloping' },
      { value: '1', label: '1 — Flat' },
      { value: '2', label: '2 — Upsloping' },
    ],
    hint: 'Shape of the ST segment during peak exercise',
  },
  { key: 'ca', label: 'Number of Major Vessels (0–4)', type: 'number', defaultValue: '0', min: 0, max: 4, hint: 'Coloured by fluoroscopy' },
  {
    key: 'thal', label: 'Thalassemia', type: 'select', defaultValue: '2',
    options: [
      { value: '0', label: '0 — Normal' },
      { value: '1', label: '1 — Fixed defect' },
      { value: '2', label: '2 — Reversible defect' },
      { value: '3', label: '3 — Unknown' },
    ],
    hint: 'Thalassemia blood disorder status',
  },
];

type Result = {
  prediction: number;
  probability: number;
  risk_level: string;
  message: string;
};

export function HeartDiseaseAssessment() {
  const [values, setValues] = useState<Record<string, string>>(
    () => Object.fromEntries(heartFields.map((f) => [f.key, f.defaultValue]))
  );
  const [state, setState] = useState<'form' | 'loading' | 'result' | 'error'>('form');
  const [result, setResult] = useState<Result | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (key: string, value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('loading');
    setErrorMsg('');
    try {
      const payload = Object.fromEntries(
        Object.entries(values).map(([k, v]) => [k, parseFloat(v)])
      );
      const res = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail ?? 'Prediction failed');
      }
      const data: Result = await res.json();
      setResult(data);
      setState('result');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Could not reach the prediction server. Make sure the backend is running on port 8000.');
      setState('error');
    }
  };

  const riskColor = {
    Low: { bg: 'bg-[#dcfce7]', text: 'text-[#166534]', border: 'border-[#86efac]', badge: 'bg-[#16a34a]' },
    Moderate: { bg: 'bg-[#fef9c3]', text: 'text-[#854d0e]', border: 'border-[#fde047]', badge: 'bg-[#ca8a04]' },
    High: { bg: 'bg-[#fee2e2]', text: 'text-[#991b1b]', border: 'border-[#fca5a5]', badge: 'bg-[#dc2626]' },
  }[result?.risk_level ?? 'Low'] ?? { bg: 'bg-[#eff6ff]', text: 'text-[#1e40af]', border: 'border-[#bfdbfe]', badge: 'bg-[#2563eb]' };

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-xs font-semibold text-[#7185a6]">
        <a href="#dashboard/disease" className="hover:text-[#2563eb]">Disease dashboard</a>
        <span>/</span>
        <span className="text-[#2563eb]">Heart Disease</span>
      </div>

      {(state === 'form' || state === 'error') && (
        <form onSubmit={handleSubmit} className="rounded-[26px] border border-[#dfe8f5] bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.06)] sm:p-9">
          <div className="mb-8 flex items-start gap-4 border-b border-[#e1e9f5] pb-7">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#eaf2ff] text-[#2563eb]">
              <Icon><path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.25A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" /><path d="M8.5 13h2l1.25-2.5 1.5 5 1.25-2.5h1" /></Icon>
            </span>
            <div>
              <h2 className="text-xl font-bold text-[#153665]">Heart Disease Risk Parameters</h2>
              <p className="mt-1 text-sm leading-6 text-[#7185a6]">Enter your clinical measurements below. Use recent lab results where possible.</p>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {heartFields.map((field) => (
              <label key={field.key} className="block">
                <span className="mb-1.5 block text-sm font-semibold text-[#264b7d]">{field.label}</span>
                <span className="mb-2 block text-[11px] text-[#91a4c0]">{field.hint}</span>
                {field.type === 'select' ? (
                  <select
                    value={values[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="h-12 w-full appearance-none rounded-xl border border-[#dfe8f5] bg-[#f2f6fc] px-4 text-sm font-semibold text-[#173968] outline-none transition focus:border-[#60a5fa] focus:bg-white focus:ring-4 focus:ring-[#dbeafe]"
                  >
                    {field.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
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
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    className="h-12 w-full rounded-xl border border-[#dfe8f5] bg-[#f2f6fc] px-4 text-sm font-semibold text-[#173968] outline-none transition focus:border-[#60a5fa] focus:bg-white focus:ring-4 focus:ring-[#dbeafe]"
                  />
                )}
              </label>
            ))}
          </div>

          {state === 'error' && (
            <div className="mt-6 rounded-2xl border border-[#fca5a5] bg-[#fee2e2] p-4 text-sm text-[#991b1b]">
              <strong>Error:</strong> {errorMsg}
            </div>
          )}

          <div className="mt-9 flex flex-col gap-5 border-t border-[#e1e9f5] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-xs leading-5 text-[#7185a6]">
              This tool provides an educational estimate only and does not replace evaluation or advice from a qualified healthcare professional.
            </p>
            <button
              type="submit"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2563eb] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(37,99,235,0.22)] transition hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
            >
              Predict Risk <Arrow className="size-4" />
            </button>
          </div>
        </form>
      )}

      {state === 'loading' && (
        <div className="grid min-h-[420px] place-items-center rounded-[26px] border border-[#dfe8f5] bg-white p-8 text-center">
          <div>
            <span className="mx-auto block size-14 animate-spin rounded-full border-4 border-[#dbeafe] border-t-[#2563eb]" />
            <h2 className="mt-6 text-xl font-bold text-[#153665]">Analysing your health parameters</h2>
            <p className="mt-2 text-sm text-[#7185a6]">Running the prediction model…</p>
          </div>
        </div>
      )}

      {state === 'result' && result && (
        <div className="rounded-[26px] border border-[#dfe8f5] bg-white p-6 shadow-[0_18px_50px_rgba(37,99,235,0.06)] sm:p-9">
          <div className={`mb-8 flex flex-col gap-6 rounded-2xl border p-6 sm:flex-row sm:items-center sm:justify-between ${riskColor.bg} ${riskColor.border}`}>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">ML Prediction Result</p>
              <h2 className={`mt-2 text-2xl font-bold ${riskColor.text}`}>{result.risk_level} Risk Detected</h2>
              <p className={`mt-2 max-w-2xl text-sm leading-6 ${riskColor.text} opacity-80`}>{result.message}</p>
            </div>
            <div className="relative grid size-32 shrink-0 place-items-center rounded-full bg-white shadow-sm">
              <div className={`grid size-24 place-items-center rounded-full ${riskColor.badge} text-center`}>
                <div>
                  <span className="block text-2xl font-bold text-white">{result.probability}%</span>
                  <span className="block text-[10px] font-semibold text-white/80">probability</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {[
              ['Risk Level', result.risk_level, 'Based on ML model output'],
              ['Disease Probability', `${result.probability}%`, 'Likelihood of heart disease'],
              ['Model Prediction', result.prediction === 1 ? 'Disease Likely' : 'Disease Unlikely', 'Binary classification result'],
            ].map(([label, value, detail]) => (
              <div key={label} className="rounded-2xl border border-[#dfe8f5] bg-[#f8faff] p-5">
                <p className="text-xs font-semibold text-[#7185a6]">{label}</p>
                <p className="mt-2 text-xl font-bold text-[#153665]">{value}</p>
                <p className="mt-1 text-xs leading-5 text-[#7185a6]">{detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
            <h3 className="font-bold text-[#1e40af]">Medical disclaimer</h3>
            <p className="mt-2 text-sm leading-6 text-[#315f9d]">
              This result is generated by a machine learning model trained on clinical data and is for educational purposes only. It is not a medical diagnosis. Do not delay seeking care or change any treatment based on this result. Consult a qualified healthcare professional for personalised advice.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => { setState('form'); setResult(null); }}
              className="rounded-full border border-[#bfd0e9] px-6 py-3 text-sm font-bold text-[#264b7d] hover:bg-[#f2f7ff]"
            >
              Try different values
            </button>
            <a href="#dashboard/disease" className="rounded-full bg-[#2563eb] px-6 py-3 text-sm font-bold text-white hover:bg-[#1d4ed8]">
              Explore more assessments
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

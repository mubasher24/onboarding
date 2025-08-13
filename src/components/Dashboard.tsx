import { useEffect, useMemo, useState, useCallback } from 'react'
import { Steps } from 'intro.js-react'

// Simulated branding colors; adjust to match your brand
const BRAND_PRIMARY = '#6C5CE7'
const BRAND_ACCENT = '#00D4FF'
const BRAND_BG = '#0F1020'

const TOUR_COMPLETED_KEY = 'dashboardTourCompleted'
const ONBOARDING_COMPLETED_KEY = 'onboardingCompleted'

function useDashboardTour() {
  const [enabled, setEnabled] = useState(false)
  const [initialStep, setInitialStep] = useState(0)

  const steps = useMemo(
    () => [
      {
        element: '.feature-resume-manager',
        intro:
          'Start here: Build your Resume Profile. This is required before using Auto Apply.',
        title: 'Resume Manager',
        position: 'bottom',
      },
      {
        element: '.feature-auto-apply',
        intro:
          'Set your job search preferences and enable automated submissions to matching roles.',
        title: 'Auto Apply',
        position: 'bottom',
      },
      {
        element: '.feature-tailored-apply',
        intro:
          'Paste up to 100 job descriptions. We customize your resume for each role to maximize visibility.',
        title: 'Tailored Apply',
        position: 'bottom',
      },
      {
        element: '.feature-resume-builder',
        intro:
          'Create professional, ATS-friendly resumes using modern templates and sections.',
        title: 'Resume Builder',
        position: 'bottom',
      },
      {
        element: '.feature-cover-letter',
        intro:
          'Generate tailored cover letters that align with your resume and target job.',
        title: 'Cover Letters',
        position: 'bottom',
      },
      {
        element: '.feature-resume-score',
        intro:
          'Run checks for ATS compatibility, keywords, and formatting. Improve your score to stand out.',
        title: 'Resume Score',
        position: 'bottom',
      },
      {
        element: '.feature-analytics',
        intro:
          'Track applications, response rates, interviews, and outcomes across platforms.',
        title: 'Analytics',
        position: 'bottom',
      },
      {
        element: '.feature-settings',
        intro:
          'Manage notifications, preferences, integrations, and security settings.',
        title: 'Settings',
        position: 'bottom',
      },
      {
        element: '.feature-billing',
        intro:
          'Manage your plan, payment methods, invoices, and usage. Upgrade anytime.',
        title: 'Billing',
        position: 'bottom',
      },
    ],
    [],
  )

  useEffect(() => {
    const onboardingCompleted = localStorage.getItem(ONBOARDING_COMPLETED_KEY)
    if (!onboardingCompleted) {
      // Demo assumption: onboarding just completed before landing on dashboard
      localStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true')
    }

    const tourCompleted = localStorage.getItem(TOUR_COMPLETED_KEY) === 'true'
    if (!tourCompleted && (onboardingCompleted === 'true' || !onboardingCompleted)) {
      setEnabled(true)
      setInitialStep(0)
    }
  }, [])

  const markCompleted = useCallback(() => {
    localStorage.setItem(TOUR_COMPLETED_KEY, 'true')
  }, [])

  const replay = useCallback(() => {
    localStorage.removeItem(TOUR_COMPLETED_KEY)
    setInitialStep(0)
    setEnabled(true)
  }, [])

  return { enabled, setEnabled, initialStep, steps, markCompleted, replay }
}

export default function Dashboard() {
  const { enabled, setEnabled, initialStep, steps, markCompleted, replay } = useDashboardTour()

  return (
    <div className="dashboard-root">
      <header className="dashboard-header">
        <div className="brand">
          <div className="brand-mark" />
          <span className="brand-name">Vordx Careers</span>
        </div>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => replay()} aria-label="Replay tour">
            Help / Replay Tour
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="hero">
          <div className="hero-content">
            <h1>Welcome to your dashboard</h1>
            <p>Build your profile, automate applications, and track results — end to end.</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => replay()}>Start Tour</button>
              <button className="btn-ghost" onClick={() => alert('Onboarding already complete for demo.')}>Onboarding Complete</button>
            </div>
          </div>
        </section>

        <section className="features-grid">
          <article className="feature-card feature-resume-manager">
            <h3>Resume Manager</h3>
            <p>Create and manage your profile. Required for Auto Apply.</p>
            <button className="btn-primary">Create Profile</button>
          </article>

          <article className="feature-card feature-auto-apply">
            <h3>Auto Apply</h3>
            <p>Set preferences and auto-apply to matching roles.</p>
            <button className="btn-primary">Configure</button>
          </article>

          <article className="feature-card feature-tailored-apply">
            <h3>Tailored Apply</h3>
            <p>Customize resumes to 100 job descriptions for maximum visibility.</p>
            <button className="btn-primary">Start Tailoring</button>
          </article>

          <article className="feature-card feature-resume-builder">
            <h3>Resume Builder</h3>
            <p>Create professional, ATS-friendly resumes with modern templates.</p>
            <button className="btn-primary">Open Builder</button>
          </article>

          <article className="feature-card feature-cover-letter">
            <h3>Cover Letters</h3>
            <p>Generate tailored cover letters aligned to each role.</p>
            <button className="btn-primary">Generate</button>
          </article>

          <article className="feature-card feature-resume-score">
            <h3>Resume Score</h3>
            <p>Check ATS compatibility, keywords, and formatting.</p>
            <button className="btn-primary">Run Check</button>
          </article>

          <article className="feature-card feature-analytics">
            <h3>Analytics</h3>
            <p>Track applied jobs, response rates, and interviews.</p>
            <button className="btn-primary">View Analytics</button>
          </article>

          <article className="feature-card feature-settings">
            <h3>Settings</h3>
            <p>Manage notifications, integrations, and preferences.</p>
            <button className="btn-primary">Open Settings</button>
          </article>

          <article className="feature-card feature-billing">
            <h3>Billing</h3>
            <p>Manage plan, payment methods, and invoices.</p>
            <button className="btn-primary">Manage Billing</button>
          </article>
        </section>
      </main>

      <Steps
        enabled={enabled}
        steps={steps as any}
        initialStep={initialStep}
        onExit={() => {
          setEnabled(false)
          markCompleted()
        }}
        onComplete={() => {
          setEnabled(false)
          markCompleted()
        }}
        options={{
          nextLabel: 'Next',
          prevLabel: 'Back',
          doneLabel: 'Finish',
          showProgress: true,
          showBullets: false,
          exitOnOverlayClick: false,
          disableInteraction: false,
          tooltipClass: 'introjs-vordx',
          highlightClass: 'introjs-vordx-highlight',
        }}
      />

      <style>{`
        :root {
          --brand-primary: ${BRAND_PRIMARY};
          --brand-accent: ${BRAND_ACCENT};
          --brand-bg: ${BRAND_BG};
          --surface-1: #15162a;
          --surface-2: #1d2040;
          --text: #e7e9ef;
          --muted: #a4a9c0;
          --ring: ${BRAND_ACCENT};
        }
        .dashboard-root {
          min-height: 100vh;
          background: linear-gradient(180deg, var(--brand-bg), #0b0c1a);
          color: var(--text);
        }
        .dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 20px;
          position: sticky;
          top: 0;
          background: rgba(15,16,32,0.7);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          z-index: 10;
        }
        .brand { display: flex; align-items: center; gap: 10px; }
        .brand-mark { width: 16px; height: 16px; border-radius: 4px; background: linear-gradient(135deg, var(--brand-primary), var(--brand-accent)); box-shadow: 0 0 12px rgba(0,212,255,0.5); }
        .brand-name { font-weight: 700; letter-spacing: 0.3px; }
        .header-actions { display: flex; gap: 10px; }

        .btn-primary {
          background: linear-gradient(135deg, var(--brand-primary), var(--brand-accent));
          color: #0c0d18;
          border: none;
          padding: 10px 14px;
          border-radius: 10px;
          font-weight: 700;
        }
        .btn-secondary {
          background: transparent;
          color: var(--text);
          border: 1px solid rgba(255,255,255,0.14);
          padding: 8px 12px;
          border-radius: 10px;
        }
        .btn-ghost {
          background: transparent;
          color: var(--muted);
          border: 1px dashed rgba(255,255,255,0.14);
          padding: 8px 12px;
          border-radius: 10px;
        }

        .dashboard-main { padding: 24px 20px 80px; max-width: 1200px; margin: 0 auto; }

        .hero { background: radial-gradient(1200px 300px at 20% 0%, rgba(108,92,231,0.25), transparent), radial-gradient(1000px 300px at 80% 0%, rgba(0,212,255,0.2), transparent); border: 1px solid rgba(255,255,255,0.06); border-radius: 16px; padding: 24px; }
        .hero-content h1 { margin: 0 0 6px; font-size: 28px; }
        .hero-content p { margin: 0 0 14px; color: var(--muted); }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 10px; }

        .features-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 20px; }
        .feature-card { background: var(--surface-1); border: 1px solid rgba(255,255,255,0.06); border-radius: 14px; padding: 16px; box-shadow: 0 8px 24px rgba(0,0,0,0.25); display: flex; flex-direction: column; gap: 10px; }
        .feature-card h3 { margin: 0; }
        .feature-card p { margin: 0; color: var(--muted); }
        .feature-card .btn-primary { align-self: start; }

        /* Intro.js custom highlight ring */
        .introjs-vordx-highlight { box-shadow: 0 0 0 6px rgba(0,212,255,0.2), 0 0 0 2px var(--ring) !important; border-radius: 12px !important; }
      `}</style>
    </div>
  )
} 
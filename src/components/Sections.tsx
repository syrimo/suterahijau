import { useState, type ReactNode, type FormEvent } from 'react'

const RESEARCH_LOG = 'https://orcasym.com/lab/immortality/'

function Section({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-16 px-6 py-24 md:px-12 md:py-36 ${className}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  )
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-xs font-medium tracking-[0.18em] text-silk-dark uppercase">{children}</p>
}

function Title({ children }: { children: ReactNode }) {
  return <h2 className="font-serif text-4xl leading-[1.08] tracking-[-0.01em] text-ink md:text-6xl">{children}</h2>
}

function Lede({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-[38rem] text-lg leading-relaxed text-ink-soft">{children}</p>
}

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
      <path d="M5 11 11 5M6 5h5v5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function OutLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      className="group mt-10 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-base font-medium text-ink transition-colors hover:border-ink"
    >
      {children}
      <Arrow />
    </a>
  )
}

// --- WHAT WE MAKE ---
const beings = [
  { name: 'Nora', who: 'For your own life.', status: 'Open today', href: 'https://nora.orcasym.com' },
  { name: 'Arif', who: 'For families, made with children in mind.', status: 'On the way' },
  { name: 'Ika', who: 'For university students and young people.', status: 'On the way' },
]

export function Work() {
  return (
    <Section id="work">
      <Label>What we make</Label>
      <Title>OrcaSym.</Title>
      <Lede>
        A family of AI companions, each made for one kind of life. They remember you, talk with you, and keep
        what you tell them safe.
      </Lede>

      <ul className="mt-14 border-t border-line">
        {beings.map((b) => (
          <li
            key={b.name}
            className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-6 md:grid-cols-[10rem_1fr_auto]"
          >
            <span className="font-serif text-2xl text-ink md:text-3xl">
              {b.href ? (
                <a href={b.href} target="_blank" rel="noopener" className="hover:underline hover:decoration-1 hover:underline-offset-4">
                  {b.name}
                </a>
              ) : (
                b.name
              )}
            </span>
            <span
              className={`justify-self-end text-xs font-medium tracking-[0.12em] uppercase md:order-last ${
                b.href ? 'text-silk-dark' : 'text-ink-faint'
              }`}
            >
              {b.status}
            </span>
            <span className="col-span-2 text-base text-ink-soft md:col-span-1">{b.who}</span>
          </li>
        ))}
      </ul>

      <OutLink href="https://orcasym.com">Visit orcasym.com</OutLink>

      <div className="mt-24 grid gap-6 border-t border-line pt-10 md:grid-cols-[10rem_1fr]">
        <h3 className="text-xs font-medium tracking-[0.18em] text-silk-dark uppercase">Model training</h3>
        <p className="max-w-[38rem] text-lg leading-relaxed text-ink-soft">
          Alongside the companions, we train and adapt AI models. If you need a model shaped to your own work,
          tell us about it.
        </p>
      </div>
    </Section>
  )
}

// --- RESEARCH ---
const studies = [
  'Memory that lasts.',
  'Voice in Malay, English and Arabic.',
  'Companions that act for you, with your permission.',
]

export function Research() {
  return (
    <Section id="research" className="bg-paper-deep">
      <Label>Research</Label>
      <Title>We publish what we measure.</Title>
      <Lede>
        Our research log records what we tried, the numbers we measured and what is still not done. The first
        one is about memory: how a companion keeps what you told it when your device dies, when the company is
        gone, and when you are.
      </Lede>
      <OutLink href={RESEARCH_LOG}>Read the research log</OutLink>

      <div className="mt-20 grid gap-6 md:grid-cols-[10rem_1fr]">
        <h3 className="text-xs font-medium tracking-[0.18em] text-silk-dark uppercase">What we study</h3>
        <ul className="border-t border-line">
          {studies.map((s) => (
            <li key={s} className="border-b border-line py-5 font-serif text-xl text-ink md:text-2xl">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

// --- THE PATH ---
export function Path() {
  return (
    <Section id="path">
      <div className="grid gap-6 md:grid-cols-[10rem_1fr]">
        <h2 className="text-xs font-medium tracking-[0.18em] text-silk-dark uppercase">Where this goes</h2>
        <p className="max-w-[40rem] font-serif text-2xl leading-snug text-ink md:text-3xl">
          First, a companion for one person. Then one that reaches the community around them. Then one that
          serves a nation. We are at the first step.
        </p>
      </div>
    </Section>
  )
}

// --- WORK WITH US ---
const ways = [
  { title: 'Partners', text: 'Take our companions to market with us.' },
  { title: 'Research', text: 'Study memory, voice and language with us.' },
  { title: 'Investors', text: 'Back a lab that plans for the long view.' },
]

const REASONS = ['Partner', 'Research', 'Investor', 'Other'] as const

const field =
  'w-full rounded-xl border border-line-strong bg-white px-4 py-3 text-base text-ink placeholder-ink-faint outline-none transition-[border-color,box-shadow] duration-150 focus:border-silk focus:ring-4 focus:ring-silk/15'

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const value = (n: string) => (form.elements.namedItem(n) as HTMLInputElement).value
    const data = { name: value('name'), email: value('email'), reason: value('reason'), message: value('message') }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact">
      <Label>Contact</Label>
      <Title>Work with us.</Title>
      <Lede>
        We work with partners who take our companions to market, with institutions on research, and with
        investors who share the long view. Tell us which you are.
      </Lede>

      <dl className="mt-14 grid gap-x-10 border-t border-line md:grid-cols-3">
        {ways.map((w) => (
          <div key={w.title} className="border-b border-line py-6 md:border-b-0">
            <dt className="font-serif text-2xl text-ink">{w.title}</dt>
            <dd className="mt-2 text-base text-ink-soft">{w.text}</dd>
          </div>
        ))}
      </dl>

      <form onSubmit={handleSubmit} className="mt-16 grid max-w-2xl gap-6" aria-describedby="form-status">
        <div className="grid gap-6 md:grid-cols-2">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-ink">Name</span>
            <input name="name" type="text" required autoComplete="name" className={field} />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-ink">Email</span>
            <input name="email" type="email" required autoComplete="email" className={field} />
          </label>
        </div>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-ink">Reason</span>
          <select name="reason" required defaultValue="" className={`${field} appearance-none bg-[url('/chevron.svg')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`}>
            <option value="" disabled>
              Choose one
            </option>
            {REASONS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-medium text-ink">Message</span>
          <textarea name="message" required rows={5} className={`${field} resize-y`} />
        </label>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="min-h-11 rounded-full bg-ink px-7 py-3 text-sm font-medium text-white transition-[transform,opacity] duration-150 ease-out hover:opacity-90 active:scale-[0.97] disabled:opacity-50"
          >
            {status === 'sending' ? 'Sending' : 'Send message'}
          </button>
          <p id="form-status" role="status" aria-live="polite" className="text-sm">
            {status === 'sent' && <span className="text-silk-dark">Thank you. We will reply by email.</span>}
            {status === 'error' && (
              <span className="text-red-700">
                That did not send. Please email{' '}
                <a href="mailto:admin@suterahijau.com" className="underline underline-offset-2">
                  admin@suterahijau.com
                </a>
                .
              </span>
            )}
          </p>
        </div>
      </form>
    </Section>
  )
}

// --- FOOTER ---
export function Footer() {
  return (
    <footer id="site-footer" className="border-t border-line px-6 py-12 md:px-12">
      <div className="mx-auto grid max-w-5xl gap-8 text-sm text-ink-soft md:grid-cols-[1fr_auto] md:items-end">
        <div className="space-y-1">
          <img src="/logo.png" alt="Sutera Hijau" width={1366} height={496} className="-ml-[7px] mb-4 h-10 w-auto mix-blend-multiply" />
          <p className="text-ink">Sutera Hijau Academy Sdn. Bhd. (1226682-T)</p>
          <p>Cyberjaya, Selangor, Malaysia</p>
          <p>
            <a href="mailto:admin@suterahijau.com" className="hover:text-ink hover:underline hover:underline-offset-2">
              admin@suterahijau.com
            </a>
          </p>
        </div>
        <p>&copy; {new Date().getFullYear()} Sutera Hijau Academy Sdn. Bhd.</p>
      </div>
    </footer>
  )
}

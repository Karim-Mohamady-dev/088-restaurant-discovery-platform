import { useEffect, useState } from 'react'
import { Clock, MapPin, Users } from '@phosphor-icons/react'
import { dicts, getList, getText, loadLang, saveLang, type Lang } from './i18n'
import { CookieBar, Faq, FinalCta, Header, LegalDialog, LeadForm, Pricing, SiteFooter, useLead } from './Shared'

type Rest = { name: string; meta: string; price: string; photo: string }
type Item = { title: string; text: string }
type Stat = { value: string; label: string }
type Quote = { quote: string; name: string; role: string; avatar: string }

const KEY = '088-lang'
const COOKIE = '088-cookie'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => loadLang(KEY))
  const dict = dicts[lang]
  const t = (k: string) => getText(dict, k)
  const list = <T,>(k: string) => getList<T>(dict, k)
  const lead = useLead(t)
  const [legal, setLegal] = useState<'' | 'privacy' | 'terms'>('')
  const [cookieOpen, setCookieOpen] = useState(() => { try { return !localStorage.getItem(COOKIE) } catch { return true } })
  const [slot, setSlot] = useState('')
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    saveLang(KEY, lang)
  }, [lang])
  useEffect(() => { setSlot(t('reserve.pick')) }, [lang])
  function closeCookie(c: string) { try { localStorage.setItem(COOKIE, c) } catch { /* ignore */ } setCookieOpen(false) }

  const times = list<string>('reserve.times')
  const rests = list<Rest>('list.items')
  const stats = list<Stat>('stats.items')
  const problems = list<Item>('problem.items')
  const features = list<Item>('features.items')
  const steps = list<Item>('steps.items')
  const quotes = list<Quote>('social.items')
  const nav = [
    { href: '#restaurants', label: t('nav.product') },
    { href: '#features', label: t('nav.features') },
    { href: '#how', label: t('nav.how') },
    { href: '#pricing', label: t('nav.pricing') },
    { href: '#faq', label: t('nav.faq') },
  ]

  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header t={t} list={list} lang={lang} setLang={setLang} brand="Sofra" nav={nav} />
      <main>
        <section className="lamp border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:py-20">
            <div className="relative">
              <img src="/photos/hero-room.jpg" alt={t('hero.photoAlt')} className="h-72 w-full rounded-[var(--radius)] object-cover sm:h-96" loading="eager" />
              <p className="mono mt-2 text-muted">{t('hero.caption')}</p>
            </div>
            <div>
              <p className="mono text-accent">{t('hero.eyebrow')}</p>
              <h1 className="mt-3 text-4xl leading-[1.06] sm:text-5xl">{t('hero.title')}</h1>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">{t('hero.subtitle')}</p>
              <div className="mt-6 rounded-[var(--radius)] border border-line bg-panel p-5">
                <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
                  <div>
                    <p className="mono text-accent">{t('reserve.label')}</p>
                    <h2 className="mt-1 text-xl">{t('reserve.restaurant')}</h2>
                    <p className="mono mt-1 flex items-center gap-1 text-muted"><MapPin size={12} />{t('reserve.meta')}</p>
                  </div>
                  <div className="text-end">
                    <p className="text-lg text-accent">{t('reserve.price')}</p>
                    <p className="mono max-w-28 text-muted">{t('reserve.priceLabel')}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                  <span className="flex items-center gap-1"><Users size={14} className="text-accent" />{t('reserve.for')}</span>
                  <span className="flex items-center gap-1"><Clock size={14} className="text-accent" />{t('reserve.date')}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {times.map((h) => (
                    <button key={h} onClick={() => setSlot(h)} className={`mono rounded-[var(--radius)] border px-3 py-1.5 transition ${slot === h ? 'border-accent bg-accent text-onaccent' : 'border-line text-muted hover:border-accent'}`}>{h}</button>
                  ))}
                </div>
                <button className="mt-4 w-full rounded-[var(--radius)] bg-accent px-4 py-2.5 text-sm font-semibold text-onaccent">{t('reserve.cta')}</button>
                <p className="mt-2 text-xs text-muted">{t('reserve.note')}</p>
              </div>
              <p className="mono mt-3 text-muted">{t('hero.proof')} · {t('hero.trust')}</p>
            </div>
          </div>
        </section>

        <section id="restaurants" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('list.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('list.title')}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rests.map((r) => (
              <article key={r.name} className="overflow-hidden rounded-[var(--radius)] border border-line bg-panel">
                <img src={`/photos/${r.photo}`} alt={r.name} className="h-40 w-full object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="text-lg">{r.name}</h3>
                  <p className="mono mt-1 text-muted">{r.meta}</p>
                  <span className="mono mt-3 inline-block rounded-[var(--radius)] border border-accent px-3 py-1 text-accent">{r.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="border-y border-line bg-panel py-12">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl text-accent sm:text-3xl">{s.value}</p>
                <p className="mt-1 text-xs leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
          <p className="mono mx-auto max-w-6xl px-5 pt-4 text-muted">{t('stats.note')}</p>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <p className="mono text-accent">{t('problem.eyebrow')}</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">{t('problem.title')}</h2>
              <p className="mt-3 leading-relaxed text-muted">{t('problem.text')}</p>
            </div>
            <div className="space-y-3">
              {problems.map((p) => (
                <div key={p.title} className="rounded-[var(--radius)] border border-line bg-panel p-5">
                  <h3 className="text-lg">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('features.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('features.title')}</h2>
            <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <article key={f.title} className="border-t border-line pt-4">
                  <h3 className="text-lg">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-5 py-16">
          <p className="mono text-accent">{t('steps.eyebrow')}</p>
          <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('steps.title')}</h2>
          <ol className="mt-9 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-[var(--radius)] border border-line bg-panel p-5">
                <span className="mono text-accent">0{i + 1}</span>
                <h3 className="mt-2 text-lg">{s.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="border-y border-line bg-panel py-16">
          <div className="mx-auto max-w-6xl px-5">
            <p className="mono text-accent">{t('social.eyebrow')}</p>
            <h2 className="mt-3 max-w-xl text-3xl sm:text-4xl">{t('social.title')}</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {quotes.map((q) => (
                <figure key={q.name} className="rounded-[var(--radius)] border border-line bg-paper p-5">
                  <blockquote className="text-sm leading-relaxed">“{q.quote}”</blockquote>
                  <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                    <img src={`/photos/${q.avatar}`} alt="" className="size-9 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="text-sm">{q.name}</p>
                      <p className="mono text-muted">{q.role}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
        <Pricing t={t} list={list} />
        <Faq t={t} list={list} />
        <FinalCta t={t} list={list} lead={lead} photo="cta-table.jpg" />
      </main>
      <SiteFooter t={t} list={list} brand="Sofra" onLegal={setLegal} />
      <LegalDialog t={t} list={list} legal={legal} onClose={() => setLegal('')} />
      {cookieOpen && <CookieBar t={t} list={list} onClose={closeCookie} />}
    </div>
  )
}

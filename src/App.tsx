
import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  MagnifyingGlass, Heart, ShoppingCart, X, Check, Star, MapPin, CalendarBlank,
  User, Envelope, ArrowRight, ArrowLeft, List,
  ImageSquare, Palette, CurrencyDollar, House, MusicNotes,
  ForkKnife, Wrench, Sparkle, GraduationCap, Briefcase, Globe, ShieldCheck,
  CheckCircle, WarningCircle, FunnelSimple, CaretDown, FileText, Storefront,
  Ticket, Buildings, BowlFood, PaintBrush, Translate, Minus, Plus, Trash,
} from '@phosphor-icons/react'
import en from '../locales/en/common.json'
import ar from '../locales/ar/common.json'
import { PROJECT, CATEGORIES, ITEMS, PRICE_BANDS } from './data'
import type { Item } from './data'

type Lang = 'en' | 'ar'
type Dict = Record<string, unknown>

const ICONS: Record<string, typeof ImageSquare> = {
  image: ImageSquare, palette: Palette, font: FileText, store: Storefront,
  wrench: Wrench, sparkle: Sparkle, grad: GraduationCap, brief: Briefcase,
  house: House, buildings: Buildings, music: MusicNotes, ticket: Ticket,
  bowl: BowlFood, fork: ForkKnife, paint: PaintBrush, globe: Globe,
}

function get(dict: Dict, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, k) => {
    if (acc && typeof acc === 'object') return (acc as Dict)[k]
    return undefined
  }, dict)
}

function useLang() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem(`lang-${PROJECT.slug}`)
    return saved === 'ar' || saved === 'en' ? saved : 'en'
  })
  useEffect(() => {
    localStorage.setItem(`lang-${PROJECT.slug}`, lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }, [lang])
  const dict: Dict = lang === 'ar' ? (ar as unknown as Dict) : (en as unknown as Dict)
  const t = (key: string): string => {
    const v = get(dict, key)
    if (typeof v === 'string') return v
    const fb = get(en as unknown as Dict, key)
    return typeof fb === 'string' ? fb : key
  }
  const ta = (key: string): string[] => {
    const v = get(dict, key)
    return Array.isArray(v) ? (v as string[]) : []
  }
  const tf = (key: string): { q: string; a: string }[] => {
    const v = get(dict, key)
    if (Array.isArray(v)) return v as { q: string; a: string }[]
    return []
  }
  return { lang, setLang, t, ta, tf }
}

function pick(lang: Lang, item: Item, field: 'title' | 'desc' | 'detail' | 'location' | 'provider' | 'meta' | 'priceNote' | 'tag'): string {
  const key = `${field}${lang === 'ar' ? 'Ar' : 'En'}` as keyof Item
  return (item[key] as string | undefined) ?? ''
}

function Tagline({ text }: { text: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.2 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  const words = text.split(' ')
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:py-24" aria-label="tagline">
      <p ref={ref} className="heading-3 text-center" style={{ textWrap: 'balance' }}>
        {words.map((w, i) => (
          <span
            key={i}
            className="motion-base inline-block transition-opacity"
            style={{ opacity: visible ? 1 : 0.3, transitionDelay: visible ? `${Math.min(i * 60, 600)}ms` : '0ms' }}
          >
            {w}&nbsp;
          </span>
        ))}
      </p>
    </section>
  )
}

export default function App() {
  const { lang, setLang, t, ta, tf } = useLang()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('featured')
  const [band, setBand] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [favs, setFavs] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(`favs-${PROJECT.slug}`) ?? '[]') as string[] } catch { return [] }
  })
  const [cart, setCart] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem(`cart-${PROJECT.slug}`) ?? '{}') as Record<string, number> } catch { return {} }
  })
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [selected, setSelected] = useState<Item | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [showCart, setShowCart] = useState(false)
  const [showLegal, setShowLegal] = useState<'privacy' | 'terms' | null>(null)
  const [showFaq, setShowFaq] = useState<number | null>(0)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [toast, setToast] = useState('')
  const [show404, setShow404] = useState(false)
  const [consent, setConsent] = useState<string | null>(() => localStorage.getItem(`consent-${PROJECT.slug}`))
  const [savedCount, setSavedCount] = useState(() => {
    try { return (JSON.parse(localStorage.getItem(`forms-${PROJECT.slug}`) ?? '[]') as unknown[]).length } catch { return 0 }
  })
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [checkoutDone, setCheckoutDone] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600)
    return () => window.clearTimeout(timer)
  }, [])
  useEffect(() => { localStorage.setItem(`favs-${PROJECT.slug}`, JSON.stringify(favs)) }, [favs])
  useEffect(() => { localStorage.setItem(`cart-${PROJECT.slug}`, JSON.stringify(cart)) }, [cart])
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 3500)
    return () => window.clearTimeout(timer)
  }, [toast])
  useEffect(() => {
    const onHash = () => setShow404(window.location.hash === '#/not-found')
    onHash()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const dates = useMemo(() => Array.from(new Set(ITEMS.map((i) => i.date).filter(Boolean))) as string[], [])

  const filtered = useMemo(() => {
    let list = ITEMS.filter((item) => {
      const hay = `${pick('en', item, 'title')} ${pick('ar', item, 'title')} ${pick('en', item, 'desc')} ${pick('en', item, 'location')}`.toLowerCase()
      if (query && !hay.includes(query.toLowerCase())) return false
      if (cat !== 'all' && item.cat !== cat) return false
      if (dateFilter !== 'all' && item.date !== dateFilter) return false
      if (band !== 'all') {
        const b = PRICE_BANDS.find((p) => p.id === band)
        if (b && (item.price < b.min || item.price > b.max)) return false
      }
      return true
    })
    if (sort === 'priceAsc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'priceDesc') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating)
    return list
  }, [query, cat, sort, band, dateFilter])

  const cartItems = useMemo(() => Object.entries(cart).map(([id, qty]) => ({ item: ITEMS.find((i) => i.id === id)!, qty })).filter((c) => c.item), [cart])
  const cartTotal = cartItems.reduce((s, c) => s + c.item.price * c.qty, 0)
  const cartCount = cartItems.reduce((s, c) => s + c.qty, 0)

  const toggleFav = (id: string) => {
    setFavs((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]))
  }
  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }))
    setToast(t('toast.addedCart'))
  }
  const clearFilters = () => { setQuery(''); setCat('all'); setBand('all'); setDateFilter('all'); setSort('featured') }

  const validate = () => {
    const e: Record<string, string> = {}
    if (form.name.trim().length < 2) e.name = t('form.errName')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t('form.errEmail')
    setErrors(e)
    return Object.keys(e).length === 0
  }
  const submitForm = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    try {
      const prev = JSON.parse(localStorage.getItem(`forms-${PROJECT.slug}`) ?? '[]') as unknown[]
      prev.push({ ...form, item: selected?.id ?? null, at: new Date().toISOString() })
      localStorage.setItem(`forms-${PROJECT.slug}`, JSON.stringify(prev))
      setSavedCount(prev.length)
    } catch { setLoadError(t('states.saveError')) }
    setShowForm(false)
    setForm({ name: '', email: '', phone: '', date: '', message: '' })
    setToast(t('toast.formSaved'))
  }
  const checkout = (ev: FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    try {
      const prev = JSON.parse(localStorage.getItem(`orders-${PROJECT.slug}`) ?? '[]') as unknown[]
      prev.push({ items: cart, total: cartTotal, buyer: form, at: new Date().toISOString() })
      localStorage.setItem(`orders-${PROJECT.slug}`, JSON.stringify(prev))
    } catch { setLoadError(t('states.saveError')) }
    setCart({})
    setCheckoutDone(true)
    setToast(t('toast.orderSaved'))
  }

  const scrollToListings = () => document.getElementById('listings')?.scrollIntoView({ behavior: 'smooth' })
  const isRtl = lang === 'ar'
  const Arrow = isRtl ? ArrowLeft : ArrowRight

  if (show404) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-white px-4 text-center">
        <p className="heading-1 text-[#181818]">404</p>
        <h1 className="heading-5 mt-4">{t('notFound.title')}</h1>
        <p className="body-3 mt-2 max-w-md text-[#666666]">{t('notFound.body')}</p>
        <a href="#/" onClick={() => setShow404(false)} className="button-md mt-8 rounded-full bg-[#181818] px-6 py-2 text-white motion-hover hover:opacity-80 active:scale-[0.98]">{t('notFound.back')}</a>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#181818]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#181818] focus:px-4 focus:py-2 focus:text-white">{t('nav.skip')}</a>

      {/* Header */}
      <header className="sticky top-4 z-40 mx-auto w-[calc(100%-2rem)] max-w-6xl">
        <nav className="flex items-center justify-between rounded-2xl border border-[#e3e3e3] bg-white/90 px-4 py-2 shadow-sm backdrop-blur-md" aria-label="main">
          <a href="#top" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ backgroundColor: PROJECT.accent }}>
              {(() => { const I = ICONS[PROJECT.icon] ?? Storefront; return <I size={18} weight="bold" /> })()}
            </span>
            <span className="title-1">{t('brand.name')}</span>
          </a>
          <div className="hidden items-center gap-6 md:flex">
            <a href="#listings" className="title-4 text-[#181818] motion-hover hover:opacity-70">{t('nav.browse')}</a>
            <a href="#how" className="title-4 text-[#181818] motion-hover hover:opacity-70">{t('nav.how')}</a>
            <a href="#faq" className="title-4 text-[#181818] motion-hover hover:opacity-70">{t('nav.faq')}</a>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center rounded-full border border-[#e3e3e3] p-1" role="group" aria-label={t('nav.language')}>
              <Translate size={16} className="mx-1 text-[#666666]" />
              <button onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={`button-sm rounded-full px-3 py-1 motion-hover ${lang === 'en' ? 'bg-[#181818] text-white' : 'text-[#666666] hover:bg-[#f5f5f5]'}`}>EN</button>
              <button onClick={() => setLang('ar')} aria-pressed={lang === 'ar'} className={`button-sm rounded-full px-3 py-1 motion-hover ${lang === 'ar' ? 'bg-[#181818] text-white' : 'text-[#666666] hover:bg-[#f5f5f5]'}`}>العربية</button>
            </div>
            {PROJECT.kind === 'assets' && (
              <button onClick={() => setShowCart(true)} className="relative rounded-full border border-[#e3e3e3] p-2 motion-hover hover:bg-[#f5f5f5] active:scale-[0.98]" aria-label={t('cart.open')}>
                <ShoppingCart size={20} />
                {cartCount > 0 && <span className="caption-3 absolute -end-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-white" style={{ backgroundColor: PROJECT.accent }}>{cartCount}</span>}
              </button>
            )}
            <button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-full border border-[#e3e3e3] p-2 md:hidden" aria-label={t('nav.menu')} aria-expanded={mobileMenu}>
              {mobileMenu ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </nav>
        {mobileMenu && (
          <div className="mt-2 rounded-2xl border border-[#e3e3e3] bg-white/95 p-4 shadow-lg backdrop-blur-md md:hidden">
            {[['#listings', t('nav.browse')], ['#how', t('nav.how')], ['#faq', t('nav.faq')]].map(([href, label], i) => (
              <a key={href} href={href} onClick={() => setMobileMenu(false)} className="title-2 block rounded-lg px-2 py-2 motion-base" style={{ animationDelay: `${i * 60}ms` }}>{label}</a>
            ))}
          </div>
        )}
      </header>

      <main id="main">
        {/* Hero */}
        <section id="top" className="mx-auto max-w-6xl px-4 pb-8 pt-12 sm:pt-16">
          <p className="caption-3 inline-flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-1 text-[#666666]">
            <Sparkle size={14} /> {t('hero.badge')}
          </p>
          <h1 className="heading-1 mt-4 max-w-[680px] bg-gradient-to-l from-[#000000] to-[#666666] bg-clip-text text-transparent">{t('hero.title')}</h1>
          <p className="body-3 mt-4 max-w-[680px] text-[#555555]">{t('hero.subtitle')}</p>
          <div className="mt-8 flex max-w-2xl flex-col gap-2 sm:flex-row">
            <label className="relative flex-1">
              <span className="sr-only">{t('listings.searchLabel')}</span>
              <MagnifyingGlass size={18} className="absolute start-4 top-1/2 -translate-y-1/2 text-[#666666]" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('listings.searchPlaceholder')} className="body-3 w-full rounded-full border border-[#e3e3e3] bg-[#f5f5f5] py-3 pe-4 ps-11 outline-none focus:border-[#181818]" />
            </label>
            <button onClick={scrollToListings} className="button-md flex items-center justify-center gap-2 rounded-full bg-[#181818] px-6 py-3 text-white motion-hover hover:opacity-85 active:scale-[0.98]">
              {t('hero.cta')} <Arrow size={18} />
            </button>
          </div>
          <p className="caption-2 mt-4 text-[#666666]">{t('hero.proof')}</p>
          {loadError && <p role="alert" className="body-5 mt-4 flex items-center gap-2 rounded-xl border border-[#f3c2c2] bg-[#fdf3f3] p-3 text-[#8a1f1f]"><WarningCircle size={18} /> {loadError}</p>}
        </section>

        <Tagline text={t('tagline')} />

        {/* Benefits */}
        <section className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="heading-3">{t('benefits.title')}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {ta('benefits.items').map((b, i) => {
              const icons = [ShieldCheck, MagnifyingGlass, CheckCircle]
              const I = icons[i % 3]
              return (
                <article key={i} className="rounded-2xl border border-[#e3e3e3] bg-[#f5f5f5] p-6 motion-hover hover:-translate-y-1">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ backgroundColor: PROJECT.accent }}><I size={20} /></span>
                  <h3 className="title-1 mt-4">{b}</h3>
                  <p className="body-6 mt-2 text-[#555555]">{ta('benefits.descs')[i] ?? ''}</p>
                </article>
              )
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="heading-3">{t('how.title')}</h2>
          <ol className="mt-8 grid gap-4 sm:grid-cols-3">
            {ta('how.steps').map((s, i) => (
              <li key={i} className="rounded-2xl border border-[#e3e3e3] p-6">
                <span className="caption-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#181818] text-white">{i + 1}</span>
                <h3 className="title-1 mt-4">{s}</h3>
                <p className="body-6 mt-2 text-[#555555]">{ta('how.descs')[i] ?? ''}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Listings */}
        <section id="listings" className="mx-auto max-w-6xl px-4 py-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="heading-3">{t('listings.title')}</h2>
              <p className="body-6 mt-2 text-[#555555]">{t('listings.subtitle')}</p>
            </div>
            <p className="caption-2 text-[#666666]" aria-live="polite">{filtered.length} {t('listings.results')}</p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <button onClick={() => setCat('all')} className={`button-sm rounded-full px-4 py-2 motion-hover active:scale-[0.98] ${cat === 'all' ? 'bg-[#181818] text-white' : 'border border-[#e3e3e3] hover:bg-[#f5f5f5]'}`}>{t('filters.all')}</button>
            {CATEGORIES.map((c) => {
              const I = ICONS[c.icon] ?? Storefront
              return (
                <button key={c.id} onClick={() => setCat(c.id)} aria-pressed={cat === c.id} className={`button-sm flex items-center gap-2 rounded-full px-4 py-2 motion-hover active:scale-[0.98] ${cat === c.id ? 'bg-[#181818] text-white' : 'border border-[#e3e3e3] hover:bg-[#f5f5f5]'}`}>
                  <I size={16} /> {lang === 'ar' ? c.labelAr : c.labelEn}
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <label className="flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2">
              <FunnelSimple size={16} className="text-[#666666]" />
              <span className="sr-only">{t('filters.sort')}</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="button-sm bg-transparent outline-none">
                <option value="featured">{t('filters.featured')}</option>
                <option value="priceAsc">{t('filters.priceAsc')}</option>
                <option value="priceDesc">{t('filters.priceDesc')}</option>
                <option value="rating">{t('filters.rating')}</option>
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2">
              <CurrencyDollar size={16} className="text-[#666666]" />
              <span className="sr-only">{t('filters.price')}</span>
              <select value={band} onChange={(e) => setBand(e.target.value)} className="button-sm bg-transparent outline-none">
                <option value="all">{t('filters.anyPrice')}</option>
                {PRICE_BANDS.map((b) => <option key={b.id} value={b.id}>{lang === 'ar' ? b.labelAr : b.labelEn}</option>)}
              </select>
            </label>
            {PROJECT.kind === 'events' && dates.length > 0 && (
              <label className="flex items-center gap-2 rounded-full border border-[#e3e3e3] px-3 py-2">
                <CalendarBlank size={16} className="text-[#666666]" />
                <span className="sr-only">{t('filters.date')}</span>
                <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="button-sm bg-transparent outline-none">
                  <option value="all">{t('filters.anyDate')}</option>
                  {dates.map((d) => <option key={d} value={d}>{d}</option>)}
                </select>
              </label>
            )}
            {(query || cat !== 'all' || band !== 'all' || dateFilter !== 'all') && (
              <button onClick={clearFilters} className="button-sm rounded-full border border-[#e3e3e3] px-4 py-2 motion-hover hover:bg-[#f5f5f5] active:scale-[0.98]">{t('filters.clear')}</button>
            )}
            <button onClick={() => setFavs([])} className="button-sm ms-auto flex items-center gap-2 rounded-full border border-[#e3e3e3] px-4 py-2 motion-hover hover:bg-[#f5f5f5]">
              <Heart size={16} weight="fill" className="text-[#c2410c]" /> {t('filters.saved')} ({favs.length})
            </button>
          </div>

          {loading ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label={t('states.loading')}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="animate-pulse rounded-2xl border border-[#e3e3e3] p-4">
                  <div className="h-36 rounded-xl bg-[#e3e3e3]" />
                  <div className="mt-4 h-5 w-3/4 rounded bg-[#e3e3e3]" />
                  <div className="mt-2 h-4 w-1/2 rounded bg-[#e3e3e3]" />
                  <div className="mt-4 h-9 rounded-full bg-[#e3e3e3]" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-[#e3e3e3] bg-[#f5f5f5] p-8 text-center sm:p-12">
              <MagnifyingGlass size={36} className="mx-auto text-[#666666]" />
              <h3 className="heading-6 mt-4">{t('states.emptyTitle')}</h3>
              <p className="body-6 mx-auto mt-2 max-w-md text-[#555555]">{t('states.emptyBody')}</p>
              <button onClick={clearFilters} className="button-md mt-6 rounded-full bg-[#181818] px-6 py-2 text-white motion-hover hover:opacity-85 active:scale-[0.98]">{t('states.emptyAction')}</button>
            </div>
          ) : (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const I = ICONS[item.icon] ?? Storefront
                const isFav = favs.includes(item.id)
                return (
                  <article key={item.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#e3e3e3] bg-white motion-hover hover:-translate-y-1 hover:shadow-md">
                    <button onClick={() => setSelected(item)} className="relative block w-full text-start" aria-label={pick(lang, item, 'title')}>
                      <div className="flex h-36 items-center justify-center" style={{ backgroundColor: PROJECT.tint }}>
                        <I size={56} weight="duotone" style={{ color: PROJECT.accent }} />
                      </div>
                      {pick(lang, item, 'tag') && <span className="caption-3 absolute start-3 top-3 rounded-full bg-white px-3 py-1 text-[#181818]">{pick(lang, item, 'tag')}</span>}
                    </button>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="title-1">{pick(lang, item, 'title')}</h3>
                        <button onClick={() => toggleFav(item.id)} aria-pressed={isFav} aria-label={t('card.save')} className="rounded-full p-1 motion-hover hover:bg-[#f5f5f5] active:scale-[0.98]">
                          <Heart size={20} weight={isFav ? 'fill' : 'regular'} className={isFav ? 'text-[#c2410c]' : 'text-[#666666]'} />
                        </button>
                      </div>
                      <p className="body-6 mt-1 line-clamp-2 text-[#555555]">{pick(lang, item, 'desc')}</p>
                      <p className="caption-2 mt-3 flex flex-wrap items-center gap-3 text-[#666666]">
                        <span className="flex items-center gap-1"><Star size={14} weight="fill" className="text-[#d97706]" /> {item.rating.toFixed(1)} ({item.reviews})</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> {pick(lang, item, 'location')}</span>
                        {item.date && <span className="flex items-center gap-1"><CalendarBlank size={14} /> {item.date}</span>}
                      </p>
                      {pick(lang, item, 'meta') && <p className="caption-2 mt-2 text-[#666666]">{pick(lang, item, 'meta')}</p>}
                      <div className="mt-4 flex items-center justify-between border-t border-[#e3e3e3] pt-4">
                        <p className="title-2">${item.price.toLocaleString('en-US', { maximumFractionDigits: 2 })} <span className="caption-5 text-[#666666]">{pick(lang, item, 'priceNote')}</span></p>
                        <button onClick={() => setSelected(item)} className="button-sm rounded-full px-4 py-2 text-white motion-hover hover:opacity-85 active:scale-[0.98]" style={{ backgroundColor: PROJECT.accent }}>{t('card.details')}</button>
                      </div>
                      {PROJECT.kind === 'assets' && (
                        <button onClick={() => addToCart(item.id)} className="button-sm mt-2 flex items-center justify-center gap-2 rounded-full border border-[#e3e3e3] py-2 motion-hover hover:bg-[#f5f5f5] active:scale-[0.98]">
                          <ShoppingCart size={16} /> {t('card.addCart')} {cart[item.id] ? `(${cart[item.id]})` : ''}
                        </button>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          )}
          {savedCount > 0 && <p className="caption-2 mt-6 text-[#666666]">{t('states.savedNote',)} {savedCount}</p>}
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-6xl px-4 py-8">
          <h2 className="heading-3">{t('faq.title')}</h2>
          <div className="mt-6 space-y-2">
            {tf('faq.items').map((f, i) => (
              <div key={i} className="rounded-2xl border border-[#e3e3e3]">
                <button onClick={() => setShowFaq(showFaq === i ? null : i)} aria-expanded={showFaq === i} className="flex w-full items-center justify-between gap-4 px-4 py-4 text-start">
                  <span className="title-3">{f.q}</span>
                  <CaretDown size={18} className={`shrink-0 motion-base transition-transform ${showFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {showFaq === i && <p className="body-6 px-4 pb-4 text-[#555555]">{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-4 py-8">
          <div className="rounded-2xl bg-[#181818] p-8 text-center text-white sm:p-12">
            <h2 className="heading-3">{t('final.title')}</h2>
            <p className="body-3 mx-auto mt-3 max-w-xl text-[#c9c9c9]">{t('final.body')}</p>
            <button onClick={scrollToListings} className="button-md mt-6 rounded-full bg-white px-6 py-3 text-[#181818] motion-hover hover:opacity-85 active:scale-[0.98]">{t('final.cta')}</button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e3e3e3] bg-[#f5f5f5]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="title-3">{t('brand.name')} <span className="caption-5 text-[#666666]">{t('footer.demo')}</span></p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setShowLegal('privacy')} className="caption-2 text-[#555555] underline motion-hover hover:text-[#181818]">{t('footer.privacy')}</button>
            <button onClick={() => setShowLegal('terms')} className="caption-2 text-[#555555] underline motion-hover hover:text-[#181818]">{t('footer.terms')}</button>
            <a href="#/not-found" className="caption-2 text-[#555555] underline motion-hover hover:text-[#181818]">{t('footer.demo404')}</a>
          </div>
        </div>
      </footer>

      {/* Detail modal */}
      {selected && (
        <div role="dialog" aria-modal="true" aria-label={pick(lang, selected, 'title')} className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={() => setSelected(null)}>
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 motion-base" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl" style={{ backgroundColor: PROJECT.tint }}>
                {(() => { const I = ICONS[selected.icon] ?? Storefront; return <I size={32} weight="duotone" style={{ color: PROJECT.accent }} /> })()}
              </div>
              <button onClick={() => setSelected(null)} aria-label={t('detail.close')} className="rounded-full p-2 motion-hover hover:bg-[#f5f5f5] active:scale-[0.98]"><X size={20} /></button>
            </div>
            <h2 className="heading-5 mt-4">{pick(lang, selected, 'title')}</h2>
            <p className="caption-2 mt-2 flex flex-wrap items-center gap-3 text-[#666666]">
              <span className="flex items-center gap-1"><Star size={14} weight="fill" className="text-[#d97706]" /> {selected.rating.toFixed(1)} ({selected.reviews}) {t('detail.reviewsNote')}</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> {pick(lang, selected, 'location')}</span>
              {selected.date && <span className="flex items-center gap-1"><CalendarBlank size={14} /> {selected.date}</span>}
            </p>
            {pick(lang, selected, 'provider') && <p className="body-5 mt-3 flex items-center gap-2"><User size={16} /> {pick(lang, selected, 'provider')}</p>}
            <p className="body-3 mt-3 text-[#555555]">{pick(lang, selected, 'detail')}</p>
            {pick(lang, selected, 'meta') && <p className="body-6 mt-3 rounded-xl bg-[#f5f5f5] p-3">{pick(lang, selected, 'meta')}</p>}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="title-2">${selected.price.toLocaleString('en-US', { maximumFractionDigits: 2 })} <span className="caption-5 text-[#666666]">{pick(lang, selected, 'priceNote')}</span></p>
              <div className="flex gap-2">
                <button onClick={() => toggleFav(selected.id)} className="button-sm flex items-center gap-2 rounded-full border border-[#e3e3e3] px-4 py-2 motion-hover hover:bg-[#f5f5f5] active:scale-[0.98]">
                  <Heart size={16} weight={favs.includes(selected.id) ? 'fill' : 'regular'} className={favs.includes(selected.id) ? 'text-[#c2410c]' : ''} /> {t('card.save')}
                </button>
                <button onClick={() => { setShowForm(true) }} className="button-sm rounded-full px-4 py-2 text-white motion-hover hover:opacity-85 active:scale-[0.98]" style={{ backgroundColor: PROJECT.accent }}>{t('detail.action')}</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action form modal */}
      {showForm && selected && (
        <div role="dialog" aria-modal="true" aria-label={t('form.title')} className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={() => setShowForm(false)}>
          <form onSubmit={submitForm} noValidate className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 motion-base" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="heading-5">{t('form.title')}</h2>
                <p className="body-6 mt-1 text-[#555555]">{pick(lang, selected, 'title')}</p>
              </div>
              <button type="button" onClick={() => setShowForm(false)} aria-label={t('detail.close')} className="rounded-full p-2 motion-hover hover:bg-[#f5f5f5]"><X size={20} /></button>
            </div>
            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="f-name" className="title-4 block">{t('form.name')}</label>
                <input id="f-name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
                {errors.name && <p role="alert" className="caption-2 mt-1 text-[#8a1f1f]">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="f-email" className="title-4 block">{t('form.email')}</label>
                <input id="f-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
                {errors.email && <p role="alert" className="caption-2 mt-1 text-[#8a1f1f]">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="f-phone" className="title-4 block">{t('form.phone')}</label>
                <input id="f-phone" type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
              </div>
              <div>
                <label htmlFor="f-date" className="title-4 block">{t('form.date')}</label>
                <input id="f-date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
              </div>
              <div>
                <label htmlFor="f-msg" className="title-4 block">{t('form.message')}</label>
                <textarea id="f-msg" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="body-3 mt-2 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
              </div>
            </div>
            <p className="caption-2 mt-4 flex items-center gap-2 text-[#666666]"><Envelope size={14} /> {t('form.note')}</p>
            <button type="submit" className="button-md mt-4 w-full rounded-full bg-[#181818] py-3 text-white motion-hover hover:opacity-85 active:scale-[0.98]">{t('form.submit')}</button>
          </form>
        </div>
      )}

      {/* Cart drawer (assets only) */}
      {showCart && PROJECT.kind === 'assets' && (
        <div role="dialog" aria-modal="true" aria-label={t('cart.title')} className="fixed inset-0 z-50 flex justify-end bg-black/50" onClick={() => setShowCart(false)}>
          <div className="flex h-full w-full max-w-md flex-col overflow-y-auto bg-white p-6 motion-base" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h2 className="heading-5">{t('cart.title')}</h2>
              <button onClick={() => setShowCart(false)} aria-label={t('detail.close')} className="rounded-full p-2 motion-hover hover:bg-[#f5f5f5]"><X size={20} /></button>
            </div>
            <p className="caption-2 mt-2 text-[#666666]">{t('cart.demoNote')}</p>
            {checkoutDone ? (
              <div className="mt-8 rounded-2xl border border-[#e3e3e3] bg-[#f5f5f5] p-6 text-center">
                <CheckCircle size={36} className="mx-auto text-[#0f766e]" />
                <h3 className="heading-6 mt-3">{t('cart.doneTitle')}</h3>
                <p className="body-6 mt-2 text-[#555555]">{t('cart.doneBody')}</p>
                <button onClick={() => { setCheckoutDone(false); setShowCart(false) }} className="button-md mt-4 rounded-full bg-[#181818] px-6 py-2 text-white">{t('cart.continue')}</button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="mt-8 rounded-2xl border border-[#e3e3e3] bg-[#f5f5f5] p-6 text-center">
                <ShoppingCart size={32} className="mx-auto text-[#666666]" />
                <p className="body-3 mt-3">{t('cart.empty')}</p>
                <button onClick={() => setShowCart(false)} className="button-md mt-4 rounded-full bg-[#181818] px-6 py-2 text-white">{t('cart.browse')}</button>
              </div>
            ) : (
              <>
                <ul className="mt-6 space-y-3">
                  {cartItems.map(({ item, qty }) => (
                    <li key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-[#e3e3e3] p-3">
                      <div className="min-w-0">
                        <p className="title-4 truncate">{pick(lang, item, 'title')}</p>
                        <p className="caption-2 text-[#666666]">${item.price.toFixed(2)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setCart((p) => ({ ...p, [item.id]: Math.max(0, qty - 1) }))} aria-label={t('cart.decrease')} className="rounded-full border border-[#e3e3e3] p-1"><Minus size={14} /></button>
                        <span className="title-4 w-5 text-center">{qty}</span>
                        <button onClick={() => setCart((p) => ({ ...p, [item.id]: qty + 1 }))} aria-label={t('cart.increase')} className="rounded-full border border-[#e3e3e3] p-1"><Plus size={14} /></button>
                        <button onClick={() => setCart((p) => { const n = { ...p }; delete n[item.id]; return n })} aria-label={t('cart.remove')} className="rounded-full p-1 text-[#8a1f1f]"><Trash size={16} /></button>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="title-2 mt-4 flex justify-between"><span>{t('cart.total')}</span><span>${cartTotal.toFixed(2)}</span></p>
                <form onSubmit={checkout} noValidate className="mt-4 space-y-3">
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t('form.name')} aria-label={t('form.name')} className="body-3 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
                  {errors.name && <p role="alert" className="caption-2 text-[#8a1f1f]">{errors.name}</p>}
                  <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={t('form.email')} aria-label={t('form.email')} type="email" className="body-3 w-full rounded-xl border border-[#e3e3e3] px-4 py-3 outline-none focus:border-[#181818]" />
                  {errors.email && <p role="alert" className="caption-2 text-[#8a1f1f]">{errors.email}</p>}
                  <button type="submit" className="button-md w-full rounded-full bg-[#181818] py-3 text-white motion-hover hover:opacity-85 active:scale-[0.98]">{t('cart.checkout')}</button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Legal modal */}
      {showLegal && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-4 sm:items-center" onClick={() => setShowLegal(null)}>
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <h2 className="heading-5">{showLegal === 'privacy' ? t('footer.privacy') : t('footer.terms')}</h2>
              <button onClick={() => setShowLegal(null)} aria-label={t('detail.close')} className="rounded-full p-2 motion-hover hover:bg-[#f5f5f5]"><X size={20} /></button>
            </div>
            <p className="body-3 mt-4 text-[#555555]">{showLegal === 'privacy' ? t('legal.privacyBody') : t('legal.termsBody')}</p>
          </div>
        </div>
      )}

      {/* Cookie banner */}
      {!consent && (
        <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-2xl border border-[#e3e3e3] bg-white p-4 shadow-lg" role="region" aria-label={t('cookie.title')}>
          <p className="title-4">{t('cookie.title')}</p>
          <p className="body-6 mt-1 text-[#555555]">{t('cookie.body')}</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => { localStorage.setItem(`consent-${PROJECT.slug}`, 'accepted'); setConsent('accepted') }} className="button-sm rounded-full bg-[#181818] px-4 py-2 text-white active:scale-[0.98]">{t('cookie.accept')}</button>
            <button onClick={() => { localStorage.setItem(`consent-${PROJECT.slug}`, 'declined'); setConsent('declined') }} className="button-sm rounded-full border border-[#e3e3e3] px-4 py-2 active:scale-[0.98]">{t('cookie.decline')}</button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div role="status" className="fixed bottom-4 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#181818] px-4 py-3 text-white shadow-lg">
          <Check size={18} /> <span className="button-sm">{toast}</span>
        </div>
      )}
    </div>
  )
}

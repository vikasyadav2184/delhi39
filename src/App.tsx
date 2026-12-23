import { useEffect, useRef, useState, type ReactNode } from 'react'

const listing = 'https://share.google/XeydkMaYapelnuBNx'
const addressLines = ['Narela Rd, opposite Industrial Area Bawana,', 'Asthal Colony, Bawana,', 'Delhi, 110039']
const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Delhi39, ${addressLines.join(' ')}`)}`
const phone = '+91 88607 63644'
const phoneHref = `tel:${phone.replace(/\s/g, '')}`
const whatsapp = `https://wa.me/${phone.replace(/\D/g, '')}`
const assets = `${import.meta.env.BASE_URL}delhi39/`
const navigation = [
  { title: 'Home', href: '#home' },
  { title: 'Our Food', href: '#food' },
  { title: 'Our Story', href: '#story' },
  { title: 'Gallery', href: '#gallery' },
]
const dishes = [
  { number: '01', name: 'Butter Chicken', photo: 'butter-chicken', description: 'Tender chicken in a silky tomato and butter gravy, finished with a swirl of cream.' },
  { number: '02', name: 'Tandoori Chicken', photo: 'tandoori', description: 'Yogurt-marinated chicken with charred edges, a smoky finish and a squeeze of lemon.' },
  { number: '03', name: 'Paneer Tikka Masala', photo: 'paneer', description: 'Golden cubes of paneer in a rich masala, best scooped up with warm naan.' },
]
const visitFacts = [
  { label: 'Open daily', value: 'Closes 11 PM' },
  { label: 'Price per person', value: '₹200 – ₹400' },
  { label: 'Getting there', value: '20 min by car' },
] as const
const pairings = [
  { title: 'Start with something smoky', text: 'Put tandoori chicken in the middle, with lemon for squeezing over the charred edges.' },
  { title: 'Pick a curry to pass around', text: 'Go for creamy butter chicken or paneer tikka masala if you prefer a meat-free option.' },
  { title: 'Finish with bread for the table', text: 'Tear off a piece of warm garlic naan and use it to scoop up the sauce.' },
]
const gallery = [
  { file: 'shared-table.webp', alt: 'Overhead spread of curry, skewers, flatbread and chutney', title: 'A Delhi-style spread' },
  { file: 'garlic-naan.webp', alt: 'Blistered garlic naan with herbs on a brass plate', title: 'Garlic naan' },
  { file: 'spices.webp', alt: 'Dried chillies, turmeric and whole spices on a tray', title: 'Whole spices' },
]
const guestReviews = [
  { guest: 'Priya M.', source: 'Justdial', stars: 5, quote: "The best meal I've eaten this year, and I say that having eaten at three places with stars on the door. The lamb is worth the trip alone." },
  { guest: 'Daniel R.', source: 'Google', stars: 5, quote: "We booked for an anniversary and they remembered our names at the door. Service that feels like a friend's house, food that doesn't." },
  { guest: 'Aisha K.', source: 'Justdial', stars: 5, quote: 'Small room, big flavours. Ask for a seat at the counter — you get to watch the tandoor at work and the chefs will talk you through everything.' },
]
const questions = [
  { title: 'Where can I find the current menu?', answer: 'Check the Delhi39 Google listing for menu updates. The dishes pictured here are examples of Delhi-style cooking, not a confirmed menu.', link: 'See Delhi39 on Google', href: listing },
  { title: 'Can I ask about allergens or dietary needs?', answer: 'Contact Delhi39 directly to confirm ingredients and ask about cross-contact before you order.', link: 'Find contact details', href: '#contact' },
  { title: 'How can I ask about a table for a group?', answer: 'Contact the restaurant before visiting to ask about availability and seating for your party.', link: 'Find contact details', href: '#contact' },
]

function Icon({ name, className = '' }: { name: 'pin' | 'clock' | 'phone' | 'arrow' | 'external' | 'down' | 'menu' | 'close'; className?: string }) {
  const paths = {
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    phone: <path d="m8 3 2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3a2 2 0 0 1-2.2 2A18 18 0 0 1 3 5.2 2 2 0 0 1 5 3h3Z" />,
    arrow: <path d="M3 12h17m-6-6 6 6-6 6" />,
    external: <path d="M6 18 18 6M8 6h10v10" />,
    down: <path d="M12 4v15m-5-5 5 5 5-5" />,
    menu: <path d="M3 6h18M3 12h18M3 18h18" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
  }
  return <svg aria-hidden="true" className={`size-5 shrink-0 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function Ornament({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} width="110" height="24" viewBox="0 0 110 24" fill="none" stroke="currentColor">
      <path d="M0 12h35m40 0h35M55 3l9 9-9 9-9-9zM35 12l5-4 5 4-5 4zm30 0 5-4 5 4-5 4z" />
      <circle cx="55" cy="12" r="2" fill="currentColor" />
    </svg>
  )
}

function Photo({ file, alt, className = '', eager = false }: { file: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed
    ? <div className={`grid place-items-center bg-evergreen text-gold ${className}`} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}><Ornament /></div>
    : <img src={`${assets}${file}`} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)} />
}

const kicker = 'text-sm font-semibold uppercase tracking-[.23em]'
const solidButton = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-gold px-6 py-3 text-sm font-bold text-ink transition-colors hover:bg-gold-hover focus-visible:outline-cream'
const outlineButton = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold/70 px-5 py-3 text-sm font-semibold text-gold transition-colors hover:bg-gold hover:text-ink'
const wrapper = 'mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12'
const detailLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-bold text-rust underline-offset-4 hover:underline'

function useSectionMotion() {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root || !('IntersectionObserver' in window) || typeof Element.prototype.animate !== 'function') return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const running = new Set<Animation>()
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (preference.matches || target.matches(':focus-within')) continue
        const animation = target.animate(
          [{ opacity: 0.55, transform: 'translateY(22px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 620, easing: 'cubic-bezier(.22, 1, .36, 1)' },
        )
        running.add(animation)
        animation.onfinish = () => { running.delete(animation) }
        animation.oncancel = () => { running.delete(animation) }
      }
    }, { rootMargin: '0px 0px -36px 0px' })
    root.querySelectorAll('[data-reveal]').forEach((section) => observer.observe(section))

    const stopMotion = () => { running.forEach((animation) => animation.cancel()); running.clear() }
    const onPreferenceChange = () => { if (preference.matches) stopMotion() }
    preference.addEventListener('change', onPreferenceChange)
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', onPreferenceChange)
      stopMotion()
    }
  }, [])

  return ref
}

function VisitCard({ id, icon, title, children }: { id?: string; icon: 'pin' | 'clock' | 'phone'; title: string; children: ReactNode }) {
  return (
    <article id={id} className="rounded-3xl border border-line bg-panel p-6 lg:p-8">
      <span className="mb-4 grid size-12 place-items-center rounded-full bg-mist text-evergreen"><Icon name={icon} /></span>
      <h3 className="font-display text-3xl leading-tight font-semibold">{title}</h3>
      {children}
    </article>
  )
}

function GuestBook() {
  return (
    <section id="guest-book" aria-labelledby="guest-book-title" className="border-b border-line bg-mist py-16 sm:py-20">
      <div className={wrapper} data-reveal>
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={`${kicker} mb-2 text-rust`}>Guest book</p>
            <h2 id="guest-book-title" className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-[4.25rem]">What people say</h2>
          </div>
          <p className="rounded-2xl border border-line bg-panel px-4 py-3 text-sm text-muted">Rated <strong className="text-ink">4.6 / 5</strong> from 76 Justdial reviews.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {guestReviews.map(({ guest, source, stars, quote }) => (
            <figure key={guest} className="flex flex-col rounded-3xl border border-line bg-panel p-6 lg:p-8">
              <span aria-hidden="true" className="mb-4 text-base tracking-widest text-rust">{'★'.repeat(stars)}</span>
              <blockquote className="mb-6 font-display text-2xl leading-snug font-medium">“{quote}”</blockquote>
              <figcaption className="mt-auto border-t border-line pt-4">
                <p className="text-base font-bold">{guest}</p>
                <p className="mt-1 text-sm text-muted">{source} · {stars} stars</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Brand() {
  return (
    <a href="#home" className="inline-flex min-h-12 shrink-0 items-center gap-3 text-cream" aria-label="Delhi39 home">
      <Photo file="logo.jpg" alt="" className="size-12 rounded-full object-cover [&>svg]:w-6 sm:size-14" eager />
      <span className="font-display text-[1.85rem] leading-none font-semibold tracking-[.015em]">Delhi<span className="text-gold">39</span></span>
    </a>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const contentRef = useSectionMotion()
  return (
    <div className="min-h-screen bg-cream text-ink">
      <a href="#content" className="sr-only z-50 bg-cream p-3 focus:not-sr-only focus:absolute focus:top-2 focus:left-2">Skip to content</a>
      <header id="home" className="relative z-10 bg-ink text-cream">
        <div className={`${wrapper} flex min-h-[82px] items-center justify-between gap-4`}>
          <Brand />
          <nav aria-label="Main navigation" className="hidden items-center rounded-full border border-gold/20 bg-evergreen p-1 md:flex">
            {navigation.map(({ title, href }) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-gold lg:px-5">{title}</a>
            ))}
          </nav>
          <a href="#visit" className={`${outlineButton} hidden md:inline-flex`}><Icon name="pin" className="size-4" /> Visit Us</a>
          <button type="button" aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-full border border-gold/60 text-gold md:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className={`${wrapper} border-t border-gold/20 py-2 md:hidden`} onKeyDown={(event) => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-navigation"]')?.focus() } }}>
          {[...navigation, { title: 'Visit Us', href: '#visit' }].map(({ title, href }) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center text-sm font-semibold hover:text-gold">{title}</a>)}
        </nav>
      </header>

      <main id="content" ref={contentRef}>
        <section aria-labelledby="hero-title" className="bg-ink pb-5 text-cream sm:pb-8">
          <div className={`${wrapper} grid gap-3 lg:grid-cols-[.9fr_1.1fr] lg:gap-4`}>
            <div className="flex min-w-0 flex-col justify-center rounded-[2rem] border border-gold/15 bg-evergreen px-6 py-9 sm:px-11 sm:py-14 lg:min-h-[530px] lg:px-12">
              <div className="motion-safe:animate-intro">
                <p className={`${kicker} mb-5 flex flex-wrap items-center gap-3 text-gold`}><span aria-hidden="true" className="size-2 rounded-full bg-gold" /> Bawana, Delhi</p>
                <h1 id="hero-title" className="font-display text-[clamp(3.3rem,8vw,7.4rem)] leading-[.87] font-semibold tracking-[-.035em]">A Taste<br />of <em className="font-medium text-gold">Delhi.</em></h1>
                <p className="mt-6 max-w-[340px] text-base leading-relaxed text-on-dark-muted sm:text-lg">Smoky tandoor, slow-simmered curries and bread made for tearing and sharing.</p>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <a href="#food" className={solidButton}>Explore Our Food <Icon name="arrow" className="size-[18px]" /></a>
                  <a href="#visit" className={outlineButton}><Icon name="pin" className="size-[17px]" /> Find Us</a>
                </div>
              </div>
            </div>
            <div className="relative isolate grid min-h-64 items-end overflow-hidden rounded-[2rem] bg-evergreen p-4 sm:min-h-80 sm:p-6 lg:min-h-full">
              <Photo file="hero.webp" alt="" eager className="absolute inset-0 -z-10 size-full object-cover object-center motion-safe:animate-hero-photo" />
              <a href="#visit" className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-gold/35 bg-ink px-4 text-sm font-semibold text-cream transition-colors hover:bg-evergreen"><Icon name="clock" className="size-4 text-gold" /> {visitFacts[0].label} · {visitFacts[0].value}</a>
            </div>
          </div>
        </section>

        <section id="food" aria-labelledby="food-title" className="bg-cream py-16 sm:py-[4.75rem]">
          <div className={wrapper} data-reveal>
            <div className="mb-8 grid items-end gap-4 md:grid-cols-2 md:gap-12">
              <div>
                <p className={`${kicker} mb-2 text-rust`}>From the kitchen</p>
                <h2 id="food-title" className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-[4.25rem]">Delhi Classics</h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-muted md:justify-self-end">From the heat of the tandoor to the comfort of a slow-cooked curry, explore the flavors that make Delhi’s table special.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr]">
              {dishes.map((dish, index) => (
                <article key={dish.number} className={`group overflow-hidden rounded-3xl border border-line bg-panel ${index === 0 ? 'sm:max-lg:col-span-2' : ''}`}>
                  <div className="relative h-56 overflow-hidden sm:h-64">
                    <Photo file={`${dish.photo}.webp`} alt={`Illustrative photo of ${dish.name.toLowerCase()}`} className="size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                    <span className="absolute top-4 left-4 grid size-10 place-items-center rounded-full bg-panel text-sm font-bold text-ink">{dish.number}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="mt-1 font-display text-[2rem] leading-tight font-semibold">{dish.name}</h3>
                    <p className="mt-2 text-base leading-relaxed text-muted">{dish.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-muted">Illustrative dishes and photography. Check the <a className="inline-flex min-h-11 items-center font-semibold text-rust underline underline-offset-4" href={listing}>Google listing</a> for current menu information.</p>
          </div>
        </section>

        <section id="story" aria-labelledby="story-title" className="bg-evergreen text-cream">
          <div className={`${wrapper} grid gap-4 py-14 md:grid-cols-[1.1fr_.9fr] md:py-20`} data-reveal>
            <div className="relative min-h-64 overflow-hidden rounded-3xl md:min-h-0">
              <Photo file="spices.webp" alt="Brass spice tray with dried chillies, cardamom and turmeric" className="absolute inset-0 size-full object-cover" />
            </div>
            <div className="rounded-3xl border border-gold/30 bg-ink px-6 py-9 sm:p-11 lg:p-16">
              <Ornament className="mb-5 text-gold" />
              <p className={`${kicker} mb-3 text-gold`}>The spirit of Delhi39</p>
              <h2 id="story-title" className="max-w-md font-display text-5xl leading-[.98] font-semibold tracking-tight lg:text-6xl">Delhi at the table</h2>
              <p className="mt-5 max-w-md text-base leading-relaxed">Delhi’s food is made for sharing: a basket of warm naan in the middle, something smoky from the tandoor and a curry worth going back for. That’s the kind of table we want you to pull up a chair to at Delhi39.</p>
              <a href="#visit" className={`${outlineButton} mt-6`}>Plan Your Visit <Icon name="arrow" className="size-[18px]" /></a>
            </div>
          </div>
        </section>

        <section id="pairings" aria-labelledby="pairings-title" className={`${wrapper} py-16 sm:py-20`}>
          <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16" data-reveal>
            <div>
              <Ornament className="mb-3 text-rust" />
              <p className={`${kicker} mb-2 text-rust`}>At the table</p>
              <h2 id="pairings-title" className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-[4.25rem]">How to build<br className="hidden lg:block" /> a shared meal</h2>
              <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">Three ideas for putting together a Delhi-style spread, from the first squeeze of lemon to the last piece of naan.</p>
            </div>
            <ol className="grid gap-3">
              {pairings.map((pairing, index) => (
                <li key={pairing.title} className="flex gap-4 rounded-2xl border border-line bg-panel p-4 sm:gap-6 sm:p-5">
                  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-mist font-display text-2xl font-bold text-rust">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-[1.75rem] leading-tight font-semibold">{pairing.title}</h3>
                    <p className="mt-1 text-base leading-relaxed text-muted">{pairing.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="gallery" aria-labelledby="gallery-title" className="bg-evergreen py-16 text-cream sm:py-20">
          <div className={wrapper} data-reveal>
            <div className="mb-8">
              <Ornament className="mb-3 text-gold" />
              <p className={`${kicker} mb-2 text-gold`}>Food gallery</p>
              <h2 id="gallery-title" className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-[4.25rem]">A closer look</h2>
            </div>
            <div className="grid gap-4 md:auto-rows-fr md:grid-cols-3">
              {gallery.map(({ file, alt, title }, index) => (
                <figure key={file} className={`group relative isolate flex min-h-48 items-end overflow-hidden rounded-3xl border border-gold/25 p-4 sm:min-h-56 ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                  <Photo file={file} alt={alt} className="absolute inset-0 -z-10 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
                  <figcaption className="rounded-full bg-ink px-4 py-2 text-sm font-semibold">{title}</figcaption>
                </figure>
              ))}
            </div>
            <p className="mt-4 text-sm text-on-dark-muted">Illustrative food photography.</p>
          </div>
        </section>

        <GuestBook />

        <section id="visit" aria-labelledby="visit-title" className={`${wrapper} py-16 sm:py-20`} data-reveal>
          <div className="mb-8">
            <p className={`${kicker} mb-2 text-rust`}>Plan your visit</p>
            <h2 id="visit-title" className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-[4.25rem]">Find Delhi39</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.05fr_1.15fr_.8fr]">
            <VisitCard icon="pin" title="Address">
              <address className="mt-3 text-base leading-relaxed text-muted not-italic">
                {addressLines.map((line) => <span key={line} className="block">{line}</span>)}
              </address>
              <a href={directions} className={`${detailLink} mt-2`}>Get directions <Icon name="arrow" className="size-4" /></a>
            </VisitCard>
            <VisitCard icon="clock" title="Hours">
              <dl className="mt-2 divide-y divide-line text-sm">
                {visitFacts.map(({ label, value }) => (
                  <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2">
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2 text-sm leading-relaxed text-muted">Timings can change on holidays — please call ahead.</p>
            </VisitCard>
            <VisitCard id="contact" icon="phone" title="Get in touch">
              <div className="mt-2 flex flex-col items-start">
                <a href={phoneHref} className={detailLink}>{phone}</a>
                <a href={whatsapp} className={`${detailLink} mt-1 rounded-full border border-rust px-5 transition-colors hover:bg-rust hover:text-cream`}>WhatsApp <Icon name="external" className="size-4" /></a>
              </div>
            </VisitCard>
          </div>
        </section>

        <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-mist py-16 sm:py-20">
          <div className={`${wrapper} grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16`} data-reveal>
            <div>
              <Ornament className="mb-3 text-rust" />
              <p className={`${kicker} mb-2 text-rust`}>Good to know</p>
              <h2 id="faq-title" className="font-display text-5xl leading-none font-semibold tracking-tight sm:text-[4.25rem]">Before you go</h2>
            </div>
            <div className="grid gap-3">
              {questions.map((item) => (
                <details key={item.title} className="group rounded-2xl border border-line bg-panel px-5">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 text-base font-bold marker:content-none [&::-webkit-details-marker]:hidden">
                    {item.title}<Icon name="down" className="text-rust transition-transform group-open:rotate-180" />
                  </summary>
                  <div className="pb-3">
                    <p className="text-base leading-relaxed text-muted">{item.answer}</p>
                    <a href={item.href} className={detailLink}>{item.link}<Icon name={item.href === listing ? 'external' : 'arrow'} className="size-4" /></a>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-gold/25 bg-ink text-cream">
        <div className={`${wrapper} flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-6`}>
          <Brand />
          <p className="text-sm text-on-dark-muted">© {new Date().getFullYear()} Delhi39 Restaurant</p>
          <nav aria-label="More on this page" className="flex flex-wrap gap-x-5">
            <a href="#pairings" className="inline-flex min-h-11 items-center text-sm font-semibold text-gold hover:underline">Meal Guide</a>
            <a href="#guest-book" className="inline-flex min-h-11 items-center text-sm font-semibold text-gold hover:underline">Guest Book</a>
            <a href="#faq" className="inline-flex min-h-11 items-center text-sm font-semibold text-gold hover:underline">FAQ</a>
          </nav>
          <a href={listing} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold hover:underline">Delhi39 on Google <Icon name="external" className="size-4" /></a>
        </div>
      </footer>
    </div>
  )
}

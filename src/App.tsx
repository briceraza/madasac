import { useState, type FormEvent, type ReactNode } from 'react'

const products = [
  { id: 'kraft-blanc', name: 'Sacs blancs à anses en ruban, en coton ou en nylon', category: 'BOUTIQUES & COMMERCES', description: 'Un sac en papier kraft blanc pour les boutiques et les commerces.', image: '/images/sac-boutiques.jpg', imageAlt: 'Sac de boutique blanc avec des poignées en ruban noir' },
  { id: 'emballages-alimentaires', name: 'Emballages alimentaires avec ou sans fenêtre', category: 'RESTAURATION & VENTE À EMPORTER', description: 'Un format pratique pour transporter vos commandes à emporter.', image: '/images/sacs-vente-a-emporter.jpg', imageAlt: 'Deux sacs en papier kraft brun sans poignées' },
  { id: 'personnalises', name: 'Sacs personnalisés', category: 'MARQUES & ÉVÉNEMENTS', description: 'Votre logo ou votre motif sur un sac pensé pour votre marque.', position: '100%' },
]

const advantages = [
  { icon: 'paper', title: 'Papier kraft', text: 'Une matière au caractère naturel, écologique et biodégradable' },
  { icon: 'box', title: 'Formats et grammages variés', text: 'Des sacs de qualité et fiables, adaptés à vos usages' },
  { icon: 'print', title: 'Personnalisation', text: 'Une impression à votre image' },
] as const

const links = [{ href: '#gamme', label: 'Nos sacs' }, { href: '#atelier', label: 'Savoir-faire' }, { href: '#devis', label: 'Contact' }]
const primaryButton = 'inline-flex min-h-12 items-center justify-center gap-3 bg-leaf px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-leaf-hover focus-visible:outline-leaf'

function Icon({ name, size = 22 }: { name: 'bag' | 'arrow' | 'diagonal' | 'paper' | 'box' | 'print' | 'menu' | 'close'; size?: number }) {
  const paths: Record<typeof name, ReactNode> = {
    bag: <><path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></>,
    arrow: <path d="M3.5 12h16m-6-6 6 6-6 6"/>,
    diagonal: <path d="M6 18 18 6M7 6h11v11"/>,
    paper: <><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7"/></>,
    box: <><path d="m12 3 9 5v8l-9 5-9-5V8l9-5Zm0 9 9-4m-9 4L3 8m9 4v9M7.5 5.5l9 4.5"/></>,
    print: <><path d="m14 6 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Zm8 0h8"/></>,
    menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
    close: <path d="m6 6 12 12M6 18 18 6"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function Brand() {
  const [logoFailed, setLogoFailed] = useState(false)
  return <a href="#accueil" className="inline-flex min-h-11 shrink-0 items-center" aria-label="MADA SAC, accueil">
    {logoFailed ? <span className="text-xl font-bold text-leaf">MADA SAC</span> : <img src="/images/mada-sac-logo.webp" alt="MADA SAC" width={560} height={370} className="h-auto w-[102px] mix-blend-multiply sm:w-[112px]" onError={() => setLogoFailed(true)}/>}
  </a>
}

function Picture({ type, product }: { type: 'hero' | 'product'; product?: typeof products[number] }) {
  const [failed, setFailed] = useState(false)
  const hero = type === 'hero'
  return <div className={`relative isolate overflow-hidden bg-sage ${hero ? 'min-h-[280px] md:min-h-full' : 'aspect-[1.22]'}`}>
    {failed ? <div className="absolute inset-0 grid place-items-center text-leaf"><Icon name="bag" size={85}/><span className="sr-only">{product?.name ?? 'Sacs en papier kraft'}</span></div> :
      <img
        src={hero ? '/images/kraft-hero.png' : product?.image ?? '/images/kraft-collection.png'}
        alt={hero ? 'Trois sacs en papier kraft naturel de tailles différentes' : product?.imageAlt ?? product?.name ?? ''}
        className={`absolute inset-0 size-full object-cover ${hero ? 'object-[center_55%]' : product?.image ? 'object-bottom' : ''}`}
        style={hero || product?.image ? undefined : { objectFit: 'cover', width: '300%', maxWidth: 'none', left: product?.position === '50%' ? '-100%' : product?.position === '100%' ? '-200%' : 0, objectPosition: 'center' }}
        onError={() => setFailed(true)}
      />}
  </div>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [product, setProduct] = useState('')
  const [brief, setBrief] = useState('')

  function prepareQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setBrief(`Demande de devis — MADA SAC\n\nEntreprise : ${data.get('company')}\nE-mail : ${data.get('email')}\nType de sac : ${products.find((item) => item.id === product)?.name ?? 'À définir'}\nQuantité souhaitée : ${data.get('quantity')}\n\nDétails du projet :\n${data.get('details') || 'À préciser'}`)
  }

  return (
    <div id="accueil" className="min-h-screen bg-canvas text-ink">
      <header className="relative z-10 border-b border-stem bg-canvas">
        <div className="mx-auto flex h-[84px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-[5.55%]">
          <Brand/>
          <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
            {links.map(({ href, label }) => <a className="inline-flex min-h-11 items-center text-sm font-semibold hover:text-leaf" href={href} key={href}>{label}</a>)}
          </nav>
          <a className={`${primaryButton} hidden sm:inline-flex`} href="#devis">Demander un devis <Icon name="diagonal" size={16}/></a>
          <button className="grid size-11 cursor-pointer place-items-center md:hidden" aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'} aria-expanded={menuOpen} aria-controls="menu-mobile" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'}/></button>
        </div>
        {menuOpen && <nav id="menu-mobile" aria-label="Navigation mobile" className="absolute inset-x-0 top-full grid border-b border-stem bg-canvas px-5 py-2 shadow-sm md:hidden">
          {links.map(({ href, label }) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center text-sm font-semibold">{label}</a>)}
        </nav>}
      </header>

      <main>
        <section aria-labelledby="hero-title" className="mx-auto grid max-w-[1600px] md:grid-cols-[46%_54%]">
          <div className="flex items-center bg-sage px-5 py-14 sm:px-10 md:py-[61px] lg:pl-[12%] xl:py-[72px]">
            <div>
              <p className="mb-6 flex items-center gap-2.5 text-xs font-bold tracking-[.19em] text-leaf"><span className="h-px w-6 bg-current"/> FABRICANT DE SACS KRAFT</p>
              <h1 id="hero-title" className="font-display text-[clamp(3.6rem,5.9vw,6.05rem)] leading-[.91] tracking-[-.055em] text-forest">Le kraft,<br/><em className="font-normal text-leaf">par nature.</em></h1>
              <p className="mt-6 max-w-[360px] text-base leading-7 text-fern">Des sacs en papier kraft pour les professionnels. Du sac de boutique au modèle imprimé, trouvez le format qui vous ressemble.</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <a className={primaryButton} href="#gamme">Découvrir nos sacs <Icon name="arrow" size={19}/></a>
                <a className="inline-flex min-h-12 items-center gap-2 text-sm font-bold underline decoration-leaf underline-offset-5 hover:text-leaf" href="#devis">Demander un devis</a>
              </div>
            </div>
          </div>
          <Picture type="hero"/>
        </section>

        <section aria-label="Nos points forts" className="border-y border-stem bg-mist">
          <div className="mx-auto grid max-w-[1440px] px-5 sm:grid-cols-3 sm:px-10 lg:px-[5.55%]">
            {advantages.map(({ icon, title, text }) => <div key={icon} className="flex items-center gap-4 border-b border-stem py-4 last:border-b-0 sm:justify-center sm:border-r sm:border-b-0 sm:px-3 sm:py-6 sm:last:border-r-0">
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-stem bg-sage text-leaf"><Icon name={icon} size={20}/></span>
              <div><h2 className="text-sm font-bold">{title}</h2><p className="mt-0.5 text-sm text-fern">{text}</p></div>
            </div>)}
          </div>
        </section>

        <section id="gamme" aria-labelledby="collection-title" className="mx-auto max-w-[1440px] scroll-mt-5 px-5 pt-14 pb-16 sm:px-10 lg:px-[5.55%] lg:pt-[64px] lg:pb-24">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[.18em] text-leaf"><span className="h-px w-5 bg-current"/> LA COLLECTION</p>
              <h2 id="collection-title" className="font-display text-[clamp(2.8rem,4.6vw,4.5rem)] leading-none tracking-[-.05em]">Notre gamme de sacs</h2>
            </div>
            <p className="max-w-[270px] text-sm leading-6 text-fern">Trois familles de sacs pour emballer vos produits et mettre votre marque en valeur.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            {products.map((item) => <article key={item.id} className="flex min-w-0 flex-col border border-stem bg-white">
              <Picture type="product" product={item}/>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold tracking-[.1em] text-leaf">{item.category}</p>
                <h3 className="mt-1.5 font-display text-[clamp(1.6rem,2.7vw,2.35rem)] leading-none tracking-[-.035em]">{item.name}</h3>
                <p className="mt-2 mb-3 text-sm leading-6 text-fern">{item.description}</p>
                <a href="#devis" onClick={() => { setProduct(item.id); setBrief('') }} className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 border-t border-stem pt-1 text-sm font-bold hover:text-leaf" aria-label={`Préparer un devis : ${item.name}`}>Choisir ce modèle <Icon name="diagonal" size={17}/></a>
              </div>
            </article>)}
          </div>
        </section>

        <section id="atelier" className="scroll-mt-5 bg-forest text-canvas">
          <div className="mx-auto grid max-w-[1440px] gap-7 px-5 py-14 sm:px-10 md:grid-cols-2 lg:px-[5.55%] lg:py-20">
            <div><p className="mb-3 text-xs font-bold tracking-[.16em] text-shoot">NOTRE SAVOIR-FAIRE</p><h2 className="font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-[.96] tracking-[-.045em]">Du papier au sac.</h2></div>
            <div className="self-center"><p className="max-w-[470px] leading-7">Un sac se choisit selon ce qu’il doit contenir et la façon dont il sera porté. Format, type de poignée, impression : décrivez votre usage pour préciser les caractéristiques de votre sac kraft.</p><a className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-shoot underline underline-offset-4" href="#devis">Préparer mon projet <Icon name="arrow" size={17}/></a></div>
          </div>
        </section>

        <section id="devis" className="mx-auto grid max-w-[1440px] scroll-mt-5 gap-8 px-5 py-14 sm:px-10 md:grid-cols-[1fr_1.25fr] lg:px-[5.55%] lg:py-20">
          <div>
            <p className="mb-3 text-xs font-bold tracking-[.16em] text-leaf">VOTRE PROJET</p>
            <h2 className="font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-none tracking-[-.045em]">Préparer un devis</h2>
            <p id="quote-note" className="mt-4 max-w-sm leading-7 text-fern">Précisez votre besoin et téléchargez le récapitulatif. Ce formulaire ne transmet ni ne conserve vos informations.</p>
            <div className="mt-6 max-w-sm">
              <h3 className="text-sm font-bold text-forest">Contacter MADA SAC</h3>
              <ContactLinks/>
            </div>
          </div>
          <form onSubmit={prepareQuote} onChange={() => setBrief('')} aria-describedby="quote-note" className="grid gap-4 border border-stem bg-mist p-5 sm:grid-cols-2 sm:p-7">
            <Field label="Entreprise"><input className={inputStyle} name="company" required autoComplete="organization"/></Field>
            <Field label="E-mail professionnel"><input className={inputStyle} name="email" type="email" required autoComplete="email"/></Field>
            <Field label="Type de sac"><select className={inputStyle} name="product" value={product} onChange={(event) => setProduct(event.target.value)}><option value="">À définir</option>{products.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></Field>
            <Field label="Quantité souhaitée"><input className={inputStyle} name="quantity" type="number" min={1} step={1} required/></Field>
            <Field label="Détails du projet (facultatif)" wide><textarea className={inputStyle} name="details" rows={3} placeholder="Dimensions, impression, délais…"/></Field>
            <div className="sm:col-span-2"><button type="submit" className={`${primaryButton} cursor-pointer`}>Générer mon récapitulatif <Icon name="arrow" size={18}/></button></div>
            {brief && <div className="grid gap-3 border-t border-stem pt-4 sm:col-span-2">
              <p role="status" className="text-sm font-bold">Votre récapitulatif est prêt. Rien n’a été envoyé.</p>
              <pre className="text-sm whitespace-pre-wrap wrap-break-word">{brief}</pre>
              <a className="inline-flex min-h-11 items-center text-sm font-bold text-leaf underline underline-offset-4" download="demande-de-devis-mada-sac.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(brief)}`}>Télécharger le récapitulatif</a>
            </div>}
          </form>
        </section>
      </main>

      <footer className="border-t border-stem bg-mist">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5 sm:px-10 lg:px-[5.55%]">
          <Brand/>
          <ContactLinks compact/>
          <a className="inline-flex min-h-11 items-center gap-2 text-sm font-bold hover:text-leaf" href="#accueil">Retour en haut <Icon name="diagonal" size={16}/></a>
        </div>
      </footer>
    </div>
  )
}

const contacts = [
  { label: 'Téléphone', value: '+261 34 60 037 90', href: 'tel:+261346003790' },
  { label: 'WhatsApp', value: '+261 32 44 075 90', href: 'https://wa.me/261324407590' },
  { label: 'Facebook', value: 'MADA SAC', href: 'https://www.facebook.com/profile.php?id=100066518087698' },
  { label: 'E-mail', value: 'dircommadasac@yahoo.com', href: 'mailto:dircommadasac@yahoo.com' },
]

function ContactLinks({ compact = false }: { compact?: boolean }) {
  return <ul className={compact ? 'flex flex-wrap items-center gap-x-5' : 'mt-2 border-t border-stem'}>
    {contacts.map(({ label, value, href }) => <li key={label} className={compact ? '' : 'border-b border-stem'}>
      <a href={href} aria-label={`${label} : ${value}`} className={compact
        ? 'inline-flex min-h-11 items-center text-sm font-bold text-leaf underline underline-offset-4 hover:text-leaf-hover'
        : 'grid min-h-11 grid-cols-[4.75rem_minmax(0,1fr)_auto] items-center gap-2 py-2 text-sm text-leaf hover:text-leaf-hover'}>
        {compact ? (label === 'Téléphone' ? value : label) : <>
          <span className="font-bold">{label}</span>
          <span className="wrap-anywhere underline underline-offset-4">{value}</span>
          <Icon name={href.startsWith('https:') ? 'diagonal' : 'arrow'} size={16}/>
        </>}
      </a>
    </li>)}
  </ul>
}

const inputStyle = 'min-h-11 w-full border border-[#72876c] bg-canvas px-3 py-2 text-base text-ink placeholder:text-fern'

function Field({ label, children, wide }: { label: string; children: ReactNode; wide?: boolean }) {
  return <label className={`grid min-w-0 content-start gap-1.5 text-sm font-semibold ${wide ? 'sm:col-span-2' : ''}`}>{label}{children}</label>
}

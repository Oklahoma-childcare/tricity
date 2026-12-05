import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Link, Outlet, RouterProvider, createRootRoute, createRoute, createRouter, useRouterState } from '@tanstack/react-router';
import {
  ArrowRight, ArrowUpRight, BookOpen, Check, ChevronDown,
  Clock3, ExternalLink, Facebook, Footprints, Heart, Mail, MapPin, Menu, MoonStar,
  Phone, Shapes, ShieldCheck, Sparkles, Star, X
} from 'lucide-react';
import business from '../content/EDIT-ME-business.json';
import visibility from '../content/EDIT-ME-visibility.json';
import programs from '../content/EDIT-ME-programs.json';
import faqs from '../content/EDIT-ME-faqs.json';
import '../content/EDIT-ME-theme.css';
import './styles.css';

type Program = (typeof programs)[number];
type IconName = keyof typeof icons;
const icons = { moon: MoonStar, footprints: Footprints, shapes: Shapes, book: BookOpen } as const;
const navItems = [
  { to: '/', label: 'Home' },
  { to: '/programs', label: 'Age groups' },
  { to: '/our-center', label: 'Our center' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact', label: 'Contact' }
] as const;

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | ${business.name}`;
    const tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (tag) tag.content = description;
  }, [title, description]);
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`logoLockup ${light ? 'logoLight' : ''}`} aria-label={business.name}>
      <img className="logoImage" src="/tri-city-logo.webp" alt={`${business.name} logo`} />
    </span>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => setOpen(false), [pathname]);
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="topStrip"><span className="topStripDot" /> A little place with big possibilities <span className="stripSep">✳</span> Newcastle, Oklahoma</div>
      <header className="siteHeader">
        <div className="container headerInner">
          <Link to="/" className="logoLink" aria-label="Tri-City home"><Logo /></Link>
          <nav className="desktopNav" aria-label="Main navigation">
            {navItems.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{item.label}</Link>)}
          </nav>
          <div className="headerActions">
            <a className="headerCall" href={`tel:${business.phoneE164}`}><Phone size={15} aria-hidden="true" /> <span>Call us</span></a>
            <button className="menuButton" type="button" onClick={() => setOpen(v => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation">
              {open ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" className={`mobileNav ${open ? 'isOpen' : ''}`} aria-label="Mobile navigation" hidden={!open}>
          {navItems.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)} activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>{item.label}<ArrowUpRight size={17}/></Link>)}
          <a href={`tel:${business.phoneE164}`} className="mobileCall" onClick={() => setOpen(false)}>Call {business.phoneDisplay}<Phone size={17}/></a>
        </nav>
      </header>
    </>
  );
}

function Footer() {
  return <footer className="siteFooter">
    <div className="container footerTop">
      <div className="footerIntro"><Link to="/" className="footerLogoLink"><Logo light /></Link><p>A starting point for families looking for childcare information in Newcastle, Oklahoma.</p><div className="footerStamp">Little things matter. <span>✳</span></div></div>
      <div className="footerColumn"><h3>Take a look</h3>{navItems.map(item => <Link to={item.to} key={item.to}>{item.label}</Link>)}</div>
      <div className="footerColumn"><h3>Find us</h3><p>{business.street}<br />{business.city}, {business.state} {business.zip}</p><a href={`tel:${business.phoneE164}`}>{business.phoneDisplay}</a>{visibility.showEmail && business.emailCandidate && <a href={`mailto:${business.emailCandidate}`}><Mail size={13}/>{business.emailCandidate}</a>}{visibility.showFacebook && business.facebookCandidate && <a href={business.facebookCandidate} target="_blank" rel="noopener noreferrer"><Facebook size={13}/>Facebook page</a>}{visibility.showOfficialLicensingLink && <a href={business.officialProviderURL} target="_blank" rel="noopener noreferrer">State licensing record <ArrowUpRight size={13}/></a>}</div>
      <div className="footerSmiley" aria-hidden="true"><svg viewBox="0 0 130 130" fill="none"><circle cx="65" cy="65" r="53" stroke="currentColor" strokeWidth="2.3" strokeDasharray="5 10"/><path d="M42 54v8m46-8v8M40 78c13 20 37 20 50 0" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><circle cx="65" cy="13" r="6" fill="#f09f91"/></svg></div>
    </div>
    <div className="container footerBottom"><span>© {new Date().getFullYear()} {business.name}.</span><span>Information based on public state records. Please confirm details directly before making decisions.</span></div>
  </footer>;
}

function Layout() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [pathname]);
  return <><Header/><main id="main"><Outlet/></main><Footer/></>;
}

function HeroArt() {
  return <div className="heroArt" role="img" aria-label="Playful Tri-City design inspired by the center logo with colorful stars and cheerful shapes">
    <span className="artTopNote">learn • play • shine <span>★</span></span>
    <div className="heroArtDots" aria-hidden="true" />
    <span className="heroBubble bubbleBlue" aria-hidden="true" />
    <span className="heroBubble bubbleYellow" aria-hidden="true" />
    <span className="heroBubble bubbleRed" aria-hidden="true" />
    <span className="heroStar heroStarRed" aria-hidden="true">★</span>
    <span className="heroStar heroStarBlue" aria-hidden="true">★</span>
    <span className="heroStar heroStarYellow" aria-hidden="true">★</span>
    <div className="heroLogoPanel">
      <img src="/tri-city-logo.webp" alt="Tri-City Child Development Center logo" className="heroLogoImage" />
      <div className="heroKidsRow" aria-hidden="true">
        <span className="kidShape kidBlue" />
        <span className="kidShape kidRed" />
        <span className="kidShape kidYellow" />
      </div>
    </div>
    <div className="artSideNote" aria-hidden="true">bright days<br/>start here</div>
  </div>;
}

function SectionKicker({ children }: { children: React.ReactNode }) { return <span className="sectionKicker"><span aria-hidden="true">✳</span>{children}</span>; }
function TextArrow({ children }: { children: React.ReactNode }) { return <span className="textArrow">{children}<ArrowUpRight size={18} aria-hidden="true"/></span>; }
function ProgramIcon({ program }: { program: Program }) {
  const Icon = icons[program.icon as IconName];
  return <span className="programIcon" aria-hidden="true"><Icon size={35} strokeWidth={1.7}/></span>;
}
function ProgramCard({ program }: { program: Program }) {
  return <article className={`programCard color-${program.color}`}><div className="programCardTop"><span>{program.number} / 04</span><ProgramIcon program={program}/></div><div><span className="programAge">{program.age}</span><h3>{program.title}</h3><p>{program.description}</p></div></article>;
}
function BottomCta({ title = 'Have a question? We’d love to point you in the right direction.' }: { title?: string }) {
  return <section className="ctaSection"><div className="container ctaInner"><div className="ctaSwirl" aria-hidden="true">✳</div><div><SectionKicker>Let’s connect</SectionKicker><h2>{title}</h2><p>Call the center to confirm current details, ask about openings, or find out what comes next.</p></div><a className="button buttonButter" href={`tel:${business.phoneE164}`}>Call {business.phoneDisplay}<ArrowUpRight size={19}/></a></div></section>;
}
function StateSourceLink() { return <a href={business.officialProviderURL} target="_blank" rel="noopener noreferrer" className="inlineSource">View official state listing <ExternalLink size={15}/></a>; }

function Home() {
  usePageMeta('Home', 'Explore Tri-City Child Development Center in Newcastle, Oklahoma. State-listed care for infants through school-age children.');
  return <>
    <section className="heroSection"><div className="container heroGrid"><div className="heroCopy"><span className="eyebrowPill"><span>✺</span> Little minds. Big beginnings.</span><h1>Every little<br/>thing is a <em>big</em><br/>beginning<span className="headingDot">.</span></h1><p>Explore childcare options for the little years that matter so much. Get to know Tri-City Child Development Center in Newcastle, Oklahoma.</p><div className="heroButtons"><Link to="/programs" className="button buttonPlum">Explore age groups <ArrowUpRight size={19}/></Link><Link to="/our-center" className="subtleLink"><TextArrow>Get to know us</TextArrow></Link></div><div className="heroScribble"><svg viewBox="0 0 110 34" aria-hidden="true"><path d="M4 16c18 15 24-15 39-8s12 24 31 8 22-3 31 3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg><span>Take a little look around!</span></div></div><HeroArt/></div></section>
    <section className="factRibbon" aria-label="Key information"><div className="container factGrid"><div className="fact"><span className="factShape factShapePeach"><Star size={20}/></span><div><strong>{visibility.showQualityLevel ? `${business.stateQualityLevel}-star` : 'Oklahoma'}</strong><span>{visibility.showQualityLevel ? 'State quality level' : 'Licensed in the state'}</span></div></div><div className="fact"><span className="factShape factShapeLilac"><Heart size={21}/></span><div><strong>Infants & up</strong><span>Through school-age</span></div></div><div className="fact"><span className="factShape factShapeLime"><Sparkles size={21}/></span><div><strong>Year-round</strong><span>State-listed care</span></div></div><div className="fact"><span className="factShape factShapeButter"><Clock3 size={21}/></span><div><strong>{visibility.showHours ? 'Mon – Fri' : 'Call to ask'}</strong><span>{visibility.showHours ? '6:00 AM – 6:00 PM*' : 'Current hours'}</span></div></div></div><div className="container ribbonCaveat">{visibility.showHours ? '*State-listed hours; please call to confirm. ' : ''}State quality level is not a customer review score.</div></section>
    <section className="homePrograms sectionSpacing"><div className="container"><div className="sectionHeader"><div><SectionKicker>Growing, every day</SectionKicker><h2>Different stages.<br/><em>Endless possibilities.</em></h2></div><div className="sectionHeaderAside"><p>Every age brings something new. Explore the age groups listed for Tri-City and find the questions to ask about care.</p><Link to="/programs" className="underlinedLink"><TextArrow>See all age groups</TextArrow></Link></div></div><div className="programGrid">{programs.map(program=><ProgramCard key={program.id} program={program}/>)}</div><p className="contentCaveat">Age ranges come from Oklahoma Human Services. Program descriptions are general, not verified details of the center's curriculum.</p></div></section>
    <section className="twoColumnFeature"><div className="container featureGrid">{visibility.showCapacity && <div className="featureVisual"><span className="featureLabel">a note for families ↘</span><div className="featureBigNumber">{business.capacity}<span>✳</span></div><span className="featureNumberCaption">Licensed capacity</span><div className="featureVisualFoot">Not a count of available spaces.</div></div>}<div className="featureCopy"><SectionKicker>Getting to know Tri-City</SectionKicker><h2>Closer to home.<br/><em>Closer to answers.</em></h2><p>Tri-City Child Development Center is listed by Oklahoma Human Services as a child care center in Newcastle. The state record is a helpful place to begin learning about ages accepted, hours, and licensing.</p><p>For current openings, tuition, and a first visit, the next step is a conversation with the center.</p><Link to="/our-center" className="button buttonOutline">Learn about the center <ArrowUpRight size={18}/></Link></div></div></section>
    <section className="questionSpotlight sectionSpacing"><div className="container questionSpotlightInner"><div><SectionKicker>Curious minds ask questions</SectionKicker><h2>Wondering about<br/><em>the details?</em></h2></div><div className="questionRows"><Link to="/faqs"><span>What ages are accepted?</span><ArrowUpRight/></Link><Link to="/faqs"><span>Are child care subsidies accepted?</span><ArrowUpRight/></Link><Link to="/contact"><span>How do I ask about availability?</span><ArrowUpRight/></Link></div></div></section>
    <BottomCta/>
  </>;
}

function PageHero({ label, title, italic, intro, variant = 'peach' }: {label: string;title: string;italic: string;intro: string;variant?:'peach'|'lavender'|'lime'|'butter'}) {
  return <section className={`pageHero hero-${variant}`}><div className="container pageHeroInner"><div><SectionKicker>{label}</SectionKicker><h1>{title}<br/><em>{italic}</em></h1><p>{intro}</p></div><div className="pageHeroDoodle" aria-hidden="true"><span className="doodleCircle">◡</span><span className="doodleStar">✳</span><span className="doodleMini">hello!</span></div></div></section>;
}
function Programs() {
  usePageMeta('Age groups', 'See the age groups Tri-City Child Development Center is listed as accepting, from infants to school-age children.');
  return <><PageHero label="Ages & stages" title="A little different" italic="at every age." intro="From first steps to bigger adventures, here's who the Oklahoma state listing says the center accepts." variant="lavender"/><section className="sectionSpacing"><div className="container"><div className="programGrid programPageGrid">{programs.map(p=><ProgramCard key={p.id} program={p}/>)}</div><div className="pageNote"><ShieldCheck size={24}/><div><h3>About these age groups</h3><p>These are the age categories in the Oklahoma Human Services listing for license {business.licenseNumber}. The center's current classroom schedules, staffing, educational approach, and enrollment spaces should be confirmed directly.</p><StateSourceLink/></div></div></div></section><section className="smallInfoBand"><div className="container infoBandGrid"><div><SectionKicker>One more thing</SectionKicker><h2>Ask the questions that<br/><em>matter to your family.</em></h2></div><ul><li><Check size={17}/>Current openings for your child's age</li><li><Check size={17}/>Daily routines and classroom activities</li><li><Check size={17}/>Tuition, subsidy steps, and payment details</li><li><Check size={17}/>School-age care and transportation, if relevant</li></ul></div></section><BottomCta title="A good next step? A simple hello."/></>;
}
function OurCenter() {
  usePageMeta('Our center', 'Get reliable, public-information basics about Tri-City Child Development Center in Newcastle, Oklahoma.');
  return <><PageHero label="Meet Tri-City" title="A part of" italic="Newcastle." intro="The place, the basics, and a few helpful things to know before choosing childcare." variant="lime"/><section className="sectionSpacing"><div className="container aboutGrid"><div className="aboutLead"><SectionKicker>The story so far</SectionKicker><h2>A place to start <em>looking closer.</em></h2><p>Tri-City Child Development Center appears in the Oklahoma Human Services Child Care Locator under license {business.licenseNumber}. Families can explore the official record for ages accepted, hours, state quality level, and licensing visits.</p><p>We're sharing verified directory information here rather than guessing about the day-to-day experience. The center itself is the best source for current details.</p>{visibility.showDirector && business.directorCandidate && <p><strong>Director:</strong> {business.directorCandidate}</p>}<StateSourceLink/></div><div className="aboutDetails"><div className="aboutFact"><span>01</span><div><h3>At the heart of Newcastle</h3><p>{business.street}, {business.city}, {business.state} {business.zip}</p></div><MapPin size={24}/></div><div className="aboutFact"><span>02</span><div><h3>State-listed quality level</h3><p>{business.stateQualityLevel}-star level in Oklahoma's Child Care Locator</p></div><Star size={24}/></div><div className="aboutFact"><span>03</span><div><h3>Care across the early years</h3><p>Infant, toddler, preschool, and school-age groups accepted</p></div><Heart size={24}/></div><div className="aboutFact"><span>04</span><div><h3>Year-round and subsidy listed</h3><p>Both appear in the public state record</p></div><Sparkles size={24}/></div></div></div></section><section className="paperNoteSection"><div className="container paperNoteGrid"><div className="paperNoteArt" aria-hidden="true"><div className="largeFlower">✿</div><div className="abstractStroke">◡◡</div><span>little things<br/>add up ✳</span></div><div><SectionKicker>A thoughtful note</SectionKicker><h2>The important things are worth <em>asking about.</em></h2><p>Childcare decisions are personal. A phone call or visit can help you understand the center's current policies, people, classroom routines, and whether its care matches what your family needs.</p><Link to="/faqs" className="underlinedLink"><TextArrow>Questions families ask</TextArrow></Link></div></div></section><BottomCta/></>;
}
function FAQs() {
  usePageMeta('FAQs', 'Answers to common questions about Tri-City Child Development Center using verified Oklahoma childcare listings.');
  return <><PageHero label="The good questions" title="A little curious?" italic="We get it." intro="The answers we can support from public records, plus what you'll want to confirm with the center." variant="butter"/><section className="sectionSpacing"><div className="container faqLayout"><aside className="faqAside"><span className="faqIllustration" aria-hidden="true">?</span><h2>Questions are a <em>good thing.</em></h2><p>We've kept these answers grounded in the state listing. For anything that can change, please check directly.</p><a className="button buttonOutline" href={`tel:${business.phoneE164}`}>Call the center <Phone size={17}/></a></aside><div className="faqList">{faqs.map((f,i)=><details key={f.question} className="faqItem"><summary><span className="faqNumber">{String(i+1).padStart(2,'0')}</span><span>{f.question}</span><ChevronDown size={21} className="faqChevron"/></summary><div className="faqAnswer"><p>{f.answer}</p>{i===7&&<StateSourceLink/>}</div></details>)}</div></div></section><BottomCta title="Need an answer that's more personal?"/></>;
}
function Contact() {
  usePageMeta('Contact', 'Call or find Tri-City Child Development Center at 13 N Highway 76, Newcastle, Oklahoma 73065.');
  return <><PageHero label="Say hello" title="Every great start" italic="begins with hello." intro="Give the center a call, find the location, or check the official licensing details before visiting." variant="peach"/><section className="sectionSpacing"><div className="container contactGrid"><div className="contactMain"><SectionKicker>Reach out</SectionKicker><h2>Let's get you <em>connected.</em></h2><a href={`tel:${business.phoneE164}`} className="contactBigLink"><span>Give us a call</span><strong>{business.phoneDisplay}</strong><ArrowUpRight size={27}/></a><a href={business.googleMapsURL} target="_blank" rel="noopener noreferrer" className="contactBigLink"><span>Find the center</span><strong>{business.street}<br/>{business.city}, {business.state} {business.zip}</strong><ArrowUpRight size={27}/></a>{visibility.showEmail && business.emailCandidate && <a href={`mailto:${business.emailCandidate}`} className="contactBigLink"><span>Send an email</span><strong>{business.emailCandidate}</strong><Mail size={27}/></a>}<div className="contactHint">For tuition, enrollment, tours, transport, or special arrangements, please ask the center directly.</div></div><div className="contactSide"><div className="hoursCard"><span className="hoursIcon"><Clock3 size={30}/></span><h3>State-listed hours</h3><div className="hoursRow"><span>Monday – Friday</span><strong>{business.weekdayHours}</strong></div><div className="hoursRow"><span>Saturday & Sunday</span><strong>{business.weekendHours}</strong></div><p>{business.hoursCaveat}</p></div><div className="officialCard"><ShieldCheck size={26}/><div><h3>State licensing information</h3><p>License {business.licenseNumber}. Check the official listing for state-reported details and monitoring history.</p><StateSourceLink/></div></div></div></div></section><div className="contactMapCallout"><div className="container mapCalloutInner"><MapPin size={24}/><span>{business.street}, {business.city}, {business.state} {business.zip}</span><a href={business.googleMapsURL} target="_blank" rel="noopener noreferrer">Open directions <ArrowUpRight size={17}/></a></div></div></>;
}

const rootRoute = createRootRoute({ component: Layout });
const indexRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home });
const programsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/programs', component: Programs });
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/our-center', component: OurCenter });
const faqsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/faqs', component: FAQs });
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: '/contact', component: Contact });
const routeTree = rootRoute.addChildren([indexRoute, programsRoute, aboutRoute, faqsRoute, contactRoute]);
const router = createRouter({ routeTree, defaultPreload: 'intent', defaultNotFoundComponent: () => <section className="notFound"><h1>Oops! Wrong turn.</h1><p>We couldn't find that page.</p><Link to="/" className="button buttonPlum">Go home <ArrowRight size={18}/></Link></section> });
declare module '@tanstack/react-router' { interface Register { router: typeof router } }

createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router}/></React.StrictMode>);

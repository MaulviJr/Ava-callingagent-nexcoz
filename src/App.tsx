import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock3,
  FileText,
  Link,
  MessageSquare,
  Phone,
  Play,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/16029699553?text=Hi%20Nexcoz%2C%20I%27d%20like%20to%20try%20Ava%20for%203%20days.%20Please%20help.';
const INSTAGRAM_LINK = 'https://www.instagram.com/nexcoz.tech';

const NEXCOZ_LINK = 'https://nexcoz.tech';

const features = [
  {
    icon: <MessageSquare size={22} />,
    feature: 'Has a real back-and-forth conversation, not a scripted phone tree',
    benefit: 'Callers get answered like a person picked up, not routed through menus.',
  },
  {
    icon: <Clock3 size={22} />,
    feature: 'Looks up your hours, pricing, and policies live on every call',
    benefit: 'She never invents an answer. Customers always get what is actually true.',
  },
  {
    icon: <Calendar size={22} />,
    feature: 'Checks real-time availability before offering a time slot',
    benefit: 'No double-bookings and no offering times that do not exist.',
  },
  {
    icon: <UserCheck size={22} />,
    feature: 'Books the appointment and reads back a confirmation code',
    benefit: 'Customers leave the call with proof it is booked.',
  },
  {
    icon: <ShieldAlert size={22} />,
    feature: 'Hands off sensitive issues to a real person when needed',
    benefit: 'Complaints and edge cases never get mishandled by AI.',
  },
  {
    icon: <FileText size={22} />,
    feature: 'Logs every call with an AI-generated summary in a private dashboard',
    benefit: 'You get full visibility without relying on memory or sticky notes.',
  },
];

const faqs = [
  {
    q: 'Will Ava sound robotic?',
    a: 'No — she holds a real conversation, not a scripted menu. Watch the demo above.',
  },
  {
    q: "What if a customer asks something Ava doesn't know?",
    a: "She never guesses. She looks up your real business info live, and if she genuinely can't resolve something, she takes the customer's name and number and logs it for you to follow up — instead of making something up.",
  },
  {
    q: 'What if two customers call at the same time, or someone tries to book an already-taken slot?',
    a: 'Every time slot is checked against real, live calendar data before it is ever offered, so double-booking is not possible, even during busy hours.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most agents are live within 48 hours.',
  },
  {
    q: 'What does it cost?',
    a: 'Message us for pricing — every setup is quick to configure for your specific business.',
  },
  {
    q: 'Is there a trial?',
    a: 'Yes — three days, free, no commitment. See below.',
  },
  {
    q: "Is my business's data shared with anyone else?",
    a: 'No. Every business is fully isolated — nothing crosses over between clients, ever.',
  },
];

function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.section-animate');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-white/10 last:border-b-0">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-4 py-5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
      >
        <span className="text-base md:text-lg font-semibold text-white leading-snug">{q}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-white/50 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div className={`accordion-content ${open ? 'open' : ''}`}>
        <p className="pb-5 text-white/60 text-base leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function App() {
  useScrollReveal();

  const demoRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      const heroBottom = heroRef.current.getBoundingClientRect().bottom;
      setShowSticky(heroBottom < 0);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="overflow-x-hidden">
      <section
        ref={heroRef}
        style={{ backgroundColor: 'var(--color-bg-dark)' }}
        className="relative min-h-screen flex flex-col items-center justify-center px-5 py-20 text-center"
      >
        <div className="absolute top-6 left-6 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
            <span className="text-[#0A0A0A] font-black text-sm">N</span>
          </div>
          <span className="text-white font-semibold text-sm tracking-wide">Nexcoz</span>
        </div>

        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(255,255,255,0.06) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-3xl mx-auto animate-fade-in-up">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-6 font-medium">
            Nexcoz | AI Receptionist for Appointment-Based Businesses
          </p>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
            Never Miss Another
            <br />
            Customer Call
          </h1>

          <p className="text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl mx-auto mb-10">
            Ava answers every call, books the appointment, and never guesses when she does not know something — 24/7, with no hold music and no missed opportunities.
          </p>

          <button
            onClick={scrollToDemo}
            className="inline-flex items-center gap-2 bg-white text-[#0A0A0A] font-bold text-base md:text-lg px-8 py-4 rounded-full hover:bg-[#EDEDED] active:scale-95 transition-all duration-200 shadow-lg shadow-white/10"
          >
            See Ava in Action ↓
          </button>
        </div>

        <div className="relative z-10 mt-16 w-full max-w-sm mx-auto">
          <div
            className="relative mx-auto rounded-3xl overflow-hidden border border-white/10"
            style={{
              background: 'linear-gradient(135deg, #1a1a1a 0%, #111 100%)',
              aspectRatio: '9/16',
              maxWidth: '240px',
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-6 flex items-center justify-center">
              <div className="w-20 h-1.5 rounded-full bg-white/10" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2">
                <Phone size={28} className="text-white/70" />
              </div>
              <p className="text-white/80 text-sm font-semibold">Incoming call</p>
              <p className="text-white/40 text-xs">Ava answers instantly</p>
              <div className="flex gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                  <Phone size={16} className="text-green-400" />
                </div>
                <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                  <Phone size={16} className="text-red-400 rotate-135" />
                </div>
              </div>
            </div>
          </div>
          <p className="text-center text-white/20 text-xs mt-3">Still frame placeholder for the commercial or phone UI</p>
        </div>
      </section>

      <section
        style={{ backgroundColor: 'var(--color-bg-light)', color: 'var(--color-bg-dark)' }}
        className="py-24 md:py-32 px-5"
      >
        <div className="max-w-3xl mx-auto section-animate">
          <p className="text-xs uppercase tracking-[0.2em] text-black/40 mb-8 font-medium">
            The Problem
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.35] text-[#0A0A0A]">
            Every missed call is a customer who called your competitor instead.
          </p>
          <p className="mt-6 text-xl md:text-2xl font-medium leading-relaxed text-[#0A0A0A]/70">
            Late replies. Unanswered calls after hours. Staff pulled off the front desk during your busiest hour of the day.
          </p>
          <p className="mt-4 text-xl md:text-2xl font-medium leading-relaxed text-[#0A0A0A]/70">
            You do not see it happening — you just see fewer bookings than you should have.
          </p>
        </div>
      </section>

      <section
        ref={demoRef}
        id="demo"
        style={{ backgroundColor: 'var(--color-bg-dark)' }}
        className="py-24 md:py-32 px-5"
      >
        <div className="max-w-3xl mx-auto section-animate">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-medium text-center">
            Demo Video
          </p>
          <p className="text-sm md:text-base text-white/55 mb-10 leading-relaxed max-w-md mx-auto text-center">
            Watch Ava book a real appointment — no script, no editing.
          </p>

          <div className="mx-auto max-w-sm sm:max-w-md">
            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/20">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/YdKzOzjAzQw?rel=0&modestbranding=1&playsinline=1"
                title="Ava demo video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: 'var(--color-bg-light)' }}
        className="py-24 md:py-32 px-5"
      >
        <div className="max-w-6xl mx-auto">
          <div className="section-animate text-center mb-14">
            <p className="text-xs uppercase tracking-[0.2em] text-black/40 mb-4 font-medium">
              What Ava Actually Does
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0A0A0A] leading-tight max-w-3xl mx-auto">
              Feature First, Then the Benefit
            </h2>
          </div>

          <div className="section-animate mx-auto max-w-4xl rounded-3xl bg-white/70 shadow-sm ring-1 ring-black/5 backdrop-blur-sm overflow-hidden">
            <ol className="divide-y divide-black/10">
              {features.map(({ icon, feature, benefit }, i) => (
                <li key={i} className="flex gap-4 px-5 py-5 md:px-8 md:py-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0A0A0A] text-white shadow-sm">
                    {icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#0A0A0A]/35">
                        {String(i + 1).padStart(2, '0')}
                      </p>
                    </div>
                    <p className="mt-2 text-lg md:text-xl font-bold leading-snug text-[#0A0A0A]">
                      {feature}
                    </p>
                    <p className="mt-2 max-w-3xl text-sm md:text-base leading-relaxed text-[#0A0A0A]/65">
                      {benefit}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* <section
        style={{ backgroundColor: 'var(--color-bg-dark)' }}
        className="py-24 md:py-32 px-5"
      >
        <div className="max-w-5xl mx-auto text-center section-animate">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-medium">
            Proof
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6 max-w-3xl mx-auto">
            From Our Own Testing
          </h2>
          <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-3xl mx-auto mb-14">
            Before Ava ever answers a real customer, she is run through 70–80 minutes of live call scenarios — real questions, real edge cases, real interruptions — so she is proven before your first customer ever calls.
          </p>

          <div className="mx-auto max-w-4xl">
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/20">
              <iframe
                className="absolute inset-0 h-full w-full"
                src="https://www.youtube.com/embed/lnJe5cNBLL4?rel=0&modestbranding=1&playsinline=1"
                title="Ava proof video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-white/30 text-xs text-center">
              From our own testing, honestly labeled as pre-launch testing rather than client data
            </p>
          </div>
        </div>
      </section> */}
<section
  style={{ backgroundColor: 'var(--color-bg-dark)' }}
  className="py-24 md:py-32 px-5"
>
  <div className="max-w-5xl mx-auto text-center section-animate">
    <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-medium">
      Proof
    </p>

    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6 max-w-3xl mx-auto">
      From Our Own Testing
    </h2>

    <p className="text-lg md:text-xl text-white/60 leading-relaxed max-w-3xl mx-auto mb-14">
      Before Ava ever answers a real customer, she is run through 70–80 minutes of live call scenarios — real questions, real edge cases, real interruptions — so she is proven before your first customer ever calls.
    </p>

    <div className="mx-auto max-w-4xl">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl shadow-black/20">
        <video
          className="absolute inset-0 h-full w-full object-cover opacity-30"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/demo%20video%202.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      <p className="mt-3 text-white/30 text-xs text-center">
        From our own testing, honestly labeled as pre-launch testing rather than client data
      </p>
    </div>
  </div>
</section>
      <section
        style={{ backgroundColor: 'var(--color-bg-light)' }}
        className="py-24 md:py-32 px-5"
      >
        <div className="max-w-5xl mx-auto">
          <div className="section-animate text-center mb-16">
            <p className="text-xs uppercase tracking-[0.2em] text-black/40 mb-4 font-medium">
              How It Works
            </p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#0A0A0A] leading-tight">
              Three Steps, Then You Are Live
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 section-animate">
            {[
              {
                n: '1',
                title: 'We set her up',
                desc: 'Your business hours, services, pricing, and policies go into her live knowledge base.',
              },
              {
                n: '2',
                title: 'She starts answering',
                desc: 'Every call, day one, 24/7, with no ramp-up period.',
              },
              {
                n: '3',
                title: 'You get the results',
                desc: 'Booked appointments and full call summaries land in your dashboard automatically.',
              },
            ].map(({ n, title, desc }, i) => (
              <div key={i} className="relative flex flex-col gap-4">
                {i < 2 && (
                  <div
                    className="hidden md:block absolute top-8 left-[calc(100%+1rem)] w-8 h-px"
                    style={{ background: 'rgba(10,10,10,0.15)' }}
                  />
                )}
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center font-extrabold text-2xl text-white" style={{ background: '#0A0A0A' }}>
                  {n}
                </div>
                <p className="text-xl font-bold text-[#0A0A0A]">{title}</p>
                <p className="text-[#0A0A0A]/60 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: 'var(--color-bg-dark)' }}
        className="py-24 md:py-32 px-5"
      >
        <div className="max-w-2xl mx-auto">
          <div className="section-animate text-center mb-12">
            <p className="text-xs uppercase tracking-[0.2em] text-white/40 mb-4 font-medium">
              FAQ
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Common Questions
            </h2>
          </div>

          <div className="section-animate border-t border-white/10">
            {faqs.map(({ q, a }, i) => (
              <FaqItem key={i} q={q} a={a} />
            ))}
          </div>
        </div>
      </section>

      <section
        style={{ backgroundColor: 'var(--color-bg-light)' }}
        className="py-32 md:py-40 px-5"
      >
        <div className="max-w-2xl mx-auto text-center section-animate">
          <p className="text-xs uppercase tracking-[0.2em] text-black/40 mb-5 font-medium">
            Final CTA
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-[#0A0A0A] leading-tight mb-6">
            Try Ava Free for 3 Days
          </h2>
          <p className="text-lg md:text-xl text-[#0A0A0A]/60 leading-relaxed mb-12">
            No cost. No commitment. Just see what she does for your calls.
          </p>

          <div className="flex flex-col items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0A0A0A] text-white font-bold text-lg px-10 py-5 rounded-full hover:bg-[#1a1a1a] active:scale-95 transition-all duration-200 shadow-xl shadow-black/20 w-full max-w-xs justify-center"
            >
              Message Us on WhatsApp
              <ArrowRight size={18} />
            </a>

            <a
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#0A0A0A]/15 text-[#0A0A0A] font-semibold text-base px-8 py-4 rounded-full hover:bg-[#0A0A0A]/5 transition-colors duration-200 w-full max-w-xs justify-center"
            >
              Message Us on Instagram
            </a>
          </div>
        </div>
      </section>

      <footer
        style={{ backgroundColor: 'var(--color-bg-dark)' }}
        className="py-8 px-5 border-t border-white/5"
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-white flex items-center justify-center">
              <span className="text-[#0A0A0A] font-black text-xs">N</span>
            </div>
      <a href={NEXCOZ_LINK} target="_blank" rel="noopener noreferrer" className="text-white/30 text-sm font-medium hover:text-white/60 transition-colors duration-200">
            <span className="text-white/30 text-sm font-medium">
            
            Nexcoz </span></a>
          </div>
          <p className="text-white/20 text-xs">© {new Date().getFullYear()} Nexcoz. All rights reserved.</p>
        </div>
      </footer>

      <div
        className={`
          fixed bottom-0 left-0 right-0 z-50
          md:hidden
          transition-all duration-300 ease-in-out
          ${showSticky ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'}
        `}
        style={{ background: 'var(--color-bg-dark)', borderTop: '1px solid rgba(255,255,255,0.08)' }}
      >
        <div className="px-4 py-3">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-white text-[#0A0A0A] font-bold text-sm py-3.5 rounded-xl w-full active:scale-95 transition-transform duration-150"
          >
            Try Ava Free for 3 Days
            <ArrowRight size={15} />
          </a>
        </div>
        <div className="pb-safe" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }} />
      </div>
    </div>
  );
}
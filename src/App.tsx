import React, { useEffect, useRef, useState } from "react";

export function sanitizeDigits(str: string){ return String(str).replace(/\D/g, ""); }
export function nextIndex(curr: number, len: number){ return (curr + 1) % len; }
export function prevIndex(curr: number, len: number){ return (curr - 1 + len) % len; }

function SafeImg({ sources, alt, className }: { sources: string | string[]; alt?: string; className?: string }){
  const raw = Array.isArray(sources) ? sources : [sources];
  const list = Array.from(new Set(raw));
  const [i, setI] = useState(0);
  return <img src={list[Math.min(i, list.length-1)]} alt={alt} className={className} loading="lazy"
              onError={() => setI(n => (n < list.length - 1 ? n + 1 : n))}/>;
}

const BUSINESS = {
  name: "Design Trim LLC",
  tagline: "Precision Finish Carpentry & Custom Trim Work",
  phone: "(913) 755-1550",
  email: "designtimllc@gmail.com",
  location: "Johnson County, KS",
};

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1556909212-d5cd3f37f4dc?q=80&w=1600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1582582621959-48a94f6b2b41?q=80&w=1600&auto=format&fit=crop",
];

const CABINET_PHOTOS = [
{ title: "Kitchen cabinet install – island framing", sources: ["/images/PXL_20250129_215524910.jpg"] },
{ title: "Small kitchen – new pre-built cabinets", sources: ["/images/PXL_20240806_205334505.jpg"] },
{ title: "Living room built-in – base cabinet run", sources: ["/images/PXL_20250129_215618258.jpg"] },
{ title: "Kitchen uppers with custom hood valance", sources: ["/images/PXL_20250130_212604573.jpg"] },
{ title: "Pantry/utility cabinetry – install phase", sources: ["/images/PXL_20250129_215530925(1).jpg"] },
{ title: "Commercial built-ins – storage wall", sources: ["/images/PXL_20241121_184048010(1).jpg"] },
{ title: "Bay window bench – cabinet bases", sources: ["/images/PXL_20250129_215600692.jpg"] }
];

const BARN_DOOR_PHOTOS = [
{ title: "Custom stained barn door with hardware", sources: ["/images/4344.jpg"] },
{ title: "Barn door track install – drywall phase", sources: ["/images/IMG_20250504_111212.jpg"] },
{ title: "Barn door – raw pine install", sources: ["/images/4598.jpg"] }
];

const FIRE_MANTEL_PHOTOS = [
{ title: "Custom fireplace mantel", sources: ["/images/4523.jpg"] }
];

export const BATHROOM_REMODEL_PHOTOS = [
{ title: "Bathroom remodel – vanity & trim", sources: ["/images/4600.jpg"] },
{ title: "Bathroom remodel – shower install", sources: ["/images/4601.jpg"] },
{ title: "Pine plank ceiling with crown", sources: ["/images/4764.jpg"] },
{ title: "Completed bath – vanity, tile, trim", sources: ["/images/4761.jpg"] },
{ title: "Tile floor close-up", sources: ["/images/4759.jpg"] },
{ title: "Towel niche & surround", sources: ["/images/4762.jpg"] },
{ title: "Tub/shower surround complete", sources: ["/images/4760.jpg"] }
];

const WAINS_PHOTOS = [
{ title: "Two-story foyer – board & batten layout", sources: ["/images/1000003234.jpg"] },
{ title: "Geometric accent wall – painted finish", sources: ["/images/715912157.jpg"] },
{ title: "Geometric wall – alt 1", sources: ["/images/4831.jpg"] },
{ title: "Geometric wall – alt 2", sources: ["/images/4832.jpg"] }
];

function SectionTitle({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }){
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      {eyebrow && (<p className="uppercase tracking-widest text-xs font-semibold text-gray-400 mb-2">{eyebrow}</p>)}
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-100">{title}</h2>
      {subtitle && <p className="text-gray-400 mt-3">{subtitle}</p>}
    </div>
  );
}

function Nav(){
  const links=[
    { href: "#services", label: "Services" },
    { href: "#portfolio", label: "Portfolio" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur bg-neutral-900/70 border-b border-white/5" aria-label="Main">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#home" className="text-lg font-semibold tracking-tight text-white">{BUSINESS.name}</a>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => (<a key={l.href} href={l.href} className="text-sm text-gray-300 hover:text-white">{l.label}</a>))}
          <a href="#contact" className="px-3 py-2 rounded-2xl bg-emerald-500/90 hover:bg-emerald-500 text-white text-sm shadow">Get a Quote</a>
        </div>
      </div>
    </nav>
  );
}

function Hero(){
  const [idx,setIdx]=useState(0);
  const next=()=>setIdx(i=>nextIndex(i,HERO_IMAGES.length));
  const prev=()=>setIdx(i=>prevIndex(i,HERO_IMAGES.length));
  return (
    <section id="home" className="relative pt-16">
      <div className="relative h-[70vh] md:h-[80vh] overflow-hidden rounded-b-[2rem]">
        <img key={idx} src={HERO_IMAGES[idx]} alt="Showcase of trim work" className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"/>
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent"/>
        <div className="absolute inset-0 flex items=end">
          <div className="max-w-6xl mx-auto px-4 pb-10 w-full">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-semibold text-white">{BUSINESS.tagline}</h1>
              <p className="text-gray-300 mt-4 text-lg">Custom crown molding, wainscoting, built-ins, and finish carpentry — done right the first time.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contact" className="px-5 py-3 rounded-2xl bg-emerald-500 text-white shadow hover:bg-emerald-500/90">Request a Free Estimate</a>
                <a href={`tel:${sanitizeDigits(BUSINESS.phone)}`} className="px-5 py-3 rounded-2xl border border-white/10 text-white hover:bg-white/5"><span className="inline-flex items-center gap-2"> Call {BUSINESS.phone}</span></a>
                <a href={`sms:${sanitizeDigits(BUSINESS.phone)}`} className="px-5 py-3 rounded-2xl border border-white/10 text-white hover:bg-white/5"><span className="inline-flex items-center gap-2"> Text Us</span></a>
              </div>
            </div>
          </div>
        </div>
        <button onClick={prev} aria-label="Previous image" className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-900/60 hover:bg-neutral-900/80 border border-white/10">‹</button>
        <button onClick={next} aria-label="Next image" className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-neutral-900/60 hover:bg-neutral-900/80 border border-white/10">›</button>
      </div>
    </section>
  );
}

function Services(){
  const items=[
    {icon:"🪚", title:"Wainscoting", desc:"Board-and-batten, picture-frame molding, and feature walls."},
    {icon:"🗄️", title:"Cabinet Installs & Built-ins", desc:"Pre-built cabinet installs, built-in benches & storage."},
    {icon:"🚪", title:"Barn Doors", desc:"Custom slab builds, stain/finish, and track installs with trim."},
    {icon:"🔥", title:"Fire Mantels", desc:"Custom fireplace mantels and surround trim."},
    {icon:"🛁", title:"Bathroom Remodels", desc:"Vanities, showers, trim, and finishes."},
  ];
  const categories = new Set(["Wainscoting","Cabinet Installs & Built-ins","Barn Doors","Fire Mantels","Bathroom Remodels"]);
  const goToCategory=(title:string)=>{
    const cat = categories.has(title) ? title : "All";
    window.location.hash = cat === "All" ? "#portfolio" : `#portfolio:${encodeURIComponent(cat)}`;
    setTimeout(()=>{ const el=document.getElementById("portfolio"); if(el) el.scrollIntoView({behavior:"smooth"}); }, 160);
  };
  return (
    <section id="services" className="py-20 bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="What we do" title="Quality trim work that elevates your home" subtitle="Tap a service to see photos in the Portfolio below."/>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map(s => (
            <a key={s.title} href="#portfolio" onClick={(e)=>{e.preventDefault(); goToCategory(s.title);}}
               className="block rounded-2xl border border-white/10 bg-neutral-900/50 p-6 shadow-lg hover:border-emerald-500/50 hover:bg-neutral-900/70 transition-colors cursor-pointer">
              <div className="text-3xl mb-4" aria-hidden>{s.icon}</div>
              <h3 className="text-xl text-white font-semibold">{s.title}</h3>
              <p className="text-gray-400 mt-2">{s.desc}</p>
              <span className="mt-3 inline-block text-sm text-emerald-400">View photos →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Portfolio(){
  const [active, setActive] = useState<string>("All");
  const picks: Record<string, {title: string; sources: string[]}[]> = {
    "Wainscoting": WAINS_PHOTOS,
    "Cabinet Installs & Built-ins": CABINET_PHOTOS,
    "Barn Doors": BARN_DOOR_PHOTOS,
    "Fire Mantels": FIRE_MANTEL_PHOTOS,
    "Bathroom Remodels": BATHROOM_REMODEL_PHOTOS,
  };
  const TABS = ["All", ...Object.keys(picks)];
  const getList = (key:string) => key === "All" ? Object.values(picks).flat() : (picks[key] || []);
  const visible = getList(active);
  return (
    <section id="portfolio" className="py-20 bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="Portfolio" title="Recent Projects" subtitle="Browse by category."/>
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {TABS.map(t => (
            <button key={t} onClick={()=> setActive(t)}
              className={`px-3 py-1.5 rounded-full text-sm border ${active===t?"bg-emerald-500 text-white border-emerald-500":"border-white/10 text-gray-300 hover:bg-white/5"}`}>
              {t}
            </button>
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((it,i)=>(
            <figure key={(it.title||"item")+i} className="rounded-2xl overflow-hidden border border-white/10 bg-neutral-900/40">
              <img src={it.sources[0]} alt={it.title||"Project photo"} className="w-full h-64 object-cover"/>
              {it.title && (<figcaption className="p-3 text-gray-300 text-sm">{it.title}</figcaption>)}
            </figure>
          ))}
          {visible.length===0 && (<p className="text-gray-400 col-span-full text-center">No photos in this category yet.</p>)}
        </div>
      </div>
    </section>
  );
}

function About(){
  return (
    <section id="about" className="py-20 bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <SectionTitle eyebrow="About" title="About Design Trim"/>
          <p className="text-gray-300 leading-relaxed">Design Trim is a finish carpentry business with 15 years of experience. We take satisfaction in making sure the job is done right and looks beautiful.</p>
          <p className="text-gray-300 leading-relaxed mt-4">We specialize in trim, pre-built cabinet installs, fireplace mantels, custom barn doors, and staircases.</p>
        </div>
        <div className="rounded-3xl overflow-hidden border border-white/10">
          <img src={"/images/received_1278877266060866.jpeg"} alt="Banner" className="w-full h-full object-cover"/>
        </div>
      </div>
    </section>
  );
}

function Contact(){
  return (
    <section id="contact" className="py-20 bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4">
        <SectionTitle eyebrow="Get a quote" title="Tell us about your project" subtitle={`Serving ${BUSINESS.location}. We usually respond within a business day.`}/>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={(e)=>{e.preventDefault(); const data=new FormData(e.currentTarget as HTMLFormElement); const subject=encodeURIComponent("Estimate Request – "+BUSINESS.name); const body=encodeURIComponent(`Name: ${data.get("name")}
Email: ${data.get("email")}
Phone: ${data.get("phone")}
Project: ${data.get("details")}`); window.location.href=`mailto:${BUSINESS.email}?subject=${subject}&body=${body}`; }} className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6">
            <div className="grid grid-cols-1 gap-4">
              <label className="flex flex-col gap-1"><span className="text-sm text-gray-300">Name</span><input name="name" required className="px-3 py-2 rounded-xl bg-neutral-800 text-white border border-white/10"/></label>
              <label className="flex flex-col gap-1"><span className="text-sm text-gray-300">Email</span><input type="email" name="email" required className="px-3 py-2 rounded-xl bg-neutral-800 text-white border border-white/10"/></label>
              <label className="flex flex-col gap-1"><span className="text-sm text-gray-300">Phone</span><input type="tel" name="phone" className="px-3 py-2 rounded-xl bg-neutral-800 text-white border border-white/10"/></label>
              <label className="flex flex-col gap-1"><span className="text-sm text-gray-300">Project Details</span><textarea name="details" rows={5} className="px-3 py-2 rounded-xl bg-neutral-800 text-white border border-white/10" placeholder="Type of trim, rooms, timeline, etc."/></label>
              <button type="submit" className="mt-2 px-5 py-3 rounded-2xl bg-emerald-500 text-white hover:bg-emerald-500/90">Send</button>
            </div>
          </form>
          <div className="rounded-2xl border border-white/10 bg-neutral-900/50 p-6">
            <h3 className="text-white text-xl font-semibold">Contact</h3>
            <div className="mt-4 space-y-3 text-gray-300">
              <p><a href={`tel:${sanitizeDigits(BUSINESS.phone)}`}>{BUSINESS.phone}</a></p>
              <p><a href={`sms:${sanitizeDigits(BUSINESS.phone)}`}>Text Us</a></p>
              <p><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
              <p>{BUSINESS.location}</p>
            </div>
            <div className="mt-6 rounded-xl overflow-hidden border border-white/10">
              <img src={"/images/received_1278877266060866.jpeg"} alt={`${BUSINESS.name} banner`} className="w-full h-40 md:h-48 object-cover"/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer(){
  return (
    <footer className="py-12 border-t border-white/10 bg-neutral-950">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-400">© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
        <p className="text-gray-500 text-sm">Website by {BUSINESS.name} • Licensed & Insured</p>
      </div>
    </footer>
  );
}

export default function App(){
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <Nav/>
      <Hero/>
      <Services/>
      <Portfolio/>
      <About/>
      <Contact/>
      <Footer/>
    </div>
  );
}

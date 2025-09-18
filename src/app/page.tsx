"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * app/page.tsx
 * - Single-file premium portfolio-like landing page
 * - No external icon deps (inline SVG)
 * - Requires Tailwind CSS for styling
 */

type Project = {
  id: number;
  title: string;
  desc: string;
  img?: string;
};

const PROJECTS: Project[] = [
  { id: 1, title: "Project Aurora", desc: "Next.js landing + animations", img: "/A.jpg" },
  { id: 2, title: "Design System", desc: "Component library & tokens", img: "/d.jpg" },
  { id: 3, title: "E-commerce UI", desc: "Fast storefront + checkout", img: "/e.jpg" },
  { id: 4, title: "Analytics Dashboard", desc: "Realtime charts & UX", img: "/an.jpg" },
];

export default function Page() {
  const [dark, setDark] = useState(false);
  const [active, setActive] = useState("home");
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // Scroll spy
  useEffect(() => {
    const fn = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "home";
      sections.forEach((s) => {
        const rect = (s as HTMLElement).getBoundingClientRect();
        if (rect.top <= 120) current = s.id;
      });
      setActive(current);
    };
    fn();
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // lock body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = openProject ? "hidden" : "";
  }, [openProject]);

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors duration-300">
        {/* NAV */}
        <header className="fixed top-0 left-0 right-0 z-50">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3 backdrop-blur bg-white/60 dark:bg-slate-900/60 border-b border-transparent dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white font-bold">J</div>
              <div className="font-semibold">Jamshaid<span className="text-pink-500">.dev</span></div>
            </div>

            <nav className="flex items-center gap-6">
              <a href="#home" className={`capitalize ${active === "home" ? "text-pink-600 font-semibold" : "text-slate-600 dark:text-slate-300"}`}>home</a>
              <a href="#about" className={`capitalize ${active === "about" ? "text-green-600 font-semibold" : "text-slate-600 dark:text-slate-300"}`}>about</a>
              <a href="#services" className={`capitalize ${active === "services" ? "text-yellow-600 font-semibold" : "text-slate-600 dark:text-slate-300"}`}>services</a>
              <a href="#portfolio" className={`capitalize ${active === "portfolio" ? "text-indigo-600 font-semibold" : "text-slate-600 dark:text-slate-300"}`}>portfolio</a>
              <a href="#contact" className={`capitalize ${active === "contact" ? "text-blue-600 font-semibold" : "text-slate-600 dark:text-slate-300"}`}>contact</a>

              <button
                aria-label="Toggle theme"
                onClick={() => setDark((s) => !s)}
                className="ml-2 p-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60"
              >
                {dark ? (
                  // sun icon
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-yellow-400" viewBox="0 0 24 24" fill="currentColor"><path d="M6.76 4.84l-1.8-1.79L3.17 4.85l1.79 1.79 1.8-1.8zM1 13h3v-2H1v2zm10 9h2v-3h-2v3zM18.24 4.84l1.79 1.79 1.79-1.79-1.79-1.8-1.79 1.8zM20 13h3v-2h-3v2zM6.76 19.16l-1.8 1.79 1.46 1.46 1.8-1.79-1.46-1.46zM12 6a6 6 0 100 12 6 6 0 000-12zM17.24 19.16l1.46 1.46 1.8-1.79-1.46-1.46-1.8 1.79z"/></svg>
                ) : (
                  // moon icon
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-700" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1111.21 3c.06 0 .12 0 .18.01A7 7 0 0021 12.79z"/></svg>
                )}
              </button>
            </nav>
          </div>
        </header>

        {/* HERO */}
        <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
          {/* animated background shapes */}
          <div className="absolute -left-40 -top-40 w-96 h-96 bg-gradient-to-br from-pink-300 to-purple-400 rounded-full opacity-30 blur-3xl animate-blob"></div>
          <div className="absolute right-[-120px] top-24 w-72 h-72 bg-gradient-to-br from-yellow-300 to-pink-300 rounded-full opacity-30 blur-2xl animate-blob animation-delay-2000"></div>

          <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
            <div className="mx-auto w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden ring-8 ring-white/80 dark:ring-slate-800 shadow-2xl">
              <Image src="/p.jpg" alt="Profile" width={192} height={192} className="object-cover" />
            </div>

            <h1 className="mt-8 text-4xl md:text-6xl font-extrabold leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-600 to-yellow-500 animate-gradient">Jamshaid Ameer</span>
            </h1>

            <p className="mt-4 max-w-2xl mx-auto text-slate-600 dark:text-slate-300">
              I build fast, accessible & beautiful interfaces — Next.js specialist, UI/UX focused.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 justify-center">
              <a href="#portfolio" className="px-6 py-3 rounded-full bg-pink-600 text-white font-semibold shadow hover:scale-105 transition">See Work</a>
              <a href="#contact" className="px-6 py-3 rounded-full border border-pink-600 text-pink-600 dark:text-pink-300 font-semibold hover:bg-pink-50 dark:hover:bg-slate-800 transition">Contact</a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-6 text-slate-500 dark:text-slate-400">
              <small className="uppercase tracking-wider text-xs">Available for freelance & full-time</small>
            </div>
          </div>

          {/* subtle scroll hint */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="w-8 h-12 rounded-full border-2 border-slate-300 dark:border-slate-600 flex items-start justify-center p-1">
              <div className="w-2 h-2 rounded-full bg-slate-400 dark:bg-slate-300 animate-bounce"></div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="min-h-screen px-6 py-20 flex items-center">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl font-bold text-green-700 dark:text-green-400">About Me</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                I craft interactive web experiences with a focus on performance and UX. I use modern tools like Next.js, React, and Tailwind to deliver production-grade apps.
              </p>

              <div className="mt-6 space-y-4">
                <Skill name="HTML & CSS" percent={95} color="bg-pink-500" />
                <Skill name="React & Next.js" percent={90} color="bg-purple-500" />
                <Skill name="Tailwind & UI" percent={92} color="bg-emerald-500" />
                <Skill name="Accessibility" percent={85} color="bg-indigo-500" />
              </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center">
              <div className="w-80 h-80 rounded-2xl bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 shadow-xl p-6 flex items-center justify-center">
                <div className="w-60 h-60 rounded-lg overflow-hidden ring-4 ring-white/60 dark:ring-slate-700">
                  <Image src="/about.jpg" alt="About image" width={240} height={240} className="object-cover" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="min-h-screen px-6 py-20">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-yellow-700 dark:text-yellow-400">Services</h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Design, develop & ship product-quality frontends.</p>

            <div className="mt-10 grid md:grid-cols-3 gap-8">
              <Card title="UI Design" desc="Pixel-perfect interfaces & prototyping">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/></svg>
              </Card>

              <Card title="Frontend Dev" desc="Production-ready React / Next apps">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L20 7v10l-8 5-8-5V7l8-5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>
              </Card>

              <Card title="Performance" desc="Optimized for speed & SEO">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </Card>
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="min-h-screen px-6 py-20 bg-slate-50 dark:bg-slate-800/40">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-indigo-700 dark:text-indigo-300">Portfolio</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Selected projects — click to view details.</p>

            <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {PROJECTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setOpenProject(p)}
                  className="group relative overflow-hidden rounded-2xl shadow-lg bg-white dark:bg-slate-900 p-4 text-left hover:scale-[1.02] transition"
                >
                  <div className="w-full h-40 bg-slate-100 dark:bg-slate-700 rounded-md overflow-hidden mb-4 flex items-center justify-center">
                    {p.img ? (
                      <Image src={p.img} alt={p.title} width={500} height={300} className="object-cover w-full h-full" />
                    ) : (
                      <div className="text-slate-400">No image</div>
                    )}
                  </div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.desc}</p>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-60 transition"></div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="min-h-screen px-6 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-blue-700 dark:text-blue-300">Contact</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300">Let's build something great together. Send a message or reach out on socials.</p>

            <form className="mt-8 grid grid-cols-1 gap-4 bg-white/60 dark:bg-slate-900/60 p-8 rounded-2xl shadow-xl backdrop-blur">
              <div className="grid md:grid-cols-2 gap-4">
                <input className="p-3 rounded-lg border dark:bg-slate-800" placeholder="Your name" />
                <input className="p-3 rounded-lg border dark:bg-slate-800" placeholder="Your email" />
              </div>
              <textarea className="p-3 rounded-lg border dark:bg-slate-800" rows={5} placeholder="Message"></textarea>
              <div className="flex items-center justify-between gap-4">
                <div className="flex gap-3">
                  <a href="https://github.com" target="_blank" className="text-slate-600 dark:text-slate-300">GitHub</a>
                  <a href="https://linkedin.com" target="_blank" className="text-slate-600 dark:text-slate-300">LinkedIn</a>
                  <a href="mailto:you@domain.com" className="text-slate-600 dark:text-slate-300">Email</a>
                </div>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">Send Message</button>
              </div>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8">
          <div className="max-w-6xl mx-auto text-center text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Jamshaid Ameer • Built with Next.js & Tailwind
          </div>
        </footer>
      </div>

      {/* PROJECT MODAL */}
      {openProject && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-6">
          <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 flex justify-between items-start">
              <div>
                <h3 className="text-xl font-bold">{openProject.title}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{openProject.desc}</p>
              </div>
              <button className="ml-4 text-slate-500" onClick={() => setOpenProject(null)}>Close</button>
            </div>
            <div className="w-full h-72 bg-slate-100 dark:bg-slate-800">
              {openProject.img ? (
                <Image src={openProject.img} alt={openProject.title} width={1200} height={600} className="object-cover w-full h-full" />
              ) : null}
            </div>
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-3">
              <a className="px-4 py-2 rounded bg-pink-600 text-white" href="#">Live</a>
              <a className="px-4 py-2 rounded border" href="#">Code</a>
            </div>
          </div>
        </div>
      )}

      {/* Styles (animations & gradients) */}
      <style jsx>{`
        .animate-blob {
          animation: blob 8s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        @keyframes blob {
          0% { transform: translateY(0) scale(1); }
          33% { transform: translateY(-20px) scale(1.05); }
          66% { transform: translateY(10px) scale(0.95); }
          100% { transform: translateY(0) scale(1); }
        }
        .animate-gradient {
          background-size: 300% 300%;
          animation: gradient 6s linear infinite;
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}

/* ---------- Helper components ---------- */

function Skill({ name, percent, color }: { name: string; percent: number; color: string }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-slate-500 dark:text-slate-400">{percent}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
        <div
          className={`h-3 rounded-full ${color}`}
          style={{ width: `${percent}%`, transition: "width 1s ease" }}
        />
      </div>
    </div>
  );
}

function Card({ children, title, desc }: { children: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="relative p-6 rounded-2xl bg-white/70 dark:bg-slate-800/60 border border-transparent hover:border-slate-200 dark:hover:border-slate-700 shadow-lg transform transition hover:-translate-y-2">
      <div className="flex justify-center mb-4 text-pink-500">{children}</div>
      <h4 className="font-semibold">{title}</h4>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{desc}</p>
    </div>
  );
}

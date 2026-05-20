import { personalInfo } from '../data/portfolio';
import { useEffect, useRef } from 'react';

export default function About() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-24 md:py-36">
      <div ref={ref} className="section-reveal max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Main card */}
              <div className="bg-charcoal rounded-2xl p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-rust/20 blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-sage/20 blur-2xl" />
                
                <div className="relative z-10">
                  <p className="font-mono text-sage text-xs tracking-widest uppercase mb-4">Tentang Saya</p>
                  <p className="font-display text-2xl italic text-cream/90 leading-relaxed">
                    "Desain bukan hanya soal estetika — ini tentang memecahkan masalah dengan cara yang indah."
                  </p>
                  <div className="mt-8 pt-8 border-t border-cream/10 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-rust/20 flex items-center justify-center">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C1440E" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <div>
                      <p className="font-body text-cream text-sm font-medium">{personalInfo.location}</p>
                      <p className="font-mono text-cream/40 text-xs">{personalInfo.email}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Small decorative cards */}
              <div className="absolute -right-6 top-1/3 bg-cream border border-charcoal/10 rounded-xl p-4 shadow-lg w-36">
                <div className="w-6 h-6 rounded-md bg-sage/20 mb-2 flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7D9B76" strokeWidth="2">
                    <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                </div>
                <p className="font-display text-2xl font-bold text-charcoal">60+</p>
                <p className="font-body text-xs text-charcoal/50">Proyek Selesai</p>
              </div>
            </div>
          </div>

          {/* Right — Text */}
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-rust" />
              <span className="font-mono text-rust text-xs tracking-widest uppercase">Siapa Saya</span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal leading-tight mb-6">
              Designer yang<br/>
              <span className="italic text-gradient">juga Developer</span>
            </h2>

            <p className="font-body text-charcoal/60 text-base leading-relaxed mb-6">
              {personalInfo.bio}
            </p>

            <p className="font-body text-charcoal/60 text-base leading-relaxed mb-10">
              Saya percaya bahwa desain terbaik lahir dari pemahaman mendalam terhadap pengguna. Setiap piksel, setiap interaksi, dan setiap transisi punya tujuan — menciptakan pengalaman yang menyenangkan sekaligus fungsional.
            </p>

            {/* Personal details */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Nama", value: personalInfo.name },
                { label: "Status", value: "Available" },
                { label: "Lokasi", value: "Yogyakarta" },
                { label: "Bahasa", value: "ID, EN" },
              ].map(item => (
                <div key={item.label} className="bg-charcoal/5 rounded-xl p-4">
                  <p className="font-mono text-xs text-charcoal/40 uppercase tracking-wider mb-1">{item.label}</p>
                  <p className="font-body text-sm font-medium text-charcoal">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

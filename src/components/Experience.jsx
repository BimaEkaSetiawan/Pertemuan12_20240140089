import { experiences } from '../data/portfolio';
import { useEffect, useRef } from 'react';

export default function Experience() {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="py-24 md:py-36 bg-charcoal text-cream relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-rust/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-sage/10 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02]" 
        style={{ backgroundImage: 'linear-gradient(#F5F0E8 1px, transparent 1px), linear-gradient(90deg, #F5F0E8 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div ref={ref} className="section-reveal relative max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-rust" />
              <span className="font-mono text-rust text-xs tracking-widest uppercase">Perjalanan</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-cream leading-tight mb-6">
              Pengalaman<br/>
              <span className="italic text-gradient">Kerja</span>
            </h2>
            <p className="font-body text-cream/50 text-base leading-relaxed mb-10">
              Lebih dari 4 tahun berkarya di industri digital — dari freelancer hingga memimpin tim desain di studio kreatif.
            </p>

            {/* Education highlight */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rust/20 flex items-center justify-center">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C1440E" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </div>
                <div>
                  <p className="font-body text-cream text-sm font-medium">Universitas Gadjah Mada</p>
                  <p className="font-mono text-cream/40 text-xs">S1 Ilmu Komputer · 2019–2023</p>
                </div>
              </div>
              <p className="font-body text-cream/50 text-sm leading-relaxed">
                Lulus dengan IPK 3.82. Aktif di UKM Programming dan memenangkan beberapa kompetisi UI/UX tingkat nasional.
              </p>
            </div>
          </div>

          {/* Right — Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-rust via-rust/30 to-transparent" />

            <div className="space-y-8">
              {experiences.map((exp, i) => (
                <div key={i} className="relative pl-14">
                  {/* Dot */}
                  <div className={`absolute left-3 top-1.5 w-4 h-4 rounded-full border-2 ${
                    i === 0 ? 'bg-rust border-rust' : 'bg-charcoal border-rust/50'
                  } flex items-center justify-center`}>
                    {i === 0 && <div className="w-1.5 h-1.5 rounded-full bg-cream animate-pulse" />}
                  </div>

                  {/* Card */}
                  <div className={`rounded-2xl p-6 border transition-all duration-300 hover:border-rust/30 ${
                    i === 0
                      ? 'bg-rust/10 border-rust/20'
                      : 'bg-white/5 border-white/10'
                  }`}>
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-cream">{exp.role}</h3>
                        <p className="font-body text-sm text-rust mt-0.5">{exp.company}</p>
                      </div>
                      <span className="font-mono text-xs text-cream/30 whitespace-nowrap flex-shrink-0 mt-1">
                        {exp.period}
                      </span>
                    </div>
                    <p className="font-body text-sm text-cream/55 leading-relaxed">{exp.desc}</p>
                    {i === 0 && (
                      <span className="inline-block mt-3 font-mono text-xs text-sage bg-sage/10 px-3 py-1 rounded-full">
                        ● Posisi Saat Ini
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { personalInfo } from '../data/portfolio';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-rust/8 blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-sage/10 blur-3xl" />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left content */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-sage/15 border border-sage/30 rounded-full px-4 py-1.5 mb-8">
            <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
            <span className="font-mono text-xs text-sage font-medium tracking-wide uppercase">
              {personalInfo.availability}
            </span>
          </div>

          {/* Name */}
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95] tracking-tight mb-6">
            <span className="block text-charcoal">Halo, saya</span>
            <span className="block text-gradient italic">{personalInfo.name}</span>
          </h1>

          {/* Role */}
          <p className="font-body text-lg text-charcoal/60 font-medium mb-4">
            {personalInfo.role}
          </p>

          {/* Tagline */}
          <p className="font-display text-xl italic text-charcoal/50 mb-10">
            "{personalInfo.tagline}"
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-rust text-cream font-medium px-7 py-3.5 rounded-full hover:bg-charcoal transition-colors duration-300 shadow-lg shadow-rust/20"
            >
              Lihat Proyek
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7v10"/>
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-charcoal/20 text-charcoal font-medium px-7 py-3.5 rounded-full hover:border-rust hover:text-rust transition-all duration-300"
            >
              Hubungi Saya
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mt-14 pt-10 border-t border-charcoal/10">
            {personalInfo.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold text-gradient">{stat.value}</p>
                <p className="font-body text-xs text-charcoal/50 mt-1 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Visual */}
        <div className="relative flex justify-center lg:justify-end">
          {/* Photo placeholder with artistic frame */}
          <div className="relative">
            {/* Outer ring */}
            <div className="absolute -inset-4 rounded-3xl border-2 border-dashed border-rust/20 rotate-3" />
            
            {/* Photo box */}
            <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-sand/40 to-sage/20 shadow-2xl">
              {/* Decorative background inside */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-rust/10" />
                <div className="absolute bottom-8 right-8 w-32 h-32 rounded-full bg-sage/15" />
                {/* Initials */}
                <div className="relative z-10 text-center">
                  <div className="font-display text-8xl font-bold text-charcoal/10 select-none">BE</div>
                  <div className="font-mono text-xs text-charcoal/30 tracking-widest uppercase mt-2">UI / UX Dev</div>
                </div>
              </div>

              {/* Bottom info bar */}
              <div className="absolute bottom-0 left-0 right-0 bg-charcoal/80 backdrop-blur-sm p-4">
                <p className="font-body text-cream text-sm font-medium">{personalInfo.name}</p>
                <p className="font-mono text-cream/50 text-xs">{personalInfo.location}</p>
              </div>
            </div>

            {/* Floating tag — skills */}
            <div className="absolute -bottom-4 -left-8 bg-cream border border-charcoal/10 rounded-xl p-3 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-sage/20 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7D9B76" strokeWidth="2">
                    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
                  </svg>
                </div>
                <div>
                  <p className="font-mono text-xs text-charcoal/40">React + Vite</p>
                  <p className="font-body text-xs text-charcoal font-semibold">Tailwind CSS</p>
                </div>
              </div>
            </div>

            {/* Floating tag — experience */}
            <div className="absolute -top-4 -right-8 bg-rust text-cream rounded-xl p-3 shadow-xl">
              <p className="font-mono text-xs opacity-70">Experience</p>
              <p className="font-display text-2xl font-bold leading-none">4+</p>
              <p className="font-body text-xs opacity-70">Years</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-charcoal/30">
        <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-charcoal/30 to-transparent animate-bounce" />
      </div>
    </section>
  );
}

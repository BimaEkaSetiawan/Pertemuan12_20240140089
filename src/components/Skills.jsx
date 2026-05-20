import { skills } from '../data/portfolio';
import { useEffect, useRef } from 'react';

const iconMap = {
  Design: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/>
      <circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/>
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>
    </svg>
  ),
  Frontend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
    </svg>
  ),
  Backend: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  Tools: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
};

const colorMap = {
  Design: { bg: '#FAEADE', text: '#C1440E', border: '#C1440E' },
  Frontend: { bg: '#EDF2EC', text: '#7D9B76', border: '#7D9B76' },
  Backend: { bg: '#EEEDF8', text: '#5B4FCF', border: '#5B4FCF' },
  Tools: { bg: '#EFEFEF', text: '#1A1A1A', border: '#1A1A1A' },
};

export default function Skills() {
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
    <section id="skills" className="py-24 md:py-36">
      <div ref={ref} className="section-reveal max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-rust" />
            <span className="font-mono text-rust text-xs tracking-widest uppercase">Tech Stack</span>
            <div className="w-12 h-px bg-rust" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
            Keahlian &<br/>
            <span className="italic text-gradient">Teknologi</span>
          </h2>
          <p className="font-body text-charcoal/50 mt-4 max-w-md mx-auto">
            Tools dan teknologi yang saya gunakan sehari-hari untuk menciptakan produk digital terbaik.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, idx) => {
            const colors = colorMap[skill.category];
            return (
              <div
                key={skill.category}
                className="bg-white rounded-2xl p-6 border border-charcoal/5 shadow-sm card-hover"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: colors.bg, color: colors.text }}
                >
                  {iconMap[skill.category]}
                </div>

                <h3 className="font-display text-lg font-semibold text-charcoal mb-4">
                  {skill.category}
                </h3>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2">
                  {skill.items.map(item => (
                    <span
                      key={item}
                      className="font-body text-xs px-3 py-1.5 rounded-full border font-medium"
                      style={{ borderColor: colors.border + '30', color: colors.text, backgroundColor: colors.bg }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Marquee */}
        <div className="mt-16 overflow-hidden relative">
          <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-cream to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-cream to-transparent pointer-events-none" />
          <div className="flex gap-8 animate-[marquee_20s_linear_infinite]" style={{
            animation: 'marquee 25s linear infinite',
          }}>
            {[...['Figma', 'React', 'Vue.js', 'Tailwind', 'TypeScript', 'Node.js', 'PostgreSQL', 'Firebase', 'Vite', 'GSAP', 'Framer', 'Git'], ...['Figma', 'React', 'Vue.js', 'Tailwind', 'TypeScript', 'Node.js', 'PostgreSQL', 'Firebase', 'Vite', 'GSAP', 'Framer', 'Git']].map((item, i) => (
              <span key={i} className="font-display text-3xl font-bold text-charcoal/8 whitespace-nowrap flex-shrink-0">
                {item}
              </span>
            ))}
          </div>
          <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
        </div>
      </div>
    </section>
  );
}

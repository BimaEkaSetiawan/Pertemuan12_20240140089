import { useState, useEffect, useRef } from 'react';
import { projects } from '../data/portfolio';

function ProjectCard({ project, index }) {
  return (
    <div
      className="group card-hover bg-white rounded-2xl overflow-hidden border border-charcoal/5 shadow-sm"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Preview area */}
      <div className="h-52 relative overflow-hidden flex items-center justify-center" style={{ backgroundColor: project.bgColor }}>
        {/* Decorative shapes */}
        <div className="absolute top-4 right-4 w-16 h-16 rounded-full opacity-30" style={{ backgroundColor: project.color }} />
        <div className="absolute bottom-4 left-4 w-10 h-10 rounded-full opacity-20" style={{ backgroundColor: project.color }} />
        
        {/* Project number */}
        <span className="font-display text-8xl font-bold opacity-[0.07] text-charcoal select-none">
          {String(project.id).padStart(2, '0')}
        </span>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: project.color + 'E6' }}>
          <span className="font-body text-white text-sm font-medium flex items-center gap-2">
            Lihat Detail
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10"/>
            </svg>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <span className="font-mono text-xs text-charcoal/40 uppercase tracking-wider">{project.category}</span>
          <span className="font-mono text-xs text-charcoal/30">{project.year}</span>
        </div>
        <h3 className="font-display text-xl font-semibold text-charcoal mb-2 group-hover:text-rust transition-colors">
          {project.title}
        </h3>
        <p className="font-body text-sm text-charcoal/55 leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map(tag => (
            <span
              key={tag}
              className="font-mono text-xs px-3 py-1 rounded-full border"
              style={{ borderColor: project.color + '40', color: project.color }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('Semua');
  const ref = useRef(null);

  const categories = ['Semua', 'UI/UX + Frontend', 'Web App', 'E-Commerce', 'Mobile App Design', 'Brand + Website', 'Content Platform'];

  const filtered = filter === 'Semua' ? projects : projects.filter(p => p.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="py-24 md:py-36 bg-charcoal/[0.02]">
      <div ref={ref} className="section-reveal max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-px bg-rust" />
              <span className="font-mono text-rust text-xs tracking-widest uppercase">Portofolio</span>
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
              Proyek<br/>
              <span className="italic text-gradient">Pilihan</span>
            </h2>
          </div>
          <p className="font-body text-charcoal/50 text-sm max-w-xs">
            Koleksi karya terbaik saya, dari desain UI hingga pengembangan web fullstack.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-body text-sm px-4 py-2 rounded-full transition-all duration-200 ${
                filter === cat
                  ? 'bg-charcoal text-cream shadow-md'
                  : 'bg-white border border-charcoal/10 text-charcoal/60 hover:border-charcoal/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View all CTA */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-2 font-body text-sm text-charcoal/50 hover:text-rust transition-colors">
            <span className="w-10 h-px bg-current" />
            Tampilkan Semua Proyek
            <span className="w-10 h-px bg-current" />
          </button>
        </div>
      </div>
    </section>
  );
}

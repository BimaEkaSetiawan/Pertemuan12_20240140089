import { personalInfo } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-charcoal/10 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-display text-2xl font-bold">
            <span className="text-gradient">BE</span>
          </span>
          <span className="text-charcoal/20">·</span>
          <span className="font-body text-sm text-charcoal/40">{personalInfo.name}</span>
        </div>
        <p className="font-mono text-xs text-charcoal/30 text-center">
          © 2024 Dibuat dengan React + Vite + Tailwind CSS
        </p>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-sage animate-pulse" />
          <span className="font-mono text-xs text-sage">Available for work</span>
        </div>
      </div>
    </footer>
  );
}

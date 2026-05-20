import { useState, useRef, useEffect } from 'react';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-24 md:py-36">
      <div ref={ref} className="section-reveal max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-px bg-rust" />
            <span className="font-mono text-rust text-xs tracking-widest uppercase">Kontak</span>
            <div className="w-12 h-px bg-rust" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal">
            Mari Berkolaborasi<br/>
            <span className="italic text-gradient">Bersama</span>
          </h2>
          <p className="font-body text-charcoal/50 mt-4 max-w-md mx-auto">
            Punya proyek menarik? Saya siap mendengar dan mewujudkan ide Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Info cards */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            {[
              { icon: '✉', label: 'Email', value: personalInfo.email },
              { icon: '📍', label: 'Lokasi', value: personalInfo.location },
              { icon: '⏰', label: 'Waktu Respons', value: 'Kurang dari 24 jam' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-4 bg-white rounded-2xl p-5 border border-charcoal/5 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-rust/10 text-xl flex items-center justify-center flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="font-mono text-xs text-charcoal/40 uppercase tracking-wider">{item.label}</p>
                  <p className="font-body text-sm text-charcoal font-medium mt-0.5">{item.value}</p>
                </div>
              </div>
            ))}

            {/* Social links */}
            <div className="bg-charcoal rounded-2xl p-6 mt-2">
              <p className="font-body text-cream/60 text-sm mb-4">Temukan saya di sini:</p>
              <div className="flex gap-3">
                {[
                  { name: 'LinkedIn', symbol: 'in' },
                  { name: 'GitHub', symbol: 'gh' },
                  { name: 'Dribbble', symbol: 'db' },
                  { name: 'Behance', symbol: 'be' },
                ].map(s => (
                  <button
                    key={s.name}
                    title={s.name}
                    className="w-10 h-10 rounded-xl bg-white/10 hover:bg-rust text-cream font-mono text-xs font-bold transition-colors duration-200"
                  >
                    {s.symbol}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl border border-charcoal/5 shadow-sm p-8">
              {sent && (
                <div className="mb-6 bg-sage/15 border border-sage/30 rounded-xl p-4 flex items-center gap-3">
                  <span className="text-sage text-xl">✓</span>
                  <p className="font-body text-sm text-sage font-medium">Pesan terkirim! Saya akan segera membalas.</p>
                </div>
              )}

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                {['name', 'email'].map(field => (
                  <div key={field}>
                    <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-wider mb-2">
                      {field === 'name' ? 'Nama Lengkap *' : 'Email *'}
                    </label>
                    <input
                      type={field === 'email' ? 'email' : 'text'}
                      value={form[field]}
                      onChange={e => setForm({ ...form, [field]: e.target.value })}
                      placeholder={field === 'name' ? 'John Doe' : 'john@email.com'}
                      className="w-full font-body text-sm bg-cream/50 border border-charcoal/10 rounded-xl px-4 py-3 focus:outline-none focus:border-rust focus:bg-white transition-all"
                    />
                  </div>
                ))}
              </div>

              <div className="mb-4">
                <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-wider mb-2">Subjek</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={e => setForm({ ...form, subject: e.target.value })}
                  placeholder="Diskusi proyek website..."
                  className="w-full font-body text-sm bg-cream/50 border border-charcoal/10 rounded-xl px-4 py-3 focus:outline-none focus:border-rust focus:bg-white transition-all"
                />
              </div>

              <div className="mb-6">
                <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-wider mb-2">Pesan *</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Halo, saya ingin mendiskusikan proyek..."
                  className="w-full font-body text-sm bg-cream/50 border border-charcoal/10 rounded-xl px-4 py-3 focus:outline-none focus:border-rust focus:bg-white transition-all resize-none"
                />
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-charcoal text-cream font-body font-medium py-4 rounded-xl hover:bg-rust transition-colors duration-300 flex items-center justify-center gap-2 shadow-lg"
              >
                Kirim Pesan
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { useStore } from '../store';
import { SettingsPanel } from './SettingsPanel';
import { ArrowRight, Code, Cpu, Globe } from 'lucide-react';
import { translations } from '../locales';

export function UI() {
  const setHoveredItem = useStore(state => state.setHoveredItem);
  const themeColor = useStore(state => state.themeColor);
  const lang = useStore(state => state.language);
  const setLanguage = useStore(state => state.setLanguage);
  const t = translations[lang];

  return (
    <div className="relative z-10 w-full min-h-screen text-white font-sans flex flex-col md:flex-row pointer-events-none">
      
      {/* Top Right Language Switch */}
      <div className="absolute top-8 right-8 z-50 flex gap-2 pointer-events-auto">
        <button 
          onClick={() => setLanguage('en')}
          className={`px-3 py-1 text-xs font-mono font-bold uppercase transition-all rounded-full border ${lang === 'en' ? 'bg-white text-black border-white' : 'bg-black/40 text-white/50 border-white/20 hover:text-white hover:border-white/50 backdrop-blur-md'}`}
        >
          EN
        </button>
        <button 
          onClick={() => setLanguage('vi')}
          className={`px-3 py-1 text-xs font-mono font-bold uppercase transition-all rounded-full border ${lang === 'vi' ? 'bg-white text-black border-white' : 'bg-black/40 text-white/50 border-white/20 hover:text-white hover:border-white/50 backdrop-blur-md'}`}
        >
          VI
        </button>
      </div>

      {/* Left fixed rail */}
      <div className="md:w-32 p-8 flex flex-row md:flex-col justify-between items-center border-b md:border-b-0 md:border-r border-white/10 glass-panel">
        <div className="font-mono text-xs uppercase tracking-[0.2em] -rotate-90 origin-center hidden md:block mt-24 whitespace-nowrap opacity-50">
          SANG DESIGN • EST 2026
        </div>
        <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center font-bold pointer-events-auto">
          SD
        </div>
      </div>

      {/* Main Content scrollable */}
      <div className="flex-1 overflow-x-hidden p-8 md:p-12 lg:p-16 overflow-y-auto pointer-events-auto flex flex-col">
        
        {/* Top Navigation */}
        <nav className="relative z-20 flex justify-between items-center w-full mb-12">
          <div className="text-xs tracking-[0.4em] font-black uppercase border-l-2 pl-4" style={{ borderColor: themeColor }}>{t.systemStatus}</div>
          <ul className="flex space-x-8 md:space-x-12 text-[10px] tracking-[0.3em] font-bold uppercase hidden md:flex">
            <li style={{ color: themeColor }}>{t.nav.projects}</li>
            <li className="hover:text-white/80 cursor-pointer transition-colors" onPointerEnter={() => setHoveredItem('settings')} onPointerLeave={() => setHoveredItem(null)}>{t.nav.lab}</li>
            <li className="hover:text-white/80 cursor-pointer transition-colors">{t.nav.about}</li>
            <li className="hover:text-white/80 cursor-pointer transition-colors" onPointerEnter={() => setHoveredItem('contact')} onPointerLeave={() => setHoveredItem(null)}>{t.nav.contact}</li>
          </ul>
        </nav>

        <header className="max-w-4xl pt-10 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="mb-4">
              <span className="inline-block px-3 py-1 text-black text-[10px] font-black uppercase tracking-widest" style={{ backgroundColor: themeColor }}>{t.hero.badge}</span>
            </div>
            <h1 className="text-6xl md:text-[120px] lg:text-[140px] font-black tracking-tighter uppercase leading-[0.8] mb-8">
              Sang<br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1.5px white' }}>Design</span>
            </h1>
            <p className="mt-8 text-slate-400 max-w-sm text-sm leading-relaxed tracking-wide">
              {t.hero.desc}
            </p>
            <div className="mt-12 flex items-center space-x-6">
              <div 
                className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center transition-all cursor-pointer hover:border-white"
                onPointerEnter={() => setHoveredItem('project')} 
                onPointerLeave={() => setHoveredItem(null)}
              >
                <div className="w-2 h-2 bg-white rounded-full transition-colors" style={{ backgroundColor: themeColor }}></div>
              </div>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold">{t.hero.explore}</span>
            </div>
          </motion.div>
        </header>

        <section className="mt-32 max-w-5xl">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-2xl font-semibold tracking-tight uppercase">{t.projects.title}</h3>
            <div className="flex-1 h-[1px] bg-white/10" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: t.projects[1].title, desc: t.projects[1].desc, icon: <Cpu className="w-6 h-6" /> },
              { title: t.projects[2].title, desc: t.projects[2].desc, icon: <Globe className="w-6 h-6" /> },
              { title: t.projects[3].title, desc: t.projects[3].desc, icon: <Code className="w-6 h-6" /> },
            ].map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: i * 0.1 + 0.2 }}
                onPointerEnter={() => setHoveredItem('project')}
                onPointerLeave={() => setHoveredItem(null)}
                className="group p-8 rounded-2xl bg-black/20 backdrop-blur-md border border-white/10 hover:bg-black/40 transition-all cursor-pointer flex flex-col justify-between aspect-square"
              >
                <div style={{ color: themeColor }} className="mb-8 overflow-hidden inline-block w-fit">
                   <div className="transition-transform duration-500 group-hover:-translate-y-full group-hover:scale-90">
                     {p.icon}
                   </div>
                </div>
                
                <div>
                  <h4 className="text-xl font-bold mb-2 group-hover:tracking-wide transition-all">{p.title}</h4>
                  <p className="text-sm opacity-50 mb-6">{p.desc}</p>
                </div>
                
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300" style={{ color: themeColor }}>
                  <span>{t.projects.deploy}</span> <ArrowRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="mt-32 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 md:p-16 rounded-[40px] bg-gradient-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-100 transition-opacity duration-1000" style={{ color: themeColor }}>
              <Code className="w-24 h-24" />
            </div>
            <h3 className="text-3xl md:text-5xl font-black tracking-tighter uppercase mb-6 relative z-10 whitespace-pre-line">
              {t.contact.title.replace(' ', '\n')}
            </h3>
            <p className="opacity-60 max-w-md mb-10 relative z-10">
              {t.contact.desc}
            </p>
            <button 
              onPointerEnter={() => setHoveredItem('contact')}
              onPointerLeave={() => setHoveredItem(null)}
              className="px-8 py-4 bg-white text-black font-semibold rounded-full uppercase tracking-widest text-sm hover:scale-105 transition-transform hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] relative z-10"
            >
              {t.contact.button}
            </button>
          </motion.div>
        </section>

        {/* Bottom Bar / Status */}
        <footer className="relative z-20 mt-32 flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-t border-white/5 pt-12 pb-8">
          <div className="flex flex-col md:flex-row space-y-8 md:space-y-0 md:space-x-16">
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2">{t.footer.statusKey}</div>
              <div className="text-xs font-bold">{t.footer.statusValue}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2">{t.footer.locationKey}</div>
              <div className="text-xs font-bold">{t.footer.locationValue}</div>
            </div>
            <div>
              <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2">{t.footer.timeKey}</div>
              <div className="text-xs font-bold font-mono">22:45:01 GMT+7</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="w-16 md:w-32 h-px bg-white/20"></div>
            <div className="text-[10px] font-black tracking-[0.5em] uppercase text-white/50">{t.footer.scroll}</div>
          </div>
        </footer>
      </div>

      <SettingsPanel />
      
      {/* Decorative Labels */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 vertical-rl rotate-180 hidden xl:flex flex-col items-center space-y-4 pointer-events-none z-20">
        <span className="text-[10px] uppercase tracking-[0.5em] text-white/20 font-bold whitespace-nowrap">Digital Architect // Sang Design // 2026</span>
      </div>

      {/* Global styles for glassmorphism */}
      <style>{`
        .glass-panel {
          background: rgba(10, 10, 10, 0.4);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
        }
        .vertical-rl {
          writing-mode: vertical-rl;
        }
      `}</style>
    </div>
  );
}

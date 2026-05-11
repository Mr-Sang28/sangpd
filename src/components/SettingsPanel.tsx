import { Settings, X } from 'lucide-react';
import { useStore } from '../store';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { translations } from '../locales';

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  
  const themeColor = useStore(state => state.themeColor);
  const setThemeColor = useStore(state => state.setThemeColor);
  const wireframe = useStore(state => state.wireframe);
  const setWireframe = useStore(state => state.setWireframe);
  const particleDensity = useStore(state => state.particleDensity);
  const setParticleDensity = useStore(state => state.setParticleDensity);
  const setHoveredItem = useStore(state => state.setHoveredItem);
  const language = useStore(state => state.language);
  const setLanguage = useStore(state => state.setLanguage);

  const colors = ['#00ffc8', '#ff0055', '#7b00ff', '#facc15', '#0099ff'];
  const t = translations[language].settings;

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        onPointerEnter={() => setHoveredItem('settings')}
        onPointerLeave={() => setHoveredItem(null)}
        className="fixed bottom-8 right-8 z-50 p-4 bg-white/5 backdrop-blur-md rounded-full border border-white/10 text-white hover:bg-white/15 transition-colors"
      >
        <Settings className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="fixed bottom-8 right-24 z-50 w-72 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-white"
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-mono text-sm uppercase tracking-widest text-[#00ffc8]" style={{ color: themeColor }}>{t.title}</h3>
              <button onClick={() => setIsOpen(false)} className="text-white/50 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 pointer-events-auto">
              {/* Language Switch */}
              <div 
                onPointerEnter={() => setHoveredItem('settings')}
                onPointerLeave={() => setHoveredItem(null)}
                className="flex items-center justify-between"
              >
                <label className="text-xs uppercase tracking-wider text-white/50">{t.lang}</label>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setLanguage('en')}
                    className={`px-2 py-1 text-xs font-mono font-bold uppercase transition-colors rounded ${language === 'en' ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white/80'}`}
                  >
                    EN
                  </button>
                  <button 
                    onClick={() => setLanguage('vi')}
                    className={`px-2 py-1 text-xs font-mono font-bold uppercase transition-colors rounded ${language === 'vi' ? 'bg-white/20 text-white' : 'text-white/40 hover:text-white/80'}`}
                  >
                    VI
                  </button>
                </div>
              </div>

              {/* Theme Color */}
              <div 
                onPointerEnter={() => setHoveredItem('settings')}
                onPointerLeave={() => setHoveredItem(null)}
                className="space-y-3"
              >
                <label className="text-xs uppercase tracking-wider text-white/50">{t.color}</label>
                <div className="flex gap-2">
                  {colors.map(c => (
                    <button 
                      key={c}
                      onClick={() => setThemeColor(c)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${c === themeColor ? 'border-white scale-110' : 'border-transparent hover:scale-105'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              {/* Wireframe */}
              <div 
                onPointerEnter={() => setHoveredItem('settings')}
                onPointerLeave={() => setHoveredItem(null)}
                className="flex items-center justify-between"
              >
                <label className="text-xs uppercase tracking-wider text-white/50">{t.wireframe}</label>
                <button 
                  onClick={() => setWireframe(!wireframe)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors ${wireframe ? 'bg-white/30' : 'bg-white/10'}`}
                  style={{ backgroundColor: wireframe ? themeColor : undefined }}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${wireframe ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              {/* Particle Density */}
              <div 
                onPointerEnter={() => setHoveredItem('settings')}
                onPointerLeave={() => setHoveredItem(null)}
                className="space-y-3"
              >
                <label className="text-xs uppercase tracking-wider text-white/50">{t.density}</label>
                <input 
                  type="range" 
                  min="0" max="1000" step="50"
                  value={particleDensity}
                  onChange={(e) => setParticleDensity(Number(e.target.value))}
                  className="w-full accent-white"
                  style={{ accentColor: themeColor }}
                />
                <div className="text-right font-mono text-xs text-white/50">{particleDensity} pts</div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useState } from 'react';
import { SYMPTOMS, FailureSymptom } from '../types';
import { ShieldAlert, CheckCircle, Wrench, AlertTriangle, ArrowRight, Phone, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function SymptomChecker() {
  const [activeSymptom, setActiveSymptom] = useState<FailureSymptom | null>(null);

  return (
    <section id="troubleshoot" className="bg-[#0c0c0c] py-24 sm:py-32 scroll-mt-20 border-t border-zinc-900/60 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block rounded-full bg-orange-600/10 text-orange-400 border border-orange-600/20 px-4 py-1.5 text-xs font-bold tracking-widest uppercase">
            KARACHI REPAIR CENTER
          </span>
          <h2 className="mt-4 text-3xl font-black text-white sm:text-5xl tracking-tight uppercase">
            Having Trouble? <span className="text-orange-500">Diagnose</span> in 2 Seconds
          </h2>
          <p className="mt-4 text-zinc-400 font-medium">
            If your air compressor is experiencing issues, select a malfunction symptom from our expert diagnostics below to instantly evaluate the standard root cause and immediate solution action.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <h4 className="text-xs font-bold text-[#D7E2EA]/40 uppercase tracking-widest mb-6 text-center font-mono">Common Symptoms & Fault Diagnostics</h4>
          
          <div className="space-y-4">
            {SYMPTOMS.map((sym) => {
              const isActive = activeSymptom?.id === sym.id;
              return (
                <div
                  key={sym.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isActive
                      ? 'bg-[#15161a] border-orange-500/60 shadow-2xl shadow-orange-500/5'
                      : 'bg-[#111215] border-zinc-900 hover:border-zinc-800/80'
                  }`}
                >
                  <button
                    onClick={() => setActiveSymptom(isActive ? null : sym)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer"
                    id={`btn-symptom-${sym.id}`}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`rounded-xl p-3 transition-colors shrink-0 ${
                        isActive ? 'bg-orange-600 text-white' : 'bg-zinc-900 border border-zinc-800/40 text-zinc-500'
                      }`}>
                        <AlertTriangle size={20} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <span className={`text-base sm:text-lg font-black transition-colors ${isActive ? 'text-white' : 'text-zinc-200'}`}>
                            {sym.symptomName}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider ${
                            sym.urgency === 'Critical'
                              ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
                              : 'bg-amber-500/15 text-amber-400 border border-amber-500/20'
                          }`}>
                            {sym.urgency}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className={`p-1.5 rounded-full transition-all duration-300 ${
                      isActive 
                        ? 'bg-orange-600/15 text-orange-500 rotate-180' 
                        : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'
                    }`}>
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-zinc-900/40 space-y-4">
                          <div className="bg-zinc-950/60 p-5 rounded-xl border border-zinc-900 space-y-4">
                            <div>
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-500 block">Identify Root Cause:</span>
                              <p className="text-[#D7E2EA] text-sm sm:text-base mt-1 font-semibold leading-relaxed">
                                {sym.likelyCause}
                              </p>
                            </div>
                            
                            <hr className="border-zinc-900" />
                            
                            <div>
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-500 block">Recommended Action / Solution:</span>
                              <p className="text-white text-sm sm:text-base mt-1 font-semibold leading-relaxed bg-[#0c0c0c] border border-zinc-900 p-4 rounded-xl italic">
                                {sym.solution}
                              </p>
                            </div>
                          </div>

                          <div className="bg-zinc-950/90 p-5 rounded-xl border border-zinc-900/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div>
                              <h6 className="font-extrabold text-white text-sm">Need on-site technical assistance in Karachi?</h6>
                              <p className="text-xs text-zinc-500 mt-0.5 font-medium">Our rapid diagnostics team can visit your site in Karachi and repair on-site.</p>
                            </div>
                            
                            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                              <a
                                href="tel:00000000000"
                                className="flex items-center justify-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white text-xs font-black px-4 py-2.5 rounded-lg uppercase tracking-wider transition-all w-full sm:w-auto"
                              >
                                <Phone size={12} className="text-orange-500" />
                                Call Support
                              </a>
                              
                              <a
                                href={`https://wa.me/00000000000?text=Asalam-o-Alikum%20I%20have%20an%20issue%20with%20my%20compressor%20causing%20"${encodeURIComponent(sym.symptomName)}"%20could%20you%20please%20help%20me%3F`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-1.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-black px-4 py-2.5 rounded-lg uppercase tracking-wider transition-all w-full sm:w-auto"
                              >
                                Ask on WhatsApp →
                              </a>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}

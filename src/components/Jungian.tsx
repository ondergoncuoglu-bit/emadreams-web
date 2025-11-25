import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const Jungian: React.FC = () => {
    const { isNight } = useTheme();

    return (
        <section className="py-20 px-4 relative z-10 overflow-hidden">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1"
                >
                    <div className={`aspect-square rounded-full overflow-hidden border-4 ${isNight ? 'border-purple-500/30' : 'border-blue-500/30'}`}>
                        {/* Placeholder for Jung Portrait */}
                        <div className={`w-full h-full flex items-center justify-center text-6xl ${isNight ? 'bg-white/5' : 'bg-blue-100'}`}>
                            🧠
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex-1 text-center md:text-left"
                >
                    <h2 className={`text-3xl md:text-4xl font-bold mb-6 font-mystic ${isNight ? 'text-white' : 'text-blue-900'}`}>
                        Jungyen Psikoloji
                    </h2>
                    <p className={`text-lg mb-6 leading-relaxed ${isNight ? 'text-gray-300' : 'text-slate-700'}`}>
                        "Görünüşünüz, yalnızca kalbinize baktığınızda berraklaşır. Dışarı bakan düş görür, içeri bakan uyanır."
                    </p>
                    <p className={`mb-8 ${isNight ? 'text-gray-400' : 'text-slate-600'}`}>
                        EmaDreams, Carl Jung'un analitik psikolojisi temel alınarak tasarlandı. Gölge, Anima/Animus ve Bireyselleşme kavramları üzerinden rüyalarınızdaki gizli mesajları çözmenize yardımcı olur.
                    </p>
                    <button className={`px-8 py-3 rounded-full border transition-all ${isNight
                            ? 'border-white/30 text-white hover:bg-white/10'
                            : 'border-blue-600 text-blue-600 hover:bg-blue-50'
                        }`}>
                        Daha Fazla Bilgi
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Jungian;

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { Check } from 'lucide-react';

const Pricing: React.FC = () => {
    const { isNight } = useTheme();

    return (
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
                <h2 className={`text-3xl md:text-4xl font-bold text-center mb-16 font-mystic ${isNight ? 'text-white' : 'text-blue-900'}`}>
                    Premium Planlar
                </h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Monthly */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className={`p-8 rounded-3xl backdrop-blur-md border flex flex-col ${isNight
                                ? 'bg-white/5 border-white/10'
                                : 'bg-white/40 border-white/60'
                            }`}
                    >
                        <h3 className={`text-2xl font-bold mb-2 ${isNight ? 'text-white' : 'text-slate-800'}`}>Aylık</h3>
                        <div className="text-4xl font-bold mb-6 text-purple-500">₺59<span className="text-lg text-gray-400 font-normal">/ay</span></div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['Sınırsız AI Analizi', 'Detaylı Yorumlar', 'Reklamsız Deneyim'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <Check size={20} className="text-green-500" />
                                    <span className={isNight ? 'text-gray-300' : 'text-slate-600'}>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <button className={`w-full py-4 rounded-xl font-bold transition-all ${isNight
                                ? 'bg-white/10 hover:bg-white/20 text-white'
                                : 'bg-blue-100 hover:bg-blue-200 text-blue-700'
                            }`}>
                            Başla
                        </button>
                    </motion.div>

                    {/* Yearly */}
                    <motion.div
                        whileHover={{ y: -10 }}
                        className={`p-8 rounded-3xl backdrop-blur-md border flex flex-col relative overflow-hidden ${isNight
                                ? 'bg-gradient-to-br from-purple-900/40 to-blue-900/40 border-purple-500/50'
                                : 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-400/50'
                            }`}
                    >
                        <div className="absolute top-0 right-0 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-bl-xl">
                            EN POPÜLER
                        </div>
                        <h3 className={`text-2xl font-bold mb-2 ${isNight ? 'text-white' : 'text-slate-800'}`}>Yıllık</h3>
                        <div className="text-4xl font-bold mb-2 text-yellow-500">₺499<span className="text-lg text-gray-400 font-normal">/yıl</span></div>
                        <div className="text-sm text-green-400 mb-6">2 ay bedava!</div>
                        <ul className="space-y-4 mb-8 flex-1">
                            {['Tüm Aylık Özellikler', 'Öncelikli Destek', 'Özel İçerikler', 'Rüya İstatistikleri'].map((item, i) => (
                                <li key={i} className="flex items-center gap-3">
                                    <Check size={20} className="text-yellow-500" />
                                    <span className={isNight ? 'text-gray-300' : 'text-slate-600'}>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:opacity-90 transition-opacity shadow-lg shadow-purple-500/30">
                            Ücretsiz Dene
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Pricing;

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { Brain, BookOpen, Map, Sparkles, Activity, Globe } from 'lucide-react';

const features = [
    {
        icon: <Brain size={32} />,
        title: "AI Rüya Analizi",
        desc: "Yapay zeka destekli derinlikli Jungyen rüya yorumları ile bilinçdışınızı keşfedin."
    },
    {
        icon: <BookOpen size={32} />,
        title: "Rüya Günlüğü",
        desc: "Rüyalarınızı sesli veya yazılı olarak kaydedin, sembollerinizi takip edin."
    },
    {
        icon: <Map size={32} />,
        title: "Kahraman'ın Yolculuğu",
        desc: "Joseph Campbell'ın monomit haritasında kendi yerinizi ve aşamanızı görün."
    },
    {
        icon: <Sparkles size={32} />,
        title: "Sembol Sözlüğü",
        desc: "Arketipsel sembollerin anlamlarını ve kişisel hayatınızdaki yansımalarını öğrenin."
    },
    {
        icon: <Activity size={32} />,
        title: "Psikolojik Aşama",
        desc: "Bireyselleşme sürecinizi ve psikolojik gelişim aşamalarınızı izleyin."
    },
    {
        icon: <Globe size={32} />,
        title: "Çift Dil Desteği",
        desc: "Türkçe ve İngilizce dil seçenekleri ile evrensel bir deneyim."
    }
];

const Features: React.FC = () => {
    const { isNight } = useTheme();

    return (
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-6xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`text-3xl md:text-4xl font-bold text-center mb-16 font-mystic ${isNight ? 'text-white' : 'text-blue-900'}`}
                >
                    Özellikler
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className={`p-8 rounded-3xl backdrop-blur-md border transition-all duration-300 group ${isNight
                                    ? 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-purple-500/50'
                                    : 'bg-white/40 border-white/60 hover:bg-white/60 hover:border-blue-400/50'
                                }`}
                        >
                            <div className={`mb-6 p-4 rounded-2xl inline-block transition-colors ${isNight
                                    ? 'bg-purple-900/30 text-purple-300 group-hover:bg-purple-800/50 group-hover:text-purple-200'
                                    : 'bg-blue-100 text-blue-600 group-hover:bg-blue-200 group-hover:text-blue-700'
                                }`}>
                                {feature.icon}
                            </div>
                            <h3 className={`text-xl font-bold mb-3 ${isNight ? 'text-white' : 'text-slate-800'}`}>
                                {feature.title}
                            </h3>
                            <p className={`leading-relaxed ${isNight ? 'text-gray-400' : 'text-slate-600'}`}>
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;

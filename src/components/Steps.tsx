import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const steps = [
    { num: 1, title: "Rüyanı Kaydet", desc: "Sesli veya yazılı olarak rüyanı anlat." },
    { num: 2, title: "AI Analizi", desc: "Yapay zeka rüyanı Jungyen perspektifle analiz eder." },
    { num: 3, title: "Sembolleri Keşfet", desc: "Rüyandaki arketipleri ve sembolleri öğren." },
    { num: 4, title: "Yolculuğu İzle", desc: "Bireyselleşme haritasında ilerlemeni gör." }
];

const Steps: React.FC = () => {
    const { isNight } = useTheme();

    return (
        <section className="py-20 px-4 relative z-10">
            <div className="max-w-4xl mx-auto">
                <h2 className={`text-3xl md:text-4xl font-bold text-center mb-16 font-mystic ${isNight ? 'text-white' : 'text-blue-900'}`}>
                    Nasıl Çalışır?
                </h2>

                <div className="relative">
                    {/* Connecting Line */}
                    <div className={`absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 hidden md:block ${isNight ? 'bg-white/10' : 'bg-blue-200'}`} />

                    <div className="space-y-12 md:space-y-24">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                <div className="flex-1 text-center md:text-left">
                                    <h3 className={`text-2xl font-bold mb-2 ${isNight ? 'text-white' : 'text-slate-800'}`}>
                                        {step.title}
                                    </h3>
                                    <p className={`${isNight ? 'text-gray-400' : 'text-slate-600'}`}>
                                        {step.desc}
                                    </p>
                                </div>

                                <div className="relative z-10">
                                    <div className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold border-4 transition-colors ${isNight
                                            ? 'bg-purple-900 border-purple-500 text-white'
                                            : 'bg-white border-blue-500 text-blue-600'
                                        }`}>
                                        {step.num}
                                    </div>
                                </div>

                                <div className="flex-1 hidden md:block" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Steps;

import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const PhoneMockup: React.FC<{ delay: number; image: string }> = ({ delay, image }) => {
    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.8 }}
            className="relative mx-auto"
            style={{ width: 280, height: 580 }}
        >
            {/* Phone Frame */}
            <div className={`absolute inset-0 rounded-[3rem] border-8 border-slate-900 bg-slate-900 shadow-2xl overflow-hidden z-10`}>
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-20" />

                {/* Screen Content */}
                <div className="w-full h-full relative overflow-hidden">
                    <img
                        src={image}
                        alt="App Screenshot"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* Reflection/Glass effect */}
            <div className="absolute inset-0 rounded-[3rem] border-4 border-white/10 pointer-events-none z-30" />
        </motion.div>
    );
};

const Mockups: React.FC = () => {
    const { isNight } = useTheme();

    return (
        <section className="py-20 px-4 relative z-10 overflow-hidden">
            <div className="max-w-6xl mx-auto">
                <h2 className={`text-3xl md:text-4xl font-bold text-center mb-16 font-mystic ${isNight ? 'text-white' : 'text-blue-900'}`}>
                    Uygulama Önizleme
                </h2>

                <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-20">
                    <PhoneMockup delay={0} image="/images/screen-splash.png" />
                    <div className="hidden md:block -mt-20">
                        <PhoneMockup delay={0.2} image="/images/screen-journey.png" />
                    </div>
                    <PhoneMockup delay={0.4} image="/images/screen-knowledge.png" />
                </div>
            </div>
        </section>
    );
};

export default Mockups;

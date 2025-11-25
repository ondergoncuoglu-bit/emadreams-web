import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { Download, Play } from 'lucide-react';

const Hero: React.FC = () => {
    const { isNight } = useTheme();
    const [clickCount, setClickCount] = React.useState(0);

    const handleLogoClick = () => {
        setClickCount(prev => prev + 1);
        if (clickCount + 1 === 3) {
            alert("🌌 You found the secret galaxy portal! (Easter Egg)");
            setClickCount(0);
        }
    };

    return (
        <section className="min-h-screen flex flex-col items-center justify-center relative px-4 pt-20">
            {/* Main Content */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="text-center z-10 max-w-4xl"
            >
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    onClick={handleLogoClick}
                    className={`mb-8 inline-block p-6 rounded-full backdrop-blur-lg border cursor-pointer hover:scale-110 transition-transform ${isNight ? 'bg-white/5 border-white/10' : 'bg-white/30 border-white/40'}`}
                >
                    {/* Logo Visual from Splash Screen */}
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/20 shadow-lg shadow-purple-500/20">
                        <img
                            src="/images/screen-splash.png"
                            alt="EmaDreams Logo"
                            className="w-full h-full object-cover scale-150"
                        />
                    </div>
                </motion.div>

                <h1 className="text-5xl md:text-7xl font-bold font-mystic mb-6 tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 animate-gradient">
                    EmaDreams
                </h1>

                <h2 className={`text-2xl md:text-3xl mb-4 font-light ${isNight ? 'text-blue-200' : 'text-blue-800'}`}>
                    Rüyalarınızın Gizemli Evrenine Yolculuk
                </h2>

                <p className={`text-lg md:text-xl mb-10 max-w-2xl mx-auto ${isNight ? 'text-gray-400' : 'text-gray-600'}`}>
                    Jung Psikolojisi ile AI Destekli Rüya Analizi. Bilinçdışının kapılarını aralayın.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="https://testflight.apple.com/join/8j91ev5Z"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 px-8 py-4 rounded-full font-semibold transition-all ${isNight
                            ? 'bg-white text-black hover:bg-gray-200'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                            }`}
                    >
                        <Download size={20} />
                        App Store
                    </motion.a>

                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="https://play.google.com/store/apps/details?id=com.emadreams.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center gap-3 px-8 py-4 rounded-full font-semibold backdrop-blur-md border transition-all ${isNight
                            ? 'bg-white/10 border-white/20 hover:bg-white/20 text-white'
                            : 'bg-white/40 border-white/60 hover:bg-white/60 text-blue-900'
                            }`}
                    >
                        <Play size={20} />
                        Google Play
                    </motion.a>
                </div>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-50"
            >
                <div className={`w-6 h-10 border-2 rounded-full flex justify-center p-1 ${isNight ? 'border-white' : 'border-slate-800'}`}>
                    <div className={`w-1 h-2 rounded-full ${isNight ? 'bg-white' : 'bg-slate-800'}`} />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;

import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Instagram, Twitter, Mail } from 'lucide-react';

const Footer: React.FC = () => {
    const { isNight } = useTheme();

    return (
        <footer className={`py-12 px-4 relative z-10 border-t ${isNight ? 'bg-black/20 border-white/5' : 'bg-white/40 border-slate-200'}`}>
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

                <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold font-mystic mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
                        EmaDreams
                    </h3>
                    <p className={`text-sm ${isNight ? 'text-gray-500' : 'text-slate-500'}`}>
                        © 2025 EmaDreams - Ethnica
                    </p>
                </div>

                <div className="flex gap-6">
                    <a href="#" className={`transition-colors ${isNight ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}>
                        Gizlilik Politikası
                    </a>
                    <a href="#" className={`transition-colors ${isNight ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'}`}>
                        Kullanım Şartları
                    </a>
                </div>

                <div className="flex gap-4">
                    <a href="mailto:emadreamsjournal@gmail.com" className={`p-2 rounded-full transition-colors ${isNight ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>
                        <Mail size={20} />
                    </a>
                    <a href="#" className={`p-2 rounded-full transition-colors ${isNight ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>
                        <Instagram size={20} />
                    </a>
                    <a href="#" className={`p-2 rounded-full transition-colors ${isNight ? 'bg-white/5 hover:bg-white/10 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>
                        <Twitter size={20} />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

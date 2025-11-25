import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import Background from './components/Background';
import Hero from './components/Hero';
import Features from './components/Features';
import Steps from './components/Steps';
import Jungian from './components/Jungian';
import Mockups from './components/Mockups';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import { Moon, Sun } from 'lucide-react';

const ThemeToggle = () => {
  const { isNight, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className={`fixed top-6 right-6 z-50 p-3 rounded-full backdrop-blur-md transition-all duration-300 ${isNight ? 'bg-white/10 text-yellow-400 hover:bg-white/20' : 'bg-black/5 text-orange-500 hover:bg-black/10'}`}
    >
      {isNight ? <Moon size={24} /> : <Sun size={24} />}
    </button>
  );
};

const Content = () => {
  const { isNight } = useTheme();
  return (
    <div className={`min-h-screen transition-colors duration-1000 ${isNight ? 'text-white' : 'text-slate-900'}`}>
      <Background />
      <ThemeToggle />

      <main className="container mx-auto px-4 py-20">
        <div className="h-screen flex items-center justify-center">
          <h1 className="text-6xl font-bold font-mystic text-center">
            EmaDreams
            <span className="block text-2xl mt-4 font-sans font-normal opacity-80">
              Rüyalarınızın Gizemli Evrenine Yolculuk
            </span>
          </h1>
        </div>
        <Hero />
        <Features />
        <Steps />
        <Jungian />
        <Mockups />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Content />
    </ThemeProvider>
  );
}

export default App;

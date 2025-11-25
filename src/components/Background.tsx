import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';

const Background: React.FC = () => {
    const { isNight } = useTheme();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
    const y2 = useTransform(scrollY, [0, 1000], [0, -100]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let stars: { x: number; y: number; size: number; opacity: number; speed: number }[] = [];

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initStars();
        };

        const initStars = () => {
            stars = [];
            const numStars = Math.floor((canvas.width * canvas.height) / 3000); // Density
            for (let i = 0; i < numStars; i++) {
                stars.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    size: Math.random() * 2,
                    opacity: Math.random(),
                    speed: Math.random() * 0.05 + 0.01,
                });
            }
        };

        const drawStars = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Only draw stars if it's night or transitioning
            // We can control global opacity via CSS/Framer, but drawing logic can remain

            ctx.fillStyle = 'white';
            stars.forEach(star => {
                ctx.globalAlpha = star.opacity * (isNight ? 1 : 0.2); // Dim stars in day
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();

                // Twinkle effect
                star.opacity += (Math.random() - 0.5) * 0.05;
                if (star.opacity < 0.1) star.opacity = 0.1;
                if (star.opacity > 1) star.opacity = 1;

                // Movement
                star.y -= star.speed;
                if (star.y < 0) star.y = canvas.height;
            });

            animationFrameId = requestAnimationFrame(drawStars);
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        drawStars();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isNight]);

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden transition-colors duration-1000 ease-in-out"
            style={{
                background: isNight
                    ? 'linear-gradient(to bottom, #0a0a1a, #1a1a3a)'
                    : 'linear-gradient(to bottom, #e0f2fe, #f0f9ff)'
            }}
        >
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
            />

            {/* Floating Elements (Orbs/Planets) */}
            <motion.div
                style={{ y: y1 }}
                className={`absolute top-20 left-20 w-64 h-64 rounded-full blur-3xl opacity-30 transition-colors duration-1000 ${isNight ? 'bg-purple-600' : 'bg-blue-400'}`}
            />
            <motion.div
                style={{ y: y2 }}
                className={`absolute bottom-40 right-20 w-96 h-96 rounded-full blur-3xl opacity-20 transition-colors duration-1000 ${isNight ? 'bg-blue-600' : 'bg-orange-300'}`}
            />
        </div>
    );
};

export default Background;

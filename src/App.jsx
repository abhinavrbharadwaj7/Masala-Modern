import React, { useEffect, Suspense } from 'react';
import Lenis from '@studio-freight/lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero from './components/Hero';
import ChaiStream from './components/ChaiStream';
import SpiceParallax from './components/SpiceParallax';
import MenuDistortion from './components/MenuDistortion';
import HorizontalScroll from './components/HorizontalScroll';
import Navigation from './components/Navigation';
import Cursor from './components/Cursor';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

function App() {

    useEffect(() => {
        // Initialize Lenis for smooth scrolling
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Refresh ScrollTrigger after a slight delay to ensure layout is settled
        // This fixes the "empty space" issue caused by pinning calculations happening before styles fully apply
        const timer = setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);

        return () => {
            lenis.destroy();
            clearTimeout(timer);
        }
    }, []);

    return (
        // Changed overflow-hidden to overflow-x-hidden to avoid clipping vertical scroll content
        <div className="bg-deep-charcoal text-white min-h-screen relative overflow-x-hidden selection:bg-neon-pink selection:text-black cursor-none">

            {/* Preloader must be outside Suspense to show immediately */}
            <Preloader />

            <div className="film-grain"></div>
            <Cursor />
            <Navigation />
            <ChaiStream />

            <main>
                <Suspense fallback={<div className="h-screen w-full bg-deep-charcoal"></div>}>
                    <Hero />
                </Suspense>

                <Suspense fallback={<div className="h-screen w-full bg-black"></div>}>
                    <SpiceParallax />
                </Suspense>

                <Suspense fallback={<div className="h-screen w-full bg-deep-charcoal"></div>}>
                    <MenuDistortion />
                </Suspense>

                <HorizontalScroll />
            </main>

            <Footer />
        </div>
    );
}

export default App;

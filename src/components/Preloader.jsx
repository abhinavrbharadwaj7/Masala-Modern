import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Preloader = () => {
    const [counter, setCounter] = useState(0);
    const containerRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline();

        // Counter Animation
        let currentCount = 0;
        const interval = setInterval(() => {
            currentCount += Math.floor(Math.random() * 10) + 1;
            if (currentCount > 100) currentCount = 100;
            setCounter(currentCount);

            if (currentCount === 100) {
                clearInterval(interval);
                tl.play();
            }
        }, 30);

        tl.pause();

        tl.to(textRef.current, {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: "power4.in",
            delay: 0.5
        })
            .to(containerRef.current, {
                height: 0,
                duration: 1.5,
                ease: "expo.inOut",
                onComplete: () => {
                    gsap.set(containerRef.current, { display: 'none' });
                }
            });

        return () => clearInterval(interval);
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[99999] bg-neon-pink flex items-center justify-center overflow-hidden">
            <div ref={textRef} className="flex flex-col items-center">
                <h1 className="text-[15vw] font-devanagari text-deep-charcoal leading-none">
                    {counter}%
                </h1>
                <p className="text-deep-charcoal font-body tracking-widest uppercase mt-4">
                    Brewing Experience
                </p>
            </div>
        </div>
    );
};

export default Preloader;

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ChaiStream = () => {
    const pathRef = useRef(null);
    const dropRef = useRef(null);
    const svgRef = useRef(null);

    useEffect(() => {
        const path = pathRef.current;
        // const drop = dropRef.current; // Simplified for now to avoid dependency issues with MotionPathPlugin

        if (path) {
            const length = path.getTotalLength();

            // Initial State
            gsap.set(path, {
                strokeDasharray: length,
                strokeDashoffset: length,
            });

            // Simple Draw
            gsap.to(path, {
                strokeDashoffset: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: 'body',
                    start: 'top top',
                    end: 'bottom bottom',
                    scrub: 0.1,
                }
            });

            // Ambient Pulse
            gsap.to(path, {
                strokeWidth: 4,
                repeat: -1,
                yoyo: true,
                duration: 1.2,
                ease: "sine.inOut"
            });
        }

    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full z-40 pointer-events-none mix-blend-screen layer-blur">
            <svg
                ref={svgRef}
                className="w-full h-full filter drop-shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                preserveAspectRatio="none"
                viewBox="0 0 100 100"
            >
                <path
                    ref={pathRef}
                    d="M 50 0 C 55 20 45 40 50 60 C 55 80 45 90 50 100"
                    fill="none"
                    stroke="#FFD700"
                    strokeWidth="2"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                />
            </svg>
        </div>
    );
};

export default ChaiStream;

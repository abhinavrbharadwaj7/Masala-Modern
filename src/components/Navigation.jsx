import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState(null);
    const menuRef = useRef(null);

    // High-end imagery for cinematic feel
    const menuItems = [
        {
            label: 'MENU',
            img: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1517244683847-745431d51edf&w=1600&fit=cover',
            sub: 'Culinary Avant-Garde'
        },
        {
            label: 'RESERVATIONS',
            img: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1559339352-11d035aa65de&w=1600&fit=cover',
            sub: 'Secure Your Table'
        },
        {
            label: 'OUR STORY',
            img: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1556910103-1c02745a30bf&w=1600&fit=cover',
            sub: 'Tradition Meets Chaos'
        },
        {
            label: 'CONTACT',
            img: 'https://images.weserv.nl/?url=images.unsplash.com/photo-1552566626-52f8b828add9&w=1600&fit=cover',
            sub: 'Get In Touch'
        }
    ];

    // Toggle Menu Animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            if (isOpen) {
                // Open: Expand Circle 
                // Increased to 200% to cover tall mobile screens
                gsap.to(menuRef.current, {
                    clipPath: "circle(200% at calc(100% - 2rem) 2rem)",
                    duration: 1.2,
                    ease: "power4.inOut",
                    pointerEvents: 'all'
                });

                // Stagger Text Reveal
                gsap.fromTo(".nav-text",
                    { y: 120, rotate: 5, opacity: 0 },
                    {
                        y: 0,
                        rotate: 0,
                        opacity: 1,
                        stagger: 0.05,
                        duration: 1,
                        ease: "power3.out",
                        delay: 0.3
                    }
                );

                // Fade in secondary UI
                gsap.to(".nav-meta", { opacity: 1, duration: 1, delay: 0.6 });

            } else {
                // Close: Shrink Circle
                gsap.to(menuRef.current, {
                    clipPath: "circle(2rem at calc(100% - 3rem) 3rem)",
                    duration: 0.8,
                    ease: "power4.inOut",
                    pointerEvents: 'none'
                });
            }
        });

        return () => ctx.revert();
    }, [isOpen]);

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed top-8 right-8 z-[100] w-14 h-14 flex flex-col justify-center items-center gap-1.5 mix-blend-difference hover:scale-110 transition-transform duration-500 group"
                aria-label="Toggle Menu"
            >
                <div className={`w-8 h-[2px] bg-white transition-all duration-500 ease-in-out ${isOpen ? 'rotate-45 translate-y-2.5 bg-neon-pink' : 'group-hover:w-full'}`}></div>
                <div className={`w-8 h-[2px] bg-white transition-all duration-500 ease-in-out ${isOpen ? 'opacity-0' : 'group-hover:w-4'}`}></div>
                <div className={`w-8 h-[2px] bg-white transition-all duration-500 ease-in-out ${isOpen ? '-rotate-45 -translate-y-2.5 bg-neon-pink' : 'group-hover:w-full'}`}></div>
            </button>

            {/* Menu Container */}
            <nav
                ref={menuRef}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black text-white overflow-hidden"
                style={{ clipPath: "circle(2rem at calc(100% - 3rem) 3rem)", pointerEvents: 'none' }}
            >
                {/* 1. Cinematic Background Layer */}
                <div className="absolute inset-0 z-0 bg-neutral-900">
                    {/* Default Noise Texture */}
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/noise.png')]"></div>

                    {/* Image Reveal Layer */}
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-700 ease-out ${hoveredIndex === index ? 'opacity-40' : 'opacity-0'}`}
                        >
                            <img
                                src={item.img}
                                alt=""
                                className={`w-full h-full object-cover transition-transform duration-[2000ms] ease-out ${hoveredIndex === index ? 'scale-105' : 'scale-100'}`}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                        </div>
                    ))}
                </div>

                {/* 2. Content Layer */}
                <div className="relative z-10 container mx-auto px-4 flex flex-col md:flex-row h-full">

                    {/* Left Meta Info */}
                    <div className="hidden md:flex flex-col justify-between py-20 w-1/4 nav-meta opacity-0">
                        <div className="text-sm font-mono tracking-widest text-neutral-500">
                            COORD<br />
                            40.7128° N<br />
                            74.0060° W
                        </div>
                        <div className="text-sm font-mono tracking-widest text-neutral-500">
                            EST. 2024<br />
                            NYC / BOMBAY
                        </div>
                    </div>

                    {/* Center Navigation Links */}
                    <div className="flex-1 flex flex-col justify-center items-start md:pl-20">
                        {menuItems.map((item, index) => (
                            <div
                                key={item.label}
                                className="relative group overflow-hidden py-2"
                                onMouseEnter={() => setHoveredIndex(index)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                {/* Animated Subtitle */}
                                <div className={`text-xs md:text-sm font-mono text-neon-pink mb-1 tracking-widest transition-all duration-300 transform ${hoveredIndex === index ? 'translate-x-2 opacity-100' : 'opacity-0 -translate-x-2'}`}>
                                    0{index + 1} — {item.sub}
                                </div>

                                {/* Main Title */}
                                <a
                                    href={`#${item.label.toLowerCase().replace(' ', '')}`}
                                    className="nav-text block text-5xl md:text-9xl font-devanagari font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-neutral-400 to-neutral-600 transition-all duration-500 group-hover:text-white group-hover:translate-x-4"
                                    style={{ WebkitTextStroke: hoveredIndex === index ? '0px' : '1px rgba(255,255,255,0.2)' }}
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </div>
                        ))}
                    </div>

                    {/* Right Socials */}
                    <div className="md:w-1/4 py-10 md:py-20 flex flex-col justify-end items-end nav-meta opacity-0">
                        <div className="flex gap-4 md:gap-8 font-mono text-xs md:text-sm tracking-widest rotate-0 md:-rotate-90 origin-bottom-right translate-x-0 md:translate-x-8">
                            <a href="#" className="hover:text-neon-pink transition-colors">INSTAGRAM</a>
                            <a href="#" className="hover:text-neon-pink transition-colors">LINKEDIN</a>
                            <a href="#" className="hover:text-neon-pink transition-colors">EMAIL</a>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navigation;

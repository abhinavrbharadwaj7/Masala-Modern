import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScroll = () => {
    const sectionRef = useRef(null);
    const triggerRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const mm = gsap.matchMedia();
            const sections = gsap.utils.toArray('.h-item');

            // DESKTOP: Horizontal Scroll
            mm.add("(min-width: 768px)", () => {
                // Set container width explicitly for desktop
                gsap.set(triggerRef.current, { width: sections.length * 100 + "vw", flexDirection: "row" });

                const scrollTween = gsap.to(sections, {
                    xPercent: -100 * (sections.length - 1),
                    ease: "none",
                    scrollTrigger: {
                        trigger: triggerRef.current,
                        pin: true,
                        scrub: 1,
                        end: "+=3000",
                        invalidateOnRefresh: true,
                    }
                });

                // Desktop Parallax & Reveals
                sections.forEach((section, i) => {
                    const img = section.querySelector('.parallax-img');
                    if (img) {
                        gsap.fromTo(img,
                            { scale: 1.2, xPercent: -10 },
                            {
                                xPercent: 10,
                                scrollTrigger: {
                                    trigger: section,
                                    start: "left center",
                                    end: "right center",
                                    containerAnimation: scrollTween,
                                    scrub: true
                                }
                            }
                        );
                    }

                    const text = section.querySelectorAll('.reveal-text');
                    if (text.length > 0) {
                        gsap.fromTo(text,
                            { opacity: 0, y: 50, skewY: 5 },
                            {
                                opacity: 1,
                                y: 0,
                                skewY: 0,
                                stagger: 0.1,
                                duration: 0.8,
                                ease: "power3.out",
                                scrollTrigger: {
                                    trigger: section,
                                    start: "left center",
                                    end: "right center",
                                    containerAnimation: scrollTween,
                                    toggleActions: "play reverse play reverse"
                                }
                            }
                        );
                    }
                });
            });

            // MOBILE: Vertical Stack
            mm.add("(max-width: 767px)", () => {
                // Reset container to vertical
                gsap.set(triggerRef.current, { width: "100%", flexDirection: "column", height: "auto" });

                // Simple Fade Ins for Mobile
                sections.forEach((section) => {
                    const text = section.querySelectorAll('.reveal-text');
                    if (text.length > 0) {
                        gsap.fromTo(text,
                            { opacity: 0, y: 30 },
                            {
                                opacity: 1,
                                y: 0,
                                stagger: 0.1,
                                duration: 0.8,
                                scrollTrigger: {
                                    trigger: section,
                                    start: "top 85%",
                                    toggleActions: "play none none reverse"
                                }
                            }
                        );
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const specials = [
        {
            title: "Vada Pav 2.0",
            desc: "Spiced potato fritter, brioche bun, garlic chutney dust.",
            price: "$18",
            img: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&q=80&w=1000",
            bg: "bg-[#1a0f0f]"
        },
        {
            title: "Truffle Naan",
            desc: "Black truffle oil, parmesan, native chives, gold flakes.",
            price: "$24",
            img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=1000",
            bg: "bg-[#0f111a]"
        },
        {
            title: "Panni Puri Shot",
            desc: "Crispy spheres, mint-cilantro water, tamarind glaze, vodka float.",
            price: "$14",
            img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=1000",
            bg: "bg-[#0f1a10]"
        },
        {
            title: "Chai Creme Brulee",
            desc: "Masala chai infused custard, caramelized raw sugar, cardamom foam.",
            price: "$16",
            img: "https://images.unsplash.com/photo-1488477181946-6428a029177b?auto=format&fit=crop&q=80&w=1000",
            bg: "bg-[#180f1a]"
        },
    ];

    return (
        <section ref={sectionRef} className="relative overflow-hidden bg-deep-charcoal">
            {/* Height needs to be auto on mobile to allow stacking */}
            <div ref={triggerRef} className="h-scroll-container flex md:h-screen w-full">
                {specials.map((item, i) => (
                    <div key={i} className={`h-item w-full md:w-screen h-[80vh] md:h-full flex flex-col md:flex-row items-center justify-center p-0 md:p-20 relative border-b md:border-b-0 md:border-r border-white/5`}>

                        {/* Background Tint */}
                        <div className={`absolute inset-0 z-0 ${item.bg} opacity-100`}>
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/noise.png')]"></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center h-full order-2 md:order-1">
                            <span className="reveal-text text-gold-chai text-xs md:text-sm tracking-[0.3em] uppercase mb-2 md:mb-4 block font-mono">Chef's Table / 0{i + 1}</span>
                            <h2 className="reveal-text text-5xl md:text-8xl lg:text-9xl font-devanagari text-white mb-4 md:mb-6 leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">{item.title}</h2>
                            <p className="reveal-text text-lg md:text-2xl font-body text-neutral-300 max-w-lg mb-6 md:mb-8 font-light border-l-2 border-neon-pink pl-6 italic">{item.desc}</p>
                            <div className="reveal-text flex items-center gap-6">
                                <span className="text-3xl md:text-4xl text-neon-pink font-devanagari">{item.price}</span>
                                <button className="px-6 py-2 border border-white/20 rounded-full text-sm uppercase tracking-widest hover:bg-white hover:text-black transition-colors duration-300">Order Now</button>
                            </div>
                        </div>

                        {/* Image */}
                        <div className="relative z-10 w-full md:w-1/2 h-[40vh] md:h-full flex items-center justify-center p-6 md:p-10 order-1 md:order-2">
                            <div className="w-full h-full max-w-sm md:max-w-md aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl relative group">
                                <img src={item.img} alt={item.title} className="parallax-img w-[120%] h-[120%] object-cover absolute top-0 left-0" />
                                <div className="absolute inset-0 border border-white/20 rounded-2xl pointer-events-none"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default HorizontalScroll;

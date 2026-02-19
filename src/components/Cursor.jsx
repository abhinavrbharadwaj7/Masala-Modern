import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const Cursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);
    const [isHovering, setIsHovering] = useState(false);
    const [isTouch, setIsTouch] = useState(false);

    useEffect(() => {
        // Check for touch device on mount
        const checkTouch = () => {
            setIsTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
        };
        checkTouch();
        window.addEventListener('resize', checkTouch);

        if (isTouch) return;

        // Move Cursor Logic with high performance
        const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.1, ease: "power3" });
        const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.1, ease: "power3" });
        const xToFollower = gsap.quickTo(followerRef.current, "x", { duration: 0.6, ease: "power3" });
        const yToFollower = gsap.quickTo(followerRef.current, "y", { duration: 0.6, ease: "power3" });

        const moveCursor = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
            xToFollower(e.clientX);
            yToFollower(e.clientY);
        };

        // Magnetic Hover Logic
        const handleMouseEnter = () => setIsHovering(true);
        const handleMouseLeave = () => setIsHovering(false);

        // Attach listeners to all interactive elements
        const addListeners = () => {
            const interactives = document.querySelectorAll('a, button, .interactive');
            interactives.forEach(el => {
                el.addEventListener('mouseenter', handleMouseEnter);
                el.addEventListener('mouseleave', handleMouseLeave);
            });
        };

        const removeListeners = () => {
            const interactives = document.querySelectorAll('a, button, .interactive');
            interactives.forEach(el => {
                el.removeEventListener('mouseenter', handleMouseEnter);
                el.removeEventListener('mouseleave', handleMouseLeave);
            });
        };

        window.addEventListener('mousemove', moveCursor);
        addListeners();

        // Re-attach listeners when DOM changes (simple observer)
        const observer = new MutationObserver(addListeners);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('resize', checkTouch);
            window.removeEventListener('mousemove', moveCursor);
            removeListeners();
            observer.disconnect();
        };
    }, [isTouch]);

    // Animate Hover State
    useEffect(() => {
        if (isTouch || !cursorRef.current || !followerRef.current) return;

        if (isHovering) {
            gsap.to(followerRef.current, {
                scale: 3,
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                borderColor: 'transparent',
                duration: 0.3
            });
            gsap.to(cursorRef.current, {
                scale: 0,
                duration: 0.3
            });
        } else {
            gsap.to(followerRef.current, {
                scale: 1,
                backgroundColor: 'transparent',
                borderColor: '#ff007f', // neon-pink
                duration: 0.3
            });
            gsap.to(cursorRef.current, {
                scale: 1,
                duration: 0.3
            });
        }
    }, [isHovering, isTouch]);

    if (isTouch) return null;

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-3 h-3 bg-neon-pink rounded-full pointer-events-none z-[9999] mix-blend-difference -translate-x-1/2 -translate-y-1/2"
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-8 h-8 border border-neon-pink rounded-full pointer-events-none z-[9998] mix-blend-difference -translate-x-1/2 -translate-y-1/2 transition-transform ease-out"
            />
        </>
    );
};

export default Cursor;

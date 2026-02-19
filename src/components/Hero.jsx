import React, { useRef, useMemo, useLayoutEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const Particles = ({ count = 500 }) => {
    const mesh = useRef();
    const light = useRef();

    const particles = useMemo(() => {
        const temp = [];
        for (let i = 0; i < count; i++) {
            const time = Math.random() * 100;
            const factor = Math.random() * 100 + 20;
            const speed = Math.random() * 0.01 + 0.005; // Slightly faster movement
            const x = Math.random() * 10 - 5; // Spread wider
            const y = Math.random() * 10 - 5;
            const z = Math.random() * 10 - 5;

            temp.push({ time, factor, speed, x, y, z });
        }
        return temp;
    }, [count]);

    const dummy = useMemo(() => new THREE.Object3D(), []);

    useFrame((state) => {
        particles.forEach((particle, i) => {
            let { time, factor, speed, x, y, z } = particle;

            // Update time
            time = particle.time += speed / 2;

            // Movement logic (gentle floating)
            const s = Math.cos(time);
            dummy.position.set(
                x + Math.cos((time / 10) * factor) + (Math.sin(time * 1) * factor) / 10,
                y + Math.sin((time / 10) * factor) + (Math.cos(time * 2) * factor) / 10,
                z + Math.cos((time / 10) * factor) + (Math.sin(time * 3) * factor) / 10
            );

            // Rotate particles
            dummy.rotation.set(s * 5, s * 5, s * 5);
            dummy.scale.set(s, s, s);

            dummy.updateMatrix();
            mesh.current.setMatrixAt(i, dummy.matrix);
        });
        mesh.current.instanceMatrix.needsUpdate = true;
    });

    return (
        <>
            <pointLight ref={light} distance={40} intensity={8} color="#D4AF37" />
            <instancedMesh ref={mesh} args={[null, null, count]}>
                <dodecahedronGeometry args={[0.05, 0]} /> {/* Small geometry for particles */}
                <meshPhongMaterial color="#D4AF37" transparent opacity={0.8} /> {/* Gold particles */}
            </instancedMesh>
        </>
    );
};

const Hero = () => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const subTextRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(textRef.current, {
                y: 150,
                skewY: 10,
                opacity: 0,
                duration: 1.8,
                ease: "power4.out",
                delay: 0.2
            })
                .from(subTextRef.current, {
                    y: 50,
                    opacity: 0,
                    duration: 1,
                    ease: "power2.out"
                }, "-=1");

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="h-screen w-full relative overflow-hidden bg-deep-charcoal">

            {/* 3D Background */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 10], fov: 40 }}>
                    <fog attach="fog" args={['#121212', 5, 20]} />
                    <ambientLight intensity={0.5} />
                    <Particles count={300} />
                    {/* Slightly removed Environmental preset to rely on manual lighting for "Dark Mode" feel */}
                </Canvas>
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-transparent to-transparent z-10 pointer-events-none"></div>

            <div className="relative z-20 h-full flex flex-col items-center justify-center text-center mix-blend-screen pointer-events-none">
                <h1 ref={textRef} className="text-[15vw] md:text-[12rem] font-devanagari text-neon-pink leading-[0.85] tracking-tighter opacity-90 blur-[1px]">
                    MASALA <br /> MODERN
                </h1>
                <p ref={subTextRef} className="text-xl md:text-3xl mt-8 font-body tracking-[0.5em] uppercase text-gold-chai border-t border-b border-gold-chai py-4 px-10">
                    Immersive Indian Cuisine
                </p>
            </div>
        </section>
    );
};

export default Hero;

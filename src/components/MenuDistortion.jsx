import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

const SafeLiquidImage = ({ index, imgUrl, title }) => {
    const meshRef = useRef();
    const materialRef = useRef();
    const [texture, setTexture] = useState(null);
    const [hasError, setHasError] = useState(false);

    // Load texture manually to avoid Suspense/Error Boundary crashes
    useEffect(() => {
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');
        loader.load(
            imgUrl,
            (loadedTexture) => {
                loadedTexture.colorSpace = THREE.SRGBColorSpace;
                setTexture(loadedTexture);
            },
            undefined, // onProgress
            (err) => {
                console.error("Error loading texture:", imgUrl, err);
                setHasError(true);
            }
        );
    }, [imgUrl]);

    // Shader uniforms
    const uniforms = useMemo(() => ({
        uTime: { value: 0 },
        uHover: { value: 0 },
        uTexture: { value: null }, // Will update when loaded
        uColor: { value: new THREE.Color(index % 2 === 0 ? '#FF007F' : '#D4AF37') } // Fallback color
    }), [index]);

    // Update uniform when texture loads
    useEffect(() => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTexture.value = texture;
            materialRef.current.needsUpdate = true;
        }
    }, [texture]);

    useFrame((state) => {
        const { clock } = state;
        if (materialRef.current) {
            materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
        }
    });

    const handlePointerOver = () => {
        if (materialRef.current) {
            gsap.to(materialRef.current.uniforms.uHover, {
                value: 1,
                duration: 0.5,
                ease: "power2.out"
            });
        }
    };

    const handlePointerOut = () => {
        if (materialRef.current) {
            gsap.to(materialRef.current.uniforms.uHover, {
                value: 0,
                duration: 0.5,
                ease: "power2.out"
            });
        }
    };

    const vertexShader = `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uHover;

        void main() {
            vUv = uv;
            vec3 pos = position;
            
            // Subtle breathing
             pos.z += sin(pos.x * 2.0 + uTime) * 0.05 * uHover;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
    `;

    const fragmentShader = `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uHover;
        uniform sampler2D uTexture;
        uniform vec3 uColor;

        void main() {
            vec2 uv = vUv;
            
            // Liquid distortion effect
            float wave = sin(uv.y * 10.0 + uTime) * 0.02 * uHover;
            float waveX = cos(uv.x * 10.0 + uTime) * 0.02 * uHover;
            
            vec2 distortedUV = uv + vec2(wave, waveX);
            
            vec4 textureColor = texture2D(uTexture, distortedUV);
            
            // If texture is transparent or invalid (fallback), use color
            // This is a simplified check; usually check uniform uTexture validity outside shader logic or mix
            
            gl_FragColor = textureColor;
        }
    `;

    // Fallback shader if no texture
    const fallbackFragmentShader = `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uHover;
        uniform vec3 uColor;

        void main() {
             vec2 uv = vUv;
             float wave = sin(uv.y * 10.0 + uTime) * 0.02 * uHover;
             
             float strength = step(0.5, mod(uv.x * 10.0 + wave, 1.0));
             vec3 color = mix(uColor, uColor * 0.5, strength);
             
             gl_FragColor = vec4(color, 1.0);
        }
    `;

    return (
        <mesh
            ref={meshRef}
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
        >
            <planeGeometry args={[5, 3.5, 32, 32]} />
            <shaderMaterial
                ref={materialRef}
                vertexShader={vertexShader}
                fragmentShader={(!texture || hasError) ? fallbackFragmentShader : fragmentShader}
                uniforms={uniforms}
                side={THREE.DoubleSide}
            />
            <Text
                position={[0, 0, 0.2]}
                fontSize={0.4}
                color="white"
                anchorX="center"
                anchorY="middle"
                textAlign="center"
            >
                {title.toUpperCase()}
            </Text>
        </mesh>
    );
};

const MenuDistortion = () => {

    const menuItems = [
        { id: 1, title: "Tandoori\nCauliflower", img: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&q=80&w=800" },
        { id: 2, title: "Lamb\nRogan Josh", img: "https://images.unsplash.com/photo-1585937421612-70a008356f36?auto=format&fit=crop&q=80&w=800" },
        { id: 3, title: "Pani Puri\nShots", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800" },
        { id: 4, title: "Masala\nDosa", img: "https://images.unsplash.com/photo-1630384060421-a4323ce56d0d?auto=format&fit=crop&q=80&w=800" }
    ];

    return (
        <section className="min-h-screen bg-deep-charcoal py-20 relative z-30">
            <h2 className="text-center text-6xl md:text-8xl font-devanagari mb-20 text-white">
                <span className="text-neon-pink">LIQUID</span> MENU
            </h2>
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-10">
                {menuItems.map((item) => (
                    <div key={item.id} className="h-96 w-full relative border border-neutral-800 rounded-lg overflow-hidden group">
                        <Canvas camera={{ position: [0, 0, 3] }}>
                            <ambientLight intensity={1} />
                            <SafeLiquidImage index={item.id} imgUrl={item.img} title={item.title} />
                        </Canvas>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MenuDistortion;

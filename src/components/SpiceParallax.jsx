import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

// Background particle system (WebGL)
const StarField = () => {
    const group = useRef();
    useFrame(() => {
        if (group.current) group.current.rotation.y -= 0.0005;
    });

    // Create random stars
    const stars = React.useMemo(() => {
        const temp = [];
        for (let i = 0; i < 1000; i++) {
            const x = (Math.random() - 0.5) * 30;
            const y = (Math.random() - 0.5) * 30;
            const z = (Math.random() - 0.5) * 10;
            temp.push(<mesh key={i} position={[x, y, z]}>
                <sphereGeometry args={[0.02, 8, 8]} />
                <meshBasicMaterial color="#555" transparent opacity={0.6} />
            </mesh>)
        }
        return temp;
    }, []);

    return <group ref={group}>{stars}</group>;
}

const SpiceCard = ({ spice, index }) => {
    const [imgSrc, setImgSrc] = useState(spice.img);
    const [hasError, setHasError] = useState(false);

    const handleError = () => {
        if (!hasError) {
            // First fallback: Use a reliable placeholder service with text
            setImgSrc(`https://placehold.co/600x600/${spice.hex}/${spice.textHex}?text=${spice.name}`);
            setHasError(true);
        }
    };

    return (
        <div className="relative group w-full h-64 md:h-80 perspective-1000">
            <div className="relative w-full h-full transform transition-transform duration-500 hover:scale-105 hover:-rotate-2 cursor-pointer">

                {/* Glow Effect */}
                <div className={`absolute inset-0 ${spice.color} opacity-20 group-hover:opacity-40 blur-2xl transition-opacity duration-300`}></div>

                {/* Card Container */}
                <div className="relative w-full h-full overflow-hidden rounded-2xl border border-white/10 bg-deep-charcoal shadow-2xl flex flex-col">
                    <div className={`w-full h-4/5 relative ${spice.color} bg-opacity-10`}>
                        <img
                            src={imgSrc}
                            alt={spice.name}
                            className="w-full h-full object-cover"
                            loading="eager"
                            onError={handleError}
                        />
                    </div>
                    <div className="h-1/5 flex items-center justify-center bg-black/50 backdrop-blur-md">
                        <p className="text-white font-body tracking-[0.2em] font-bold text-sm md:text-lg uppercase">
                            {spice.name}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const SpiceParallax = () => {
    // 100% Reliable Wikimedia Commons URLs
    const spices = [
        {
            name: "Cardamom",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Cardamom_pods.jpg/600px-Cardamom_pods.jpg",
            color: "bg-green-500",
            hex: "10B981", // Green for placeholder
            textHex: "FFFFFF"
        },
        {
            name: "Turmeric",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Curcuma_longa_roots.jpg/600px-Curcuma_longa_roots.jpg",
            color: "bg-yellow-500",
            hex: "EAB308", // Yellow
            textHex: "000000"
        },
        {
            name: "Clove",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Cloves_dried.jpg/640px-Cloves_dried.jpg",
            color: "bg-red-900",
            hex: "7F1D1D", // Red
            textHex: "FFFFFF"
        },
        {
            name: "Star Anise",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Star_Anise.jpg/640px-Star_Anise.jpg",
            color: "bg-orange-800",
            hex: "9A3412", // Orange
            textHex: "FFFFFF"
        },
        {
            name: "Chili",
            img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Red_Hot_Chili_Peppers.jpg/640px-Red_Hot_Chili_Peppers.jpg",
            color: "bg-red-600",
            hex: "DC2626", // Red
            textHex: "FFFFFF"
        }
    ];

    return (
        <section className="min-h-screen w-full bg-black relative z-20 overflow-hidden py-20 flex flex-col justify-center">

            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-deep-charcoal to-black z-0 pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-20">
                <div className="mb-16 text-center">
                    <h2 className="text-6xl md:text-9xl font-devanagari text-white/10 select-none leading-none">
                        ESSENCE
                    </h2>
                    <h2 className="text-6xl md:text-9xl font-devanagari text-neon-pink mt-[-20px] md:mt-[-40px] select-none mix-blend-screen leading-none">
                        SPICES
                    </h2>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 justify-items-center">
                    {spices.map((spice, i) => (
                        <SpiceCard key={i} spice={spice} index={i} />
                    ))}
                </div>
            </div>

            {/* WebGL Stars */}
            <div className="absolute inset-0 z-0 opacity-50">
                <Canvas camera={{ position: [0, 0, 5] }}>
                    <StarField />
                </Canvas>
            </div>
        </section>
    );
};

export default SpiceParallax;

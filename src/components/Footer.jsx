import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black text-white py-20 px-5 md:px-20 relative z-30 overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-neutral-800 pt-10">

                {/* Brand Column */}
                <div className="md:col-span-4 flex flex-col justify-between h-full">
                    <div>
                        <h2 className="text-6xl md:text-8xl font-devanagari text-neon-pink leading-none mb-6">
                            MASALA <br /> MODERN
                        </h2>
                        <p className="text-neutral-400 max-w-sm">
                            Reimagining Indian cuisine with a touch of avant-garde absurdity and deep-rooted tradition.
                        </p>
                    </div>
                    <div className="mt-10 md:mt-0">
                        <p className="text-sm text-neutral-600 uppercase tracking-widest">
                            © 2024 Masala Modern. All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Links Column */}
                <div className="md:col-span-2 md:col-start-6">
                    <h3 className="text-gold-chai uppercase tracking-widest mb-6 text-sm">Explore</h3>
                    <ul className="space-y-4">
                        {['Menu', 'Reservations', 'Private Dining', 'Gift Cards', 'Careers'].map((item) => (
                            <li key={item}>
                                <a href="#" className="text-xl hover:text-neon-pink transition-colors duration-300">
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact Column */}
                <div className="md:col-span-3">
                    <h3 className="text-gold-chai uppercase tracking-widest mb-6 text-sm">Visit Us</h3>
                    <address className="not-italic text-xl text-neutral-300 space-y-2">
                        <p>123 Spice Route,</p>
                        <p>Culinary District, NY 10013</p>
                        <br />
                        <a href="tel:+12125550199" className="block hover:text-white transition-colors">+1 (212) 555-0199</a>
                        <a href="mailto:hello@masalamodern.com" className="block hover:text-white transition-colors">hello@masalamodern.com</a>
                    </address>
                </div>

                {/* Socials / Hours */}
                <div className="md:col-span-2">
                    <h3 className="text-gold-chai uppercase tracking-widest mb-6 text-sm">Hours</h3>
                    <div className="space-y-4 text-neutral-300">
                        <p><span className="block text-white">Mon-Thu</span> 5pm - 11pm</p>
                        <p><span className="block text-white">Fri-Sat</span> 5pm - 1am</p>
                        <p><span className="block text-white">Sun</span> Brunch 11am - 4pm</p>
                    </div>
                </div>

            </div>

            <div className="mt-20 pt-20 border-t border-neutral-900 border-dashed flex justify-between items-end">
                <h1 className="text-[12vw] leading-none font-devanagari opacity-10 select-none pointer-events-none">
                    NAMASTE
                </h1>
            </div>
        </footer>
    );
};

export default Footer;

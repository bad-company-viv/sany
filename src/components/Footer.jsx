import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const cols = gsap.utils.toArray('.footer-col');
            const bottomBar = gsap.utils.toArray('.footer-bottom');

            gsap.fromTo(cols,
                { y: 40, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 90%",
                        once: true
                    }
                }
            );

            gsap.fromTo(bottomBar,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 1,
                    delay: 0.4,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 90%",
                        once: true
                    }
                }
            );
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer ref={footerRef} className="bg-neutral-50 text-dark border-t border-neutral-200 pt-24 pb-12 px-8 z-20 relative">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                <div className="md:col-span-1 footer-col opacity-0">
                    <Link to="/" className="mb-8 p-4 bg-white rounded-lg border border-neutral-200 w-fit block hover:border-primary/50 transition-colors shadow-sm">
                        <img src="/logo.webp" alt="SANY.in Logo" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform duration-500 cursor-pointer" />
                    </Link>
                    <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                        Building the future with industry-leading machinery designed for extreme performance and reliability.
                    </p>
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 hover:bg-primary hover:text-white transition-colors cursor-pointer flex items-center justify-center shadow-sm">
                            in
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 hover:bg-primary hover:text-white transition-colors cursor-pointer flex items-center justify-center shadow-sm">
                            tw
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 hover:bg-primary hover:text-white transition-colors cursor-pointer flex items-center justify-center shadow-sm">
                            fb
                        </div>
                    </div>
                </div>

                <div className="footer-col opacity-0">
                    <h4 className="text-lg font-bold mb-6">Machinery</h4>
                    <ul className="space-y-4 text-neutral-400 text-sm">
                        <li><Link to="/products" className="hover:text-primary transition-colors">Excavators</Link></li>
                        <li><Link to="/products" className="hover:text-primary transition-colors">Cranes</Link></li>
                        <li><Link to="/products" className="hover:text-primary transition-colors">Concrete Machinery</Link></li>
                        <li><Link to="/products" className="hover:text-primary transition-colors">Road Machinery</Link></li>
                    </ul>
                </div>

                <div className="footer-col opacity-0">
                    <h4 className="text-lg font-bold mb-6">Solutions</h4>
                    <ul className="space-y-4 text-neutral-400 text-sm">
                        <li><Link to="/solutions" className="hover:text-primary transition-colors">Mining Solutions</Link></li>
                        <li><Link to="/solutions" className="hover:text-primary transition-colors">Wind Power</Link></li>
                        <li><Link to="/solutions" className="hover:text-primary transition-colors">Port Logistics</Link></li>
                        <li><Link to="/solutions" className="hover:text-primary transition-colors">Smart Manufacturing</Link></li>
                    </ul>
                </div>

                <div className="footer-col opacity-0">
                    <h4 className="text-lg font-bold mb-6 text-dark uppercase tracking-tighter">Company</h4>
                    <ul className="space-y-4 text-neutral-600 text-sm font-medium">
                        <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                        <li><Link to="/about" className="hover:text-primary transition-colors">Manufacturing</Link></li>
                        <li><Link to="/about" className="hover:text-primary transition-colors">Global Presence</Link></li>
                        <li><Link to="/support" className="hover:text-primary transition-colors">Contact</Link></li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-neutral-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400 footer-bottom opacity-0">
                <p>&copy; {new Date().getFullYear()} SANY India. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Sitemap</a>
                </div>
            </div>
        </footer>
    );
};

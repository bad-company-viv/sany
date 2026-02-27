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
            <div className="max-w-7xl mx-auto">

                {/* CTA Strip */}
                <div className="flex flex-col sm:flex-row gap-4 mb-16 p-6 bg-white rounded-2xl border border-neutral-100 shadow-sm">
                    <span className="text-sm font-black uppercase tracking-widest text-dark my-auto mr-auto">Quick Actions</span>
                    <a
                        href="https://www.sany.in/dealer/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-dark text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-primary transition-colors duration-300"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        Find a Dealer
                    </a>
                    <a
                        href="https://www.sany.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 bg-primary text-white text-xs font-black uppercase tracking-widest px-6 py-3 rounded-lg hover:bg-red-700 transition-colors duration-300"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Download Brochure
                    </a>
                    <Link
                        to="/support"
                        className="flex items-center gap-2 bg-white border border-neutral-200 text-dark text-xs font-black uppercase tracking-widest px-6 py-3 rounded-lg hover:border-primary hover:text-primary transition-colors duration-300"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        1800-209-3337
                    </Link>
                </div>

                {/* Main Footer Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    {/* Brand */}
                    <div className="lg:col-span-1 footer-col opacity-0">
                        <Link to="/" className="mb-8 p-4 bg-white rounded-lg border border-neutral-200 w-fit block hover:border-primary/50 transition-colors shadow-sm">
                            <img src="/logo.webp" alt="SANY.in Logo" className="h-10 md:h-12 object-contain hover:scale-105 transition-transform duration-500 cursor-pointer" />
                        </Link>
                        <p className="text-neutral-500 text-sm leading-relaxed mb-6">
                            Building the future with industry-leading machinery designed for extreme performance and reliability.
                        </p>
                        <div className="flex gap-3">
                            <a href="https://www.linkedin.com/company/sany-india/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-neutral-200 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer flex items-center justify-center text-xs font-bold text-neutral-400">
                                in
                            </a>
                            <a href="https://twitter.com/SANYIndia" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-neutral-200 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer flex items-center justify-center text-xs font-bold text-neutral-400">
                                tw
                            </a>
                            <a href="https://www.facebook.com/SANYIndia" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white border border-neutral-200 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 cursor-pointer flex items-center justify-center text-xs font-bold text-neutral-400">
                                fb
                            </a>
                        </div>
                    </div>

                    {/* Machinery */}
                    <div className="footer-col opacity-0">
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-dark">Machinery</h4>
                        <ul className="space-y-3 text-neutral-500 text-sm">
                            <li><Link to="/products" className="hover:text-primary transition-colors font-medium">Excavators</Link></li>
                            <li><Link to="/products" className="hover:text-primary transition-colors font-medium">Cranes</Link></li>
                            <li><Link to="/products" className="hover:text-primary transition-colors font-medium">Concrete Machinery</Link></li>
                            <li><Link to="/products" className="hover:text-primary transition-colors font-medium">Road Machinery</Link></li>
                            <li><Link to="/products" className="hover:text-primary transition-colors font-medium">Mining Equipment</Link></li>
                        </ul>
                    </div>

                    {/* Solutions */}
                    <div className="footer-col opacity-0">
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-dark">Solutions</h4>
                        <ul className="space-y-3 text-neutral-500 text-sm">
                            <li><Link to="/solutions" className="hover:text-primary transition-colors font-medium">Mining Solutions</Link></li>
                            <li><Link to="/solutions" className="hover:text-primary transition-colors font-medium">Wind Power</Link></li>
                            <li><Link to="/solutions" className="hover:text-primary transition-colors font-medium">Port Logistics</Link></li>
                            <li><Link to="/solutions" className="hover:text-primary transition-colors font-medium">Smart Infrastructure</Link></li>
                            <li><Link to="/solutions" className="hover:text-primary transition-colors font-medium">Foundation Works</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div className="footer-col opacity-0">
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-dark">Company</h4>
                        <ul className="space-y-3 text-neutral-500 text-sm">
                            <li><Link to="/about" className="hover:text-primary transition-colors font-medium">About SANY India</Link></li>
                            <li><Link to="/about" className="hover:text-primary transition-colors font-medium">Manufacturing</Link></li>
                            <li><Link to="/about" className="hover:text-primary transition-colors font-medium">CSR Initiatives</Link></li>
                            <li><Link to="/support" className="hover:text-primary transition-colors font-medium">Service Network</Link></li>
                            <li><Link to="/support" className="hover:text-primary transition-colors font-medium">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Office Locations */}
                    <div className="footer-col opacity-0">
                        <h4 className="text-xs font-black uppercase tracking-widest mb-6 text-dark">Our Offices</h4>
                        <ul className="space-y-4">
                            {[
                                { city: 'Pune', label: 'Head Office', phone: '+91 20 6677 1600' },
                                { city: 'New Delhi', label: 'North India', phone: '+91 11 4560 7800' },
                                { city: 'Mumbai', label: 'West India', phone: '+91 22 6192 5500' },
                                { city: 'Chennai', label: 'South India', phone: '+91 44 4203 8900' },
                            ].map((o, i) => (
                                <li key={i} className="text-sm">
                                    <span className="font-black text-dark block">{o.city}</span>
                                    <span className="text-neutral-400 text-xs font-medium">{o.label} · {o.phone}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="border-t border-neutral-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-400 footer-bottom opacity-0">
                    <p>&copy; {new Date().getFullYear()} SANY India. All rights reserved. Manufactured in Chakan, Pune.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-dark transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-dark transition-colors">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};


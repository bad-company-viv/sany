import { useState, useEffect, useRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import gsap from 'gsap';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);
    const location = useLocation();
    const isHomePage = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        let ctx = gsap.context(() => {
            const tl = gsap.timeline();
            tl.fromTo('.nav-logo', { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out", delay: 0.1 })
                .fromTo('.nav-link', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }, "-=0.3")
                .fromTo('.nav-btn', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }, "-=0.2");
        }, navRef);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            ctx.revert();
        };
    }, []);

    // Force visible state if not on home page
    const isScrolledStyle = scrolled || !isHomePage;

    return (
        <nav
            ref={navRef}
            className={twMerge(
                clsx(
                    'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-8 py-6',
                    isScrolledStyle ? 'bg-white/95 backdrop-blur-md shadow-sm py-4 border-b border-neutral-100' : 'bg-transparent'
                )
            )}
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="flex items-center nav-logo opacity-0">
                    <Link to="/">
                        <img src="/logo.webp" alt="SANY.in Logo" className="h-10 md:h-12 object-contain" />
                    </Link>
                </div>
                <div className="hidden md:flex space-x-10 text-xs font-black uppercase tracking-[0.2em]">
                    <Link to="/" className={clsx("nav-link opacity-0 transition-colors py-2 border-b-2 border-transparent hover:border-primary", isScrolledStyle ? "text-dark" : "text-white")}>Home</Link>
                    <Link to="/products" className={clsx("nav-link opacity-0 transition-colors py-2 border-b-2 border-transparent hover:border-primary", isScrolledStyle ? "text-dark" : "text-white")}>Machinery</Link>
                    <Link to="/solutions" className={clsx("nav-link opacity-0 transition-colors py-2 border-b-2 border-transparent hover:border-primary", isScrolledStyle ? "text-dark" : "text-white")}>Solutions</Link>
                    <Link to="/support" className={clsx("nav-link opacity-0 transition-colors py-2 border-b-2 border-transparent hover:border-primary", isScrolledStyle ? "text-dark" : "text-white")}>Support</Link>
                    <Link to="/about" className={clsx("nav-link opacity-0 transition-colors py-2 border-b-2 border-transparent hover:border-primary", isScrolledStyle ? "text-dark" : "text-white")}>About</Link>
                </div>
                <button className="nav-btn opacity-0 bg-primary text-white px-6 py-2 rounded font-medium hover:bg-primary/80 transition-colors">
                    Contact Us
                </button>
            </div>
        </nav>
    );
};

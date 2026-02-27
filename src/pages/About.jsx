import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
    { year: '2002', event: 'SANY India Established' },
    { year: '2007', event: 'First Manufacturing Plant in Chakan, Pune' },
    { year: '2012', event: '₹750 Cr Investment in R&D & Manufacturing' },
    { year: '2016', event: 'Entry into Mining Equipment Segment' },
    { year: '2024', event: '1.6 GW Wind Turbine Contracts Secured' },
    { year: '2025', event: 'India\'s First Hybrid 100T Mining Truck Launched' },
];

const About = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.page-hero-content',
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
            );
            gsap.fromTo('.about-content',
                { y: 40, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out',
                    scrollTrigger: { trigger: '.about-main', start: 'top 80%', once: true }
                }
            );
            gsap.fromTo('.stat-box',
                { scale: 0.95, opacity: 0 },
                {
                    scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.5)',
                    scrollTrigger: { trigger: '.stats-grid', start: 'top 85%', once: true }
                }
            );
            gsap.fromTo('.timeline-item',
                { x: -30, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power2.out',
                    scrollTrigger: { trigger: '.timeline', start: 'top 80%', once: true }
                }
            );
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="bg-white min-h-screen">

            {/* Dark Hero Banner */}
            <div className="bg-dark relative overflow-hidden pt-32 pb-24 px-8">
                <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-primary/5 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

                <div className="max-w-7xl mx-auto page-hero-content">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-6 block">About SANY India</span>
                    <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-6 text-white leading-none">
                        Quality Changes <br />
                        <span className="text-primary italic">the World.</span>
                    </h1>
                    <div className="h-1 w-24 bg-primary mb-8" />
                    <p className="text-neutral-400 text-xl max-w-3xl leading-relaxed font-medium">
                        Established in 2002, SANY India has grown into one of the country's foremost construction equipment manufacturers — with a ₹750 crore state-of-the-art facility in Chakan, Pune, and operations spanning 9 industry verticals.
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-white py-24 px-8 about-main">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start mb-32">
                        {/* Left: Text */}
                        <div className="space-y-8">
                            <div className="about-content">
                                <span className="text-primary text-xs font-black uppercase tracking-[0.25em] mb-4 block">Our Story</span>
                                <h2 className="text-4xl font-black uppercase tracking-tighter mb-6 text-dark leading-none">India's Trusted <br />Heavy Machinery Brand</h2>
                                <div className="h-1 w-16 bg-primary mb-8" />
                            </div>
                            <p className="text-neutral-600 text-lg leading-relaxed font-medium about-content">
                                SANY India was established in 2002 and has since grown into a powerhouse in the Indian heavy machinery sector. With our state-of-the-art manufacturing facility in Chakan, Pune, we are committed to the "Make in India" initiative and quality that powers progress.
                            </p>
                            <p className="text-neutral-600 text-lg leading-relaxed font-medium about-content">
                                Our presence in India spans across several key business verticals including Earthmoving, Lifting, Concrete, Road, Piling, Port machinery, and Renewable Energy. We believe in providing not just machines, but complete solutions that drive progress.
                            </p>

                            <div className="about-content border-l-4 border-primary pl-8 py-4 bg-neutral-50 rounded-r-2xl shadow-sm">
                                <p className="text-dark font-black italic text-xl leading-snug">"To build first-class enterprises, to create first-class characters, and to make first-class contributions to society."</p>
                                <span className="text-neutral-400 text-sm mt-3 block font-bold">— SANY Corporate Mission</span>
                            </div>

                            <div className="about-content flex gap-4">
                                <Link to="/products" className="bg-primary hover:bg-dark text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20">
                                    View Products →
                                </Link>
                                <Link to="/support" className="border border-neutral-200 text-dark hover:border-primary hover:text-primary font-black uppercase tracking-widest text-xs px-8 py-4 rounded-xl transition-all duration-300">
                                    Contact Us
                                </Link>
                            </div>
                        </div>

                        {/* Right: Stats */}
                        <div>
                            <div className="stats-grid grid grid-cols-2 gap-4 mb-8">
                                {[
                                    { value: '20+', label: 'Years in India', sub: 'Est. 2002' },
                                    { value: '35+', label: 'Sales & Service Centers', sub: 'Nationwide' },
                                    { value: '₹750Cr', label: 'Manufacturing Investment', sub: 'Chakan, Pune' },
                                    { value: '#1', label: 'In Crawler Cranes', sub: 'India Market' },
                                    { value: '1.6GW', label: 'Wind Power Contracts', sub: 'Secured 2024' },
                                    { value: '9', label: 'Business Verticals', sub: 'Across India' },
                                ].map((s, i) => (
                                    <div key={i} className="stat-box bg-white border border-neutral-100 p-6 rounded-xl hover:border-primary/40 hover:shadow-lg transition-all duration-300 group">
                                        <div className="text-3xl font-black text-primary tracking-tighter mb-1 group-hover:text-dark transition-colors">{s.value}</div>
                                        <div className="text-xs font-black uppercase tracking-widest text-dark">{s.label}</div>
                                        <div className="text-xs text-neutral-400 font-medium mt-1">{s.sub}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="border-t border-neutral-100 pt-20">
                        <span className="text-primary text-xs font-black uppercase tracking-[0.25em] mb-4 block">Our Journey</span>
                        <h2 className="text-4xl font-black uppercase tracking-tighter mb-16 text-dark leading-none">Key Milestones</h2>
                        <div className="timeline grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {milestones.map((m, i) => (
                                <div key={i} className="timeline-item flex items-start gap-5 p-6 bg-neutral-50 rounded-2xl border border-neutral-100 hover:border-primary/30 hover:shadow-md transition-all duration-300 group">
                                    <div className="shrink-0 text-2xl font-black text-primary tracking-tighter group-hover:text-dark transition-colors">{m.year}</div>
                                    <div className="w-px h-full bg-neutral-200 self-stretch group-hover:bg-primary transition-colors" />
                                    <div className="text-sm font-medium text-neutral-600 leading-relaxed">{m.event}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const newsItems = [
    {
        date: 'Oct 17, 2025',
        category: 'Network Expansion',
        title: 'SANY India Expands Presence in Rajasthan with New 4S Dealership in Jaipur',
        excerpt: 'SANY announced the inauguration of its new 4S (Sales, Service, Spares and stocking) dealership in Jaipur, in partnership with Shree Balajee Infra. The new dealership will cater to key regions including Kanakpura, Kekri, Kota, Bayana, Nagor, Alwar, Ajmer, Udaipur and more, ensuring customers have convenient access to SANY India\'s extensive product range and efficient service support.',
        link: 'https://www.sany.in/news/sany-india-expands-presence-in-rajasthan-with-new-4s-dealership-in-jaipur-to-strengthen-customer-reach-and-after-sales-support/',
        tag: 'Dealership'
    },
    {
        date: 'Sep 08, 2025',
        category: 'Product Launch',
        title: 'SANY India Launches SSR110C-10 PRO – The 11 Ton Soil Compactor with Operator Centric Design & \'PRO\' Value Promise',
        excerpt: 'Manufactured at SANY India\'s state-of-the-art Pune facility, the SSR110C-10 PRO Vibratory Soil Compactor delivers superior compaction performance across challenging terrains while ensuring enhanced operator comfort and fuel efficiency. It features advanced dual frequency vibration and a powerful 132 HP fuel-efficient, 4-cylinder water-cooled engine with a static linear load of 295 N/cm.',
        link: 'https://www.sany.in/news/',
        tag: 'New Product'
    },
    {
        date: 'Apr 14, 2025',
        category: 'Infrastructure Milestone',
        title: 'SANY India Piling Rigs Drive Record-Breaking Completion of 2,523 Piles for BMRCL Phase 2',
        excerpt: 'Sany India\'s advanced piling rigs played a crucial role in the swift completion of the piling phase for Bengaluru Metro Rail Corporation Limited\'s (BMRCL) Phase 2A project. The project involved 2,523 piles, all completed using eight high-performance Sany Piling Rigs — with zero downtime — despite continuous high traffic and complex logistical constraints through the heart of a bustling IT park.',
        link: 'https://www.sany.in/news/',
        tag: 'Case Study'
    }
];

const tagColors = {
    'Dealership': 'bg-blue-500/10 text-blue-400',
    'New Product': 'bg-primary/10 text-primary',
    'Expansion': 'bg-green-500/10 text-green-400',
    'Case Study': 'bg-amber-500/10 text-amber-500',
    'Infrastructure Milestone': 'bg-purple-500/10 text-purple-400',
};

export const NewsInsights = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.news-header',
                { y: 40, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true }
                }
            );
            gsap.fromTo('.news-card',
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power2.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="bg-neutral-50 py-32 px-8 border-t border-neutral-200">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="news-header opacity-0 flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
                    <div>
                        <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">Latest Updates</span>
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-dark">
                            News &<br />
                            <span className="text-primary italic">Insights.</span>
                        </h2>
                    </div>
                    <a
                        href="https://www.sany.in/news/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="self-start lg:self-end text-xs font-black uppercase tracking-[0.2em] text-dark border-b-2 border-primary pb-1 hover:text-primary transition-colors whitespace-nowrap"
                    >
                        View All News →
                    </a>
                </div>

                {/* News Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {newsItems.map((item, idx) => (
                        <article
                            key={idx}
                            className="news-card opacity-0 bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 group cursor-pointer flex flex-col"
                        >
                            {/* Top color bar */}
                            <div className="h-1 w-full bg-neutral-100 group-hover:bg-primary transition-colors duration-300" />

                            <div className="p-8 flex flex-col flex-1">
                                {/* Meta */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-3">
                                        <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded">
                                            {item.date}
                                        </span>
                                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded ${tagColors[item.tag]}`}>
                                            {item.tag}
                                        </span>
                                    </div>
                                </div>

                                {/* Category label */}
                                <span className="text-primary text-[11px] font-black uppercase tracking-widest mb-3 block">
                                    {item.category}
                                </span>

                                {/* Title */}
                                <h3 className="text-xl font-black uppercase tracking-tight text-dark leading-snug mb-4 group-hover:text-primary transition-colors">
                                    {item.title}
                                </h3>

                                {/* Excerpt */}
                                <p className="text-neutral-500 text-sm leading-relaxed font-medium flex-1 mb-8">
                                    {item.excerpt}
                                </p>

                                {/* Footer */}
                                <div className="flex items-center justify-end pt-6 border-t border-neutral-100">
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[11px] font-black uppercase tracking-[0.15em] text-primary flex items-center gap-2 group-hover:gap-3 transition-all hover:text-dark"
                                    >
                                        Read More <span className="transition-transform group-hover:translate-x-1">→</span>
                                    </a>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* CSR callout strip */}
                <div className="mt-16 bg-dark rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <span className="text-primary text-xs font-black uppercase tracking-[0.25em] mb-2 block">Corporate Responsibility</span>
                        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-white leading-tight">
                            Giving Back to the Community
                        </h3>
                        <p className="text-neutral-400 text-sm mt-2 max-w-xl font-medium">
                            From pond construction in drought-prone Pabal to vaccination drives — SANY India is committed to creating lasting social impact.
                        </p>
                    </div>
                    <a
                        href="https://www.sany.in/csr/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 bg-primary hover:bg-red-700 text-white font-black uppercase tracking-widest text-xs px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-primary/20"
                    >
                        Our CSR Initiatives →
                    </a>
                </div>
            </div>
        </section>
    );
};

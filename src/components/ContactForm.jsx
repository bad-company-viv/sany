import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATES = [
    'Andhra Pradesh', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat',
    'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala',
    'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan',
    'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const PRODUCTS = [
    'Excavators', 'Truck Cranes', 'All-Terrain Cranes', 'Crawler Cranes',
    'Transit Mixers', 'Batching Plants', 'Concrete Pumps', 'Motor Graders',
    'Asphalt Pavers', 'Compactors & Rollers', 'Milling Machines',
    'Mining Equipment', 'Port Machinery', 'Wind Turbines', 'Piling Rigs',
    'Other'
];

const officeLocations = [
    { city: 'Pune', label: 'Head Office', phone: '+91 20 6677 1600' },
    { city: 'New Delhi', label: 'North India', phone: '+91 11 4560 7800' },
    { city: 'Mumbai', label: 'West India', phone: '+91 22 6192 5500' },
    { city: 'Chennai', label: 'South India', phone: '+91 44 4203 8900' },
];

export const ContactForm = () => {
    const sectionRef = useRef(null);
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({
        name: '', phone: '', city: '', state: '', product: '', message: ''
    });

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo('.contact-left',
                { x: -50, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true }
                }
            );
            gsap.fromTo('.contact-right',
                { x: 50, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 1, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true }
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const inputClass = "w-full bg-white/5 border border-white/15 rounded-lg px-4 py-3.5 text-white placeholder-neutral-500 text-sm font-medium focus:outline-none focus:border-primary focus:bg-white/8 transition-all duration-200";
    const labelClass = "text-xs font-black uppercase tracking-widest text-neutral-400 mb-2 block";

    return (
        <section ref={sectionRef} className="bg-dark py-32 px-8 overflow-hidden relative border-t border-white/5">
            {/* Background accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
                {/* Left: Info */}
                <div className="contact-left opacity-0">
                    <span className="text-primary text-xs font-black uppercase tracking-[0.3em] mb-4 block">Get in Touch</span>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none text-white mb-8">
                        Let's Build<br />
                        <span className="text-primary italic">Together.</span>
                    </h2>
                    <p className="text-neutral-400 text-lg leading-relaxed font-medium mb-12 max-w-md">
                        Whether you need a single machine or an entire fleet, our experts are ready to find the right SANY solution for your project.
                    </p>

                    {/* Office Locations */}
                    <div className="space-y-5">
                        <h3 className="text-xs font-black uppercase tracking-[0.25em] text-neutral-500 mb-6">Our Offices</h3>
                        {officeLocations.map((office, i) => (
                            <div key={i} className="flex items-center gap-5 group">
                                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                                    <svg className="w-4 h-4 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <div className="text-white font-black text-sm">{office.city} <span className="text-primary ml-1 text-[10px] font-bold uppercase tracking-wider">({office.label})</span></div>
                                    <div className="text-neutral-500 text-xs font-medium mt-0.5">{office.phone}</div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Helpline */}
                    <div className="mt-12 p-6 rounded-2xl border border-white/10 bg-white/5">
                        <div className="text-xs font-black uppercase tracking-widest text-neutral-500 mb-2">24x7 Customer Helpline</div>
                        <div className="text-4xl font-black text-primary tracking-tighter">1800-209-3337</div>
                        <div className="text-xs text-neutral-600 mt-2 font-medium">Toll Free · Available Nationwide</div>
                    </div>
                </div>

                {/* Right: Form */}
                <div className="contact-right opacity-0">
                    <div className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-sm">
                        {submitted ? (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center mb-8">
                                    <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-3xl font-black uppercase tracking-tighter text-white mb-4">Thank You!</h3>
                                <p className="text-neutral-400 font-medium max-w-xs leading-relaxed mb-8">
                                    Our team will get in touch with you within 24 hours with the right SANY solution.
                                </p>
                                <button
                                    onClick={() => { setSubmitted(false); setForm({ name: '', phone: '', city: '', state: '', product: '', message: '' }); }}
                                    className="text-xs font-black uppercase tracking-widest text-primary border-b border-primary pb-1 hover:text-white hover:border-white transition-colors"
                                >
                                    Submit Another Enquiry
                                </button>
                            </div>
                        ) : (
                            <>
                                <h3 className="text-xl font-black uppercase tracking-tighter text-white mb-2">Request a Quote</h3>
                                <p className="text-neutral-500 text-sm font-medium mb-8">Fill in your details and we'll reach out within 24 hours.</p>

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className={labelClass}>Full Name *</label>
                                            <input
                                                type="text"
                                                name="name"
                                                required
                                                value={form.name}
                                                onChange={handleChange}
                                                placeholder="Your full name"
                                                className={inputClass}
                                            />
                                        </div>
                                        <div>
                                            <label className={labelClass}>Phone Number *</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                required
                                                value={form.phone}
                                                onChange={handleChange}
                                                placeholder="+91 XXXXX XXXXX"
                                                className={inputClass}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        <div>
                                            <label className={labelClass}>City</label>
                                            <input
                                                type="text"
                                                name="city"
                                                value={form.city}
                                                onChange={handleChange}
                                                placeholder="Your city"
                                                className={inputClass}
                                            />
                                        </div>
                                        <div>
                                            <label className={labelClass}>State *</label>
                                            <select
                                                name="state"
                                                required
                                                value={form.state}
                                                onChange={handleChange}
                                                className={`${inputClass} appearance-none`}
                                            >
                                                <option value="" disabled className="bg-neutral-900">Select State</option>
                                                {STATES.map(s => (
                                                    <option key={s} value={s} className="bg-neutral-900">{s}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>Product Interest *</label>
                                        <select
                                            name="product"
                                            required
                                            value={form.product}
                                            onChange={handleChange}
                                            className={`${inputClass} appearance-none`}
                                        >
                                            <option value="" disabled className="bg-neutral-900">Select a product category</option>
                                            {PRODUCTS.map(p => (
                                                <option key={p} value={p} className="bg-neutral-900">{p}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>Message (Optional)</label>
                                        <textarea
                                            name="message"
                                            value={form.message}
                                            onChange={handleChange}
                                            rows={4}
                                            placeholder="Tell us about your project, fleet size, or any specific requirements..."
                                            className={`${inputClass} resize-none`}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full bg-primary hover:bg-red-700 text-white font-black uppercase tracking-widest text-sm py-4 px-8 rounded-xl transition-all duration-300 hover:scale-[1.02] shadow-xl shadow-primary/30 mt-2"
                                    >
                                        Send Enquiry →
                                    </button>

                                    <p className="text-neutral-600 text-xs text-center font-medium">
                                        By submitting, you agree to be contacted by SANY India. We never spam.
                                    </p>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

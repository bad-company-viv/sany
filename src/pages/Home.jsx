import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Features } from '../components/Features';
import { HorizontalScroll } from '../components/HorizontalScroll';
import { Testimonials } from '../components/Testimonials';
import { NewsInsights } from '../components/NewsInsights';
import { ContactForm } from '../components/ContactForm';

const Home = () => {
    return (
        <main>
            <section id="home">
                <Hero />
            </section>

            <section id="categories">
                <Features />
            </section>

            <section id="flagship">
                <HorizontalScroll />
            </section>

            <section id="testimonials">
                <Testimonials />
            </section>

            <section id="impact">
                <Stats />
            </section>

            <section id="news">
                <NewsInsights />
            </section>

            <section id="contact">
                <ContactForm />
            </section>
        </main>
    );
};

export default Home;

import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { Features } from '../components/Features';
import { HorizontalScroll } from '../components/HorizontalScroll';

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

            <section id="impact">
                <Stats />
            </section>
        </main>
    );
};

export default Home;

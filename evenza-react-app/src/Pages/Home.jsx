import Hero from "../components/Hero";
import About from "../components/About";
import Video from "../components/Video";
import Feature from "../components/Feature";
import Speaker from "../components/Speaker";
import Event from "../components/Event";
import Pricing from "../components/Pricing";
import FAQ from "../components/FAQ";
import Testomonial from "../components/Testomonial";
import LatestBlog from "../components/LatestBlog";
import Footer from "../components/Footer";

const Home = () => {
    return (
        <div>
            <Hero />
            <About />
            <Video />
            <Feature />
            <Speaker />
            <Event />
            <Pricing />
            <FAQ />
            <Testomonial />
            <LatestBlog />
            <Footer />
        </div>
    );
};

export default Home;
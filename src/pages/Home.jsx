import Hero from "../components/Hero/Hero";
import Services from "../components/Services/Services";
import Buy from "../components/Buy/buy";
import Footer from "../components/Footer/Footer";

const Home = () => {
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <Services />
      <Buy />
    </div>
  );
};

export default Home;

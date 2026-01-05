import { FaChevronDown } from "react-icons/fa";
import CoffeeB from "../assets/CoffeeBeans.png";

const About = () => {
  const scrollToDetails = () => {
    const section = document.getElementById("about-details");
    section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div  >
      {/* HERO SECTION */}
      <div  className=" relative h-[95vh] w-full overflow-hidden">
        
        {/* Background Image */}
        <img
         
          src="https://www.indiafoodnetwork.in/h-upload/2025/02/25/1484691-pretty-cafes-cover.webp"
          alt="About Background"
          className="absolute inset-0 w-full h-full object-cover blur-sm scale-110"
         
        />

        {/* Overlay */}
        <div  id="about-details" className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
          <h1 className="text-5xl md:text-5xl font-bold mb-6 text-amber-400">
            About Us
          </h1>
          <p className="text-2xl font-serif">We are the relaxing houses for all workng CODERS</p>

          {/* Arrow */}
          <button
            onClick={scrollToDetails}
            className="animate-bounce mt-4"
          >
            <FaChevronDown size={28} />
          </button>
        </div>
      </div>

      {/* DETAILS SECTION */}
<div className="px-6 m-5 md:px-20 py-24 bg-orange-200 text-gray-800">

  <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-center text-amber-700">
    Who We Are
  </h2>

  <p className="leading-relaxed text-lg md:text-xl text-orange-900 max-w-4xl mx-auto text-center mb-16 bg-orange-100 p-10 rounded">
    We are passionate about coffee and quality. Our mission is to provide the
    best coffee experience using ethically sourced beans and expert brewing
    techniques — crafted especially for those who code, create, and innovate.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
    
    {/* Text Content */}
    <div className=" space-y-6 text-lg md:text-xl">
      <h3 className="text-2xl font-semibold text-amber-700">
        What Makes Us Special
      </h3>

      <p>
        We produce fresh coffee beans sourced from trusted farms and roasted
        with precision to bring out rich aromas and bold flavors.
      </p>

      <p>
        Our café is designed as a peaceful workspace where coders can relax,
        focus, and fuel their creativity with every cup.
      </p>

      <ul className="list-disc list-inside text-gray-700">
        <li>Ethically sourced premium beans</li>
        <li>Freshly roasted coffee</li>
        <li>Coder-friendly workspace</li>
        <li>Warm & relaxing ambiance</li>
      </ul>
    </div>

    {/* Image */}
    <div className="flex justify-center md:justify-end">
      <img
        src={CoffeeB}
        alt="Coffee beans"
        className="w-[420px] rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
      />
    </div>

  </div>
</div>

{/* PHILOSOPHY SECTION */}
<div className="px-6 h-150 m-5 md:px-20 py-24 bg-amber-50 text-gray-800 bg-[url('https://static.vecteezy.com/system/resources/thumbnails/054/902/318/small/eco-friendly-coffee-packaging-with-beans-and-leaves-on-green-background-photo.jpeg')]
    bg-cover bg-center bg-no-repeat" >
  <div className="max-w-5xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-amber-800">
      Our Philosophy
    </h2>

    <p className="text-lg md:text-xl leading-relaxed text-gray-900 bg-green-100 rounded-2xl p-10">
      At Coders Café, we believe great ideas are brewed just like great coffee —
      with patience, passion, and precision. We create an environment where
      creativity flows, deadlines feel lighter, and every cup fuels innovation.
    </p>
  </div>
</div>

   {/* WHY CODERS LOVE US */}
<div className="px-6 m-5 md:px-20 py-24 bg-orange-200">
  <h2 className="text-3xl md:text-4xl font-semibold mb-14 text-center text-amber-800">
    Why Coders Love Us
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">

    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-4 text-amber-700">
        ☕ Unlimited Inspiration
      </h3>
      <p className="text-gray-700">
        Freshly brewed coffee that keeps you energized during long coding
        sessions.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-4 text-amber-700">
        💻 Work-Friendly Space
      </h3>
      <p className="text-gray-700">
        Comfortable seating, charging points, and a calm atmosphere designed
        for focus.
      </p>
    </div>

    <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
      <h3 className="text-xl font-semibold mb-4 text-amber-700">
        🌿 Peaceful Ambience
      </h3>
      <p className="text-gray-700">
        A relaxing environment that helps you think clearly and code better.
      </p>
    </div>

  </div>
</div>
  
  {/* OUR COMMITMENT */}
<div className="px-6 m-5 md:px-20 py-24 bg-amber-100 text-gray-800">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14 items-center">

    <div>
      <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-amber-800">
        Our Commitment
      </h2>

      <p className="text-lg leading-relaxed text-gray-700 mb-4">
        We are committed to sustainability, quality, and community. From sourcing
        beans responsibly to creating a welcoming space for developers, every
        decision we make is intentional.
      </p>

      <p className="text-lg leading-relaxed text-gray-700">
        Coders Café isn’t just a place to drink coffee — it’s a place to think,
        build, and grow.
      </p>
    </div>

    <div className="bg-white p-10 rounded-2xl shadow-lg">
      <ul className="space-y-4 text-lg">
        <li>✔ Ethically sourced coffee beans</li>
        <li>✔ Eco-friendly practices</li>
        <li>✔ Supportive creative community</li>
        <li>✔ Quality over quantity</li>
      </ul>
    </div>

  </div>
</div>

    </div>
  );
};

export default About;

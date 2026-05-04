import Hero from "@/components/sections/Hero";
import Navbar from "@/components/sections/Navbar";


const Home = () => {
  return (
    <div className="bg-black text-white">
      <Navbar/>
      <Hero/>
    </div>
  );
};

export default Home;
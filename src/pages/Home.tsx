import Footer from "@/components/sections/Footer";
import Navbar from "@/components/sections/Navbar";
import { Outlet } from "react-router-dom";


const OutletHome = () => {
  return (
    <div className="bg-black text-white">
      <Navbar/>
      <main>
        <Outlet/>
      </main>
      <Footer/>
    </div>
  );
};

export default OutletHome;
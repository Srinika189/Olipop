import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import SplitText from "./UiComponents/SplitText";
import { useNavigate } from "react-router-dom";
import FlavourSlider from "./Section/FlavorSlider";
import MessageSection from "./Section/MessageSection";
import Footer from "./Footer";

function Home() {
  const [showInfo, setShowInfo] = useState(false);
  const navigate=useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowInfo(true);
    }, 1000); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="relative min-h-screen bg-teal-50 overflow-hidden select-none">
        <Navbar />
        <div>
          <section className="relative w-full h-screen overflow-hidden">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute top-0 right-0 w-[50vw] h-full object-cover"
            >
              <source
                src="https://ik.imagekit.io/dg9ze4st5i/oli%20video.mp4/ik-video.mp4?updatedAt=1756098834828"
                type="video/mp4"
              />
            </video>
          </section>

         {showInfo && (
  <div className="absolute inset-0 flex items-center justify-center md:justify-start select-none px-4 sm:px-6 md:px-12">
    <div className="px-4 py-6 text-center md:text-left">
      <SplitText
        text="A NEW KIND OF"
        className="text-3xl sm:text-4xl md:text-5xl text-teal-900 chango font-bold"
        delay={50}
        duration={0.3}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 20 }}
        to={{ opacity: 1, y: 0 }}
      />
      <br />
      <SplitText
        text="SODA"
        className="text-4xl sm:text-5xl md:text-6xl text-teal-900 chango font-semibold"
        delay={50}
        duration={0.2}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 20 }}
        to={{ opacity: 1, y: 0 }}
      />
      <p className="text-teal-900 font-serif text-lg sm:text-xl md:text-2xl mt-6 max-w-md mx-auto md:mx-0">
        Soda which has high fibre and no sugar
      </p>
      <button
        className="bg-teal-900 text-white text-base sm:text-lg mt-6 py-2 px-6 sm:px-10 font-serif rounded-xl"
        onClick={() => navigate("/shop")}
      >
        Shop now
      </button>
    </div>
  </div>
)}

        </div>
      </div>
      <div >
        <MessageSection/>
        <FlavourSlider/>
        <Footer/>
      </div>
    </>
  );
}

export default Home;

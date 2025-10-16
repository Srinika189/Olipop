import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useMediaQuery } from "react-responsive";
import { useNavigate } from "react-router-dom";
import tropical from "../../assets/tropical.webp";
import strawberry from "../../assets/strawberry.webp";
import ginger from "../../assets/ginger.webp";
import lemon from "../../assets/lemon.webp";
import peach from "../../assets/peach.webp";
import cherry from "../../assets/cherry.webp";
import watermelon from "../../assets/watermelon.webp";
import orange from "../../assets/orange.webp";

gsap.registerPlugin(ScrollTrigger);

const images = {
  tropical,
  strawberry,
  ginger,
  lemon,
  peach,
  cherry,
  watermelon,
  orange,
};

const FlavorSlider = () => {
  const navigate=useNavigate();
  const sliderRef = useRef();
  const containerRef = useRef();
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  const flavors = [
    { name: "Tropical", color: "tropical", bg: "#bfe0dbff" },
    { name: "Strawberry", color: "strawberry", bg: "#e7a5a5ff" },
    { name: "Ginger", color: "ginger", bg: "#FFE6B3" },
    { name: "Lemon", color: "lemon", bg: "#8ce08cff" },
    { name: "Peach", color: "peach", bg: "#FFD1B3" },
    { name: "Cherry", color: "cherry", bg: "#f8b6acff" },
    { name: "Watermelon", color: "watermelon", bg: "#E0FFD6" },
    { name: "Orange", color: "orange", bg: "#FFE1B3" },
  ];

  useGSAP(() => {
    if (!isTablet) {
      const slider = sliderRef.current;

      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top+=50",
        end: () => `+=${slider.scrollWidth - window.innerWidth + 100}`, 
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        animation: gsap.to(slider, {
          x: () => `-${slider.scrollWidth - window.innerWidth}px`,
          ease: "none",
        }),
      });
    }
  }, [isTablet]);

  return (
    <div ref={containerRef} className="overflow-hidden w-full ">
      <div ref={sliderRef} className="flavor-section flex gap-6 p-6">
        {flavors.map((flavor, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-between rounded-xl p-6 w-[400px] h-[400px] flex-none shadow-md"
            style={{ backgroundColor: flavor.bg }}
            onClick={()=>{navigate('/shop')}}
          >
            <img
              src={images[flavor.color]}
                alt={flavor.name}
              className="w-100 h-100 object-contain"
            />
            <h1 className="text-lg font-bold mt-4">{flavor.name}</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlavorSlider;

import { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import CircularText from "./UiComponents/CircularText";
import Home from "./Home";

export default function LoadingPage() {
  const controls = useAnimation();
  const [loadingDone, setLoadingDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = setTimeout(() => {
      controls
        .start({
          y: -1000,
          opacity: 0,
          transition: { duration: 3, ease: "easeInOut" },
        })
        .then(() => {
          setLoadingDone(true);
          document.body.style.overflow = "auto";
        });
    }, 1700);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "auto";
    };
  }, [controls]);

  return (
    <div className="relative min-h-screen w-screen">

      <div className="absolute top-0 left-0 w-full z-0">
        <Home />
      </div>

    
      {!loadingDone && (
        <motion.div
          className="absolute top-0 left-0 flex items-center justify-center w-full h-full bg-teal-900 z-50"
          initial={{ y: 0, opacity: 1 }}
          animate={controls}
        >
          <CircularText text="OLIPOP*OLIPOP*OLIPOP" spinDuration={10} />
        </motion.div>
      )}
    </div>
  );
}

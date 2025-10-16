import React from "react";
import "./MessageSection.css";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const MessageSection = () => {
  useGSAP(() => {
    const firstMsgSplit = new SplitText(".first-message", { type: "words" });
    const secondMsgSplit = new SplitText(".second-message", { type: "words" });

    gsap.to(firstMsgSplit.words, {
      scrollTrigger: {
        trigger: ".message-content",
        start: "top 80%",   
        end: "top 20%",     
        scrub: 0.1,         
        markers: false,
      },
      color: "#4d4e80ff",
      ease: "none",        
      stagger: 0.05,       
    });

    gsap.to(secondMsgSplit.words, {
      scrollTrigger: {
        trigger: ".second-message",
        start: "top 80%",
        end: "top 20%",
        scrub: 0.1,
        markers: false,
      },
      color: "#4d4e80ff",
      ease: "none",
      stagger: 0.05,
    });
  });

  return (
    <section className="message-content">
      <div className="container mx-auto flex-center py-28 relative">
        <div className="w-full h-full">
          <div className="msg-wrapper">
            <h1 className="first-message">Pure Nostalgia-ahh</h1>

            <div className="bg-teal-900 text-white px-4 py-2 rounded inline-block my-4">
              <h2>DRINKS</h2>
            </div>

            <h1 className="second-message">Enjoy them</h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;

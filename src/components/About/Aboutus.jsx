// import React, { useEffect } from 'react';
// import Navbar from "../Navbar";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import "./Aboutus.css";
// import can1 from "../../assets/can1.webp";
// import can2 from "../../assets/can2.webp";
// import can3 from "../../assets/can3.webp";
// import lime1 from "../../assets/lime1.png";
// import lime2 from "../../assets/lime2.png";
// import icecube1 from "../../assets/icecube1.png";
// import icecube2 from "../../assets/icecube2.png";
// import icecube3 from "../../assets/icecube3.png";

// function Aboutus() {
//   useEffect(() => {
//   gsap.registerPlugin(ScrollTrigger);

//   const tl = gsap.timeline({
//     scrollTrigger: {
//       trigger: ".two",
//       start: "0% 40%",
//       end: "50% 50%",
//       scrub: 1.5,
//     },
//     defaults: {
//       ease: "power2.out", 
//       duration: 1.2,
//     },
//   });

//   tl.to("#can1", { top: "115%", left: "5%", rotate: -5 }, 'start')
//     .to("#lime2", { top: "15%", left: "2%", rotate: 10 }, 'start')
//     .to("#lime1", { width: "15%", top: "15%", right: "7%", rotate: -10, height:"4%"}, 'start')
//     .to("#icecube1", { top: "105%", rotate: "120deg", left: "68%" }, 'start')
//     .to("#icecube2", { top: "108%", rotate: "125deg", left: "5%" }, 'start');

  
//   const tl2 = gsap.timeline({
//     scrollTrigger: {
//       trigger: ".three",
//       start: "0% 85%",
//       end: "30% 50%",
//       scrub: 1.5,
//     },
//     defaults: {
//       ease: "power3.out",
//       duration: 1.5,
//     },
//   });

//   tl2.from(".lemon1", { rotate: "-80deg", left: "-30%", top: "10%" }, 'cards')
//     .from("#can2", { rotate: "-70deg", top: "10%", left: "-80%" }, 'cards')
//     .from(".lemon2", { rotate: "70deg", left: "80%", top: "10%" }, 'cards')
//     .from("#can3", { rotate: "70deg", top: "105%", left: "80%" }, 'cards')
//     .to("#lime2", { width: "7%", left: "20%", top: "100%" }, 'cards')
//     .to("#can1", { width: "33%", top: "208%", left: "34%" }, 'cards');

// }, []);

//   return (
//     <div id="main">
//       <Navbar/>

//       <div className="one">
//         <h1>OLIPOP</h1>
//         <img id="lime2" src={lime2} alt="lime2" />
//         <img id="can1" src={can1} alt="can1" />
//         <img id="lime1" src={lime1} alt="lime1" />
//         <img id="icecube1" src={icecube1} alt="icecube1" />
//         <img id="icecube2" src={icecube2} alt="icecube2" />
//         <img id="icecube3" src={icecube3} alt="icecube3" />
//       </div>

//       <div className="two">
//         <div className="lft-two">
//           <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
//             <path
//               fill="#527422ff"
//               d="M41.5,-59.5C49.8,-51.1,49.7,-33.6,50.7,-19.2C51.7,-4.7,53.8,6.7,52.4,18.9C51.1,31.1,46.3,44.1,36.9,52.9C27.6,61.8,13.8,66.5,-2.5,70C-18.8,73.4,-37.7,75.6,-52.5,68.5C-67.3,61.5,-78.2,45.2,-84.5,27.1C-90.9,9,-92.7,-10.8,-80.5,-19.3C-68.3,-27.8,-42.1,-24.8,-26.3,-30.8C-10.6,-36.8,-5.3,-51.7,5.7,-59.5C16.6,-67.3,33.2,-68,41.5,-59.5Z"
//               transform="translate(100 100)"
//             />
//           </svg>
//         </div>
//         <div className="rght-two">
//           <h1>Flavour Updated</h1>
//           <p>
//             Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam, excepturi sed, itaque placeat id natus soluta veniam obcaecati qui a laborum laboriosam dolorem illum labore sit, voluptates commodi neque dolores tempore temporibus deleniti? Nobis, ratione hic error quis cum neque nulla laudantium nostrum sit nihil dolorum quisquam enim quaerat, eaque ex sequi, harum totam quia non! Labore, neque! Amet voluptatem illo similique recusandae! Ex quaerat quibusdam asperiores, ducimus tempore magni labore. Tenetur voluptas, quos ex repellendus provident mollitia laboriosam adipisci alias a impedit, cum accusamus rerum delectus eaque facilis veniam quia laborum incidunt ea assumenda! Eos magni aspernatur quod distinctio.
//           </p>
//         </div>
//       </div>

//       <div className="three">
//         <div className="card">
//           <img className="lemon lemon1" src={lime2} alt="Lemon" />
//           <img id="can2" src={can2} alt="can2" />
//           <h1>Orange Cream</h1>
//           <button>Buy Now</button>
//         </div>
//         <div className="card">
//           <h1>Watermelon Lime</h1>
//           <button>Buy Now</button>
//         </div>
//         <div className="card">
//           <img className="lemon lemon2" src={lime2} alt="Lemon" />
//           <img id="can3" src={can3} alt="can3" />
//           <h1>Lemon Lime</h1>
//           <button>Buy Now</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Aboutus;

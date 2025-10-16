import React from "react";
import footer from "../assets/footer.png";

const Footer = () => {
  return (
   <>
   <div className="bg-blue-50 select-none">
     <footer className="h-100 relative mt-20">
      <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col  md:items-start text-center md:text-left">
          <h1 className="text-2xl font-bold text-gray-800">Drinkify</h1>
          <p className="text-rose-300 chango mt-2 ml-50 text-4xl text-center w-m ">
            #NOT AN ODINARY SODA
          </p>
        </div>

      
        <div className="flex flex-row items-center md:items-end gap-8">
        
        </div>
      </div>
        <img src={footer} className="w-1000 bg-blue-50"/>
   
      <div className="bg-blue-50 border-gray-300 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Drinkify. All Rights Reserved.
      </div>
      
    </footer>
   </div>
   </>
  );
};

export default Footer;

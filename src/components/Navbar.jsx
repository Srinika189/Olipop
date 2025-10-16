import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigation = (path) => {
    navigate(path); 
    setIsOpen(false);  
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 select-none">
      <nav className="flex items-center justify-between px-6 py-4 bg-transparent">
      
        <div className="cursor-pointer">
          <img
            src={logo}
            alt="OLIPOP"
            onClick={() => handleNavigation("/home")}
            className="h-12"
          />
        </div>

        
        <button
          onClick={() => setIsOpen(true)}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col gap-1 select-none"
        >
          <span className="block w-8 h-0.5 bg-teal-900"></span>
          <span className="block w-8 h-0.5 bg-teal-900"></span>
          <span className="block w-8 h-0.5 bg-teal-900"></span>
        </button>

        <img src="https://ik.imagekit.io/dg9ze4st5i/Adobe_Express_-_file-removebg-preview.png"className="h-10 w-10" onClick={()=>{navigate('/cart')}} alt="cart"/>
      </nav>

     
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-amber-100 z-40 transform transition-transform duration-500 ${
          isOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
       
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-6 right-168 w-10 h-10 rounded-full flex items-center justify-center text-green-900 text-xl select-none"
        >
          X
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 h-full">
         
          <div className="flex flex-col justify-center items-center bg-orange-50 text-teal-900">
            <nav className="flex flex-col items-center gap-8 text-4xl font-bold">
              <button onClick={() => handleNavigation("/home")}>HOME</button>
              <button onClick={() => handleNavigation("/shop")}>SHOP</button>
              <button onClick={() => handleNavigation("/cart")}>
                CART
              </button>
              
            </nav>

            <div className="flex gap-6 mt-12 text-lg">
              <a href="#">YouTube</a>
              <a href="#">Instagram</a>
              <a href="#">TikTok</a>
            </div>
          </div>

        
          <div
            className="hidden md:block bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://ik.imagekit.io/dg9ze4st5i/olipop%20ham.jpg?updatedAt=1756095860207')",
            }}
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;


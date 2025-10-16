import Navbar from "./Navbar";
import Footer from "./Footer";
import { useCart } from "../context/CartContext.jsx";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, addToCart, removeFromCart, clearCart } = useCart();
  const cartItems = Object.values(cart);
  const total = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  const navigate=useNavigate();

  const [orderSuccess, setOrderSuccess] = useState(false);

  const handleBuyNow = () => {
    clearCart(); 
    setOrderSuccess(true); 
  };

  return (
    <>
      <div className="min-h-screen bg-amber-50 select-none">
        <Navbar />

        <div className="p-10">
          <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

          {cartItems.length === 0 && !orderSuccess ? (
           <div className="text-center">
             <p className="text-gray-600 p-9 font-bold">Your cart is empty</p>
             <button className="text-white bg-slate-600 p-3 rounded-lg   shadow-xl " onClick={()=>{navigate('/shop')}}>Go to shop</button>
           </div>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-4 bg-white shadow rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-contain"
                    />
                    <div>
                      <h2 className="text-xl font-bold">{item.name}</h2>
                      <p className="text-gray-600">₹{item.price} each</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => removeFromCart(item)}
                      className="bg-slate-600 px-3 py-1 rounded-lg text-white font-bold"
                    >
                      -
                    </button>
                    <span className="font-bold text-lg">{item.qty}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-slate-600 px-3 py-1 rounded-lg text-white font-bold"
                    >
                      +
                    </button>
                  </div>

                  <p className="font-bold text-lg">
                    ₹{item.qty * item.price}
                  </p>
                </div>
              ))}

            
              {cartItems.length > 0 && (
                <div className="flex justify-between items-center p-4 bg-white shadow rounded-lg font-bold text-xl">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>
              )}

              
              {cartItems.length > 0 && (
                <div className="text-right">
                  <button
                    onClick={handleBuyNow}
                    className="bg-slate-600 text-white px-6 py-2 rounded-lg font-bold"
                  >
                    Buy Now
                  </button>
                </div>
              )}

              
              {orderSuccess && (
                <div className="text-center">
                  <p className="text-green-600 font-bold text-lg mt-4 text-center">
                   Order successful!
                </p>
                <p className="text-slate-600 font-bold text-xl mt-6 text-center">
                  GO TO SHOP TO BUY MORE

                </p>
                </div>
                
             )}
            </div>
          )}
        </div>
      
         
      </div>

    
    </>
  );
}

export default Cart;

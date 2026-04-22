
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import {useState} from "react";
import Footer from "./Footer";
import Productlist from "./Productlist";
import ProductDetail from "./ProductDetail";
import NotfoundPage from "./NotfoundPage";
import Loading from "./Loading";


function App() {
  const [cart , setcart] = useState({});
  function handleAddCart(productid , count){
    let oldcount = cart[productid] || 0;
    const newcart = {...cart, [productid]: oldcount + count};
    setcart(newcart)
    const cartString = JSON.stringify(newcart);
    localStorage.setItem("my-cart ", cartString)
  }
  const totalCount = Object.keys(cart).reduce((previes , current)=> {return previes + cart[current]}, 0); 
  return (
    <div className="bg-gray-500 h-screen flex flex-col justify-between overflow-scroll">
      <Navbar count={totalCount}/>
      <div className="grow overflow-scroll">
       <Routes>
         <Route path="/" element={<Productlist/>} />
         <Route path="/detail/:sku" element={<ProductDetail onAddCart={handleAddCart}/>} />
         <Route path="*" element={<NotfoundPage />} />
       </Routes>
       </div>
      <Footer/>
    </div>
  );
}

export default App;
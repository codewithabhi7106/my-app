import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { HiShoppingCart } from "react-icons/hi";
import {Link} from "react-router-dom";


function Navbar({count}) {
const [open , setopen ] = useState(false)
   return (
      <div className="bg-gray-600 p-4 text-xl text-amber-500 font-bold flex items-center justify-between ">
         <div className="flex items-center">
           <button className="text-amber-500 text-4xl p-2 rounded-2xl" onClick={()=>{setopen(!open)}}>
               <FiMenu />
           </button>
            <h1>Mahavir</h1>
         </div>
         <div className="relative">
         <Link to="/cart" >
           <HiShoppingCart className="text-6xl  "/>
         </Link>
         <span className="text-gray-700 absolute top-2 right-5"> {count}</span>
         </div>
         {
          open && <div className="absolute top-0 left-0 rounded-lg bg-gray-500 text-amber-500 text-xl font-bold p-4"> 
          <div  className="flex items-center justify-between">
            <button className="text-amber-500 text-4xl p-2 rounded-2xl" onClick={()=>{setopen(!open)}}>
               <FiX />
            </button>
            <h1>Mahavir</h1>
          </div>
          <div className="pl-4">
           <Link to="/">Home</Link>
           <h1>Contant</h1>
           <h1>About</h1>
           <h1>Login</h1>
          </div>
          </div> 
         }
      </div>
   )
}
export default Navbar;
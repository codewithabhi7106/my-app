import {useState ,useEffect} from "react";
import { getproductData } from "./api";
import Loading from "./Loading";
import CartPage from "./CartPage";

function CartDetail({cart}){
const [product,setproduct]=useState();
console.log("pro",product)

useEffect(()=>{
const promises = Object.keys(cart).map((productid)=> {
  return getproductData(productid);
})
const bigpromes =Promise.all(promises);
bigpromes.then((data)=>{
return setproduct(data)
})
},[cart]);

if(!product){
  return <Loading/>
}else if (product.length==0){
  return <h1> YOUR CART IS CURRENTLY EMPTY.</h1>
}else{
return (
  <div className="flex justify-between flex-col md:flex-row">
  <div className="min-w-xs w-full bg-amber-600">
  {product.map((item)=>{
      return <CartPage 
      key={item.id}
      {...item}/>
    })}
  </div>
  <div className=" min-w-xs max-w-lg w-full p-2">
         <div className="bg-amber-500 p-4 space-y-1">
          <div className="p-4 bg-amber-400"><h1>CART TOTALS</h1></div>
          <div className="flex p-4 bg-amber-400">
           <h1>Add Couponse</h1>
           <h2>hii</h2>
          </div>
         <div className="bg-amber-400 flex p-4 justify-between">
          <div>
            <h1>Estimated Totals</h1>
            <h2>shoping will be calculatad at checkout.</h2>
          </div>
          <div><h1>$1200</h1></div>
         </div>
         <div className="py-4"><button className=" bg-amber-600 px-8 p-2 w-full rounded-3xl">Process</button></div>
        </div>
  </div>
  </div>
)
}}

export default CartDetail
export default function CartPage({thumbnail,brand,price,title }){
    return (
        <div className="bg-amber-600 p-6 m-2"> 
          <div>
            <div className="flex justify-between">
            <div className="flex justify-between items-center gap-4 w-full bg-amber-700">
             <div>
               <img className="w-18 bg-white" src={thumbnail}/> 
             </div> 
             <div className="w-full min-w-30">
              <h1 className="text-xl text-red-600">{brand}</h1>  
              <h1>{price}</h1>
              <h1>{title}</h1>
              <div>
                <div className="w-36">
                    <button className="p-2 text-2xl">-</button>
                    <input type="number" 
                    value={1}
                     className="border border-black w-12 m-2 p-2 rounded-md px-2 text-xl" />
                    <button className="p-4 text-2xl">+</button>
                  </div>
              </div>
             </div>
             </div> 
             <div className=" p-4 text-end">
              <h1>${price}</h1>
              <h1 className="rounded-lg bg-gray-400 p-1">save{price}</h1>
              </div> 
            </div>
          </div>
        </div>
    )
}
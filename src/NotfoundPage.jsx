
import {Link} from "react-router-dom";


export default function NotfoundPage(){
    return(
        <div className="flex justify-center items-center bg-amber-300">
          <div className="flex flex-col md:flex-row max-w-screen bg-gray-200 m-4">
            <div className=" m-auto md:w-1/3 p-4 aspect-auto max-w-sm md:max-w-xl">
                <h1 className="md:text-6xl text-6xl text-orange-500 text-bold p-4">404!</h1>
                <h1 className="text-4xl p-2">OOOps!</h1>
                <h1 className="text-4xl p-2">Page Not Found</h1>
                <p className="md:text-2xl text-xl p-2 mb-8">This page doesn't exist or was removed! We suggest going back to the home page.</p>
                <Link to="/" className="bg-amber-500 text-white hover:bg-gray-200 font-bold py-4 px-4 rounded-xl text-lg">
                    Back to HomePage
                </Link>
            </div>
            <div className="aspect-square">
              <img className="w-full h-full object-cover" src="https://img.freepik.com/free-vector/404-error-with-tired-person-concept-illustration_114360-7899.jpg"></img>
            </div>
         </div>
        </div>
    )
}
import { ImSpinner9 } from "react-icons/im";

export default function Loading (){
    return (
        <div className="min-h-screen flex justify-center items-center bg-amber-200">
           <div className="flex flex-col items-center">
            <ImSpinner9 className="text-9xl animate-spin"/>
            <h1 className="text-3xl font-bold">Loading...</h1>
           </div>
        </div>
    )
}

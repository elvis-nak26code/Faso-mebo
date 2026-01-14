import { RxDividerVertical } from "react-icons/rx"
import Nav from "../../components/NavBar"
import Card from "./card"
export default function RotateText(){
    return(
        
        <div className=" ">
            <div className="overflow-y-auto flex flex-col gap-2 mt-14">
                <div className=" min-h-14 fixed top-0 left-0 right-0 z-50 flex justify-end ">
                    <div className=" h-full w-[80%] flex justify-center items-center">
                        <Nav/>
                    </div>
                </div>
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </div>
        </div>
        
    )
}
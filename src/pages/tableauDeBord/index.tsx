import { useEffect, useState } from 'react';
import Toast from '../../components/tast/index.tsx'
import Menu from './menu.tsx'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom";

import { useUser } from '../../context/useUser.tsx';

export default function TDBord(){
    const { user, loading } = useUser();


    const [deconnected , setDeconnect] = useState(false)
    const navigate = useNavigate();
    const handleLogout = () => {
        localStorage.removeItem("token"); // ❌ supprime le token
        setTimeout(()=>{
            navigate("/connextion"); 
        },2000)
                    // 🔁 redirection
    };

    // useEffect(()=>{
    //     navigate(0); 
    // },[])

    

    return(
        <div className="bg-green-900 h-[100vh] w-full flex   rounded-xl">
            <div className="w-[20%] flex flex-col justify-center items-center ">
                <div className="bg-emerald-100 border-3 border-[var(--border)] text-white w-[98%] min-h-20 flex gap-3">
                        <div className="bg-[var(--vert)] rounded-full h-20 w-20 m-1 flex items-center justify-center text-5xl font-bold">N</div>
                        <div className="h-full  flex flex-col justify-center">
                            <p className="text-[1.6rem] text-black font-bold flex flex-col">
                                <span className='text-[1.4rem]'>{user?.nom? (user?.nom):('')}</span>
                                <span className='text-[.9rem]' >{user?.role? (user?.role):('')}</span>
                            </p>
                        </div>
                </div>
                <div className="flex flex-col justify-center  items-center w-full  h-[60%] gap-2">
                    <Link className=" border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-green-950 h-14 text-white" to="global">Apercue</Link>
                    {!loading && user?.role !== "RESPONSABLE" && (
                            <Link className=" border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-green-950 h-14 text-white" to="projet">Tout les projets</Link>
                    )}
                    <Link className=" border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-green-950 h-14 text-white" to="projet">Mes projets</Link>
                    <Link className=" border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-green-950 h-14 text-white" to="materiaux">Gestion des matériaux</Link>
                    {!loading && user?.role !== "RESPONSABLE" && (
                            <Link className=" border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-green-950 h-14 text-white" to="employer">Responsable</Link>
                    )} 
                    <Link className=" border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-green-950 h-14 text-white" to="employer">Calcule</Link>
                </div>

                <button
                    onClick={() => { setDeconnect(true); handleLogout() }}
                    className="border-1 btn btn-outline h-20 min-w-[97%] text-[1.4rem]  bg-red-950 h-14 text-white">
                        Deconnecte
                    </button>
            </div>

            <div className="bg-[var(--bg)] w-[80%] overflow-y-auto p-3">
                    {/* <Global/> */}
                    <Outlet/>
            </div>
            <Menu/>
            {deconnected && <Toast text="Vous venez de vous déconnecter" />}
        </div>
    )
}
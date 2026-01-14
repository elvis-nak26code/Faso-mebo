import Status from "./status"
import IconLieu from '../../assets/icons8lieu.png'
import Dialogue from "../../components/detailDialogue";
import { FaMapMarkerAlt } from "react-icons/fa";
export default function Card(){
    return(
        <div>
            {/* <Status/> */}
            <div className="card lg:card-side bg-base-100 shadow-sm">
                <figure className="w-[25%]">
                    <img
                        src="https://img.freepik.com/photos-gratuite/vue-aerienne-routes-tordues-entourees-parcs-au-milieu-ville_181624-25726.jpg?semt=ais_hybrid&w=740&q=80"
                        alt="Album" />
                </figure>
                <div className="card-body bg-white text-black w-[70%] ">
                    <h2 className="card-title text-2xl">Projet intégré de construction et d’aménagement d’une route moderne à fort impact socio-économique</h2>
                    <p className=" text-[1rem]">
                        Ce projet consiste en la construction et l’aménagement complet d’une route moderne destinée à améliorer durablement la mobilité des personnes et des biens entre plusieurs zones stratégiques. Il vise à répondre aux besoins croissants de circulation, à réduire le temps de trajet et à renforcer la sécurité routière, tout en soutenant le développement économique et social des localités traversées.
                
                    </p>
                    <div className=" h-12">
                        <div className="flex w-full ">
                            <div className="card bg-[var(--jaune)]/50 rounded-box grid min-h-full grow place-items-center ">Date de debut : <span className="font-extrabold">01/02/2026</span></div>
                            <div className="divider divider-horizontal font-extrabold">---</div>
                            <div className="card bg-[var(--rouge)]/50 rounded-box grid min-h-full grow place-items-center ">Date de fin : <span className="font-extrabold">01/03/2026</span></div>
                        </div>
                    </div>
                    <div className="pl-5 bg-black/80 mt-1 rounded-2xl h-9 p-2 flex items-center justify-start text-[1.1rem]  font-extrabold text-emerald-300">
                            Responsable : <span className="ml-3 text-white"> Nacanabo Elvis </span>  <span className="ml-3 text-white">/ Tel : 64593395</span> 
                    </div>
                    <div className="text-[1.1rem] h-12 border border-[var(--border)]  rounded-2xl flex justify-start items-center text-black font-extrabold gap-3 p-3">
                        <FaMapMarkerAlt size={25} color="red"/>
                        <span>Bobo Dioulasso Secteur 24</span>
                    </div>
                    <div className="card-actions justify-end items-center ">
                        <div className="badge badge-warning p-2 mr-8">Terminer</div>
                        <button className="btn btn-success">Marquer comme terminer</button>
                        <button className="btn btn-error">abandonner</button>
                        <button className="btn btn-primary">Mofifier</button>
                        <Dialogue/>
                    </div>
                </div>
            </div>
        </div>
    )
}
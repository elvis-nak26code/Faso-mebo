import Global from '../tableauDeBord/globale/index.tsx'
import Menu from './menu.tsx'
import { Outlet } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function TDBord(){
    return(
        <div className="bg-white/90 h-[100vh] w-full flex  p-2 rounded-xl">
            <div className="w-[20%] flex flex-col justify-center items-center gap-16">
                <div className="bg-[var(--bg2)] border-3 border-[var(--border)] text-white w-[95%] min-h-20 rounded-full flex gap-3">
                        <div className="bg-[var(--vert)] rounded-full h-20 w-20 m-1 flex items-center justify-center text-5xl font-bold">N</div>
                        <div className="h-full  flex flex-col justify-center">
                            <p className="text-[1.6rem] text-black">Nacanabo elvis</p>
                        </div>
                </div>
                <div className="flex flex-col gap-10 items-center w-full">
                    <Link className="btn btn-outline h-11 min-w-[80%] text-[1.4rem] rounded-2xl bg-[var(--btn)] h-14 text-white" to="/">Apercue</Link>
                    <Link className="btn btn-outline h-11 min-w-[80%] text-[1.4rem] rounded-2xl bg-[var(--btn)] h-14 text-white" to="projet">Mes projets</Link>
                    <Link className="btn btn-outline h-11 min-w-[80%] text-[1.4rem] rounded-2xl bg-[var(--btn)] h-14 text-white" to="projet">Tout les projet</Link>
                    <Link className="btn btn-outline h-11 min-w-[80%] text-[1.4rem] rounded-2xl bg-[var(--btn)] h-14 text-white" to="materiaux">Gestion des matériaux</Link>
                    <Link className="btn btn-outline h-11 min-w-[80%] text-[1.4rem] rounded-2xl bg-[var(--btn)] h-14 text-white" to="employer">Emploter</Link>
                </div>
                <button className="btn btn-outline  h-14 min-w-[60%] text-[1.4rem] rounded-2xl bg-[var(--red)] text-white">Deconnecte</button>
            </div>

            <div className="bg-[var(--bg)] w-[80%] overflow-y-auto p-3">
                    {/* <Global/> */}
                    <Outlet/>
            </div>
            <Menu/>
        </div>
    )
}
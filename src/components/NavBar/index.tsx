export default function Nav(){
    return(
        <div className="navbar text-black shadow-sm h-full backdrop-blur-xl bg-white/50">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl">Projets</a>
            </div>
            <div className="filter mr-3">
                <input className="btn filter-reset" type="radio" name="metaframeworks" aria-label="Tout"/>
                <input className="btn" type="radio" name="metaframeworks" aria-label="Terminer"/>
                <input className="btn" type="radio" name="metaframeworks" aria-label="En cour"/>
                <input className="btn" type="radio" name="metaframeworks" aria-label="En retars"/>
            </div>
            <div className="flex  w-[45%] h-full justify-center items-center ">
                <input type="text" placeholder="Recherche" className="input input-bordered w-full bg-white" />
            </div>
    </div>
    )
}
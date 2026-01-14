export default function Menu(){
    return(
        <>
            <div className="fab">
                {/* a focusable div with tabIndex is necessary to work on all browsers. role="button" is necessary for accessibility */}
                <div tabIndex={0} role="button" className="btn btn-lg btn-circle btn-info w-20 h-20 text-4xl">+</div>
            
                {/* close button should not be focusable so it can close the FAB when clicked. It's just a visual placeholder */}
                <div className="fab-close">
                    Close <span className="btn btn-circle btn-lg btn-error">✕</span>
                </div>
            
                {/* buttons that show up when FAB is open */}
                <div className="text-black p-2 rounded-2xl font-extrabold bg-amber-50">Ajouter Materiel <button className="btn btn-lg btn-circle">A</button></div>
                <div className="text-black p-2 rounded-2xl font-extrabold bg-amber-50">Ajouter employer <button className="btn btn-lg btn-circle">B</button></div>
                <div className="text-black p-2 rounded-2xl font-extrabold bg-amber-50">Ajouter Projet <button className="btn btn-lg btn-circle">C</button></div>
            </div>
        </>
    )
}
type ColapceProps = {
    model: string;
    value: string;
};

export default function Colapce({model , value}:ColapceProps){
    
    return(
        <div tabIndex={0} className="collapse collapse-arrow bg-black/3 border-3 mb-1">
            <div className="text-[var(--btn)] collapse-title font-semibold after:start-5 after:end-auto pe-4 ps-12 flex justify-between">
                Aménagement et pavage de la voie du marché de Tampouy
                <div className={`badge ${model} p-2`}>{value}</div>
            </div>
            <div className="text-[var(--btn)] collapse-content text-sm">
            Ce projet consiste à aménager et paver une voie principale située aux abords du marché de Tampouy afin de faciliter la circulation des piétons et des engins, réduire la poussière en saison sèche et améliorer l’évacuation des eaux de pluie.
            Les travaux comprennent le décapage du sol, la mise en place de la fondation, le pavage, ainsi que les finitions et le nettoyage du site.
            </div>
        </div>
    )
}
type CardProps = {
    date: string
    tachesRealisees: string
    description?: string
    materiauxUtilises?: string
  }
  
  export default function Card({
    date,
    tachesRealisees,
    description,
    materiauxUtilises
  }: CardProps) {
  
    return (
      <div className="card w-full shadow-sm bg-white mb-3 border border-[var(--border)]">
        <div className="card-body">
  
          <h2 className="card-title font-extrabold text-[1.3rem] text-red-500">
            {new Date(date).toLocaleDateString()}
          </h2>
  
          <p>
            <span className="font-extrabold text-[1.3rem] text-emerald-800 underline">
              Tâches réalisées
            </span>{" "}
            <span className="text-[1.2rem]">
              {tachesRealisees}
            </span>
          </p>
  
          {description && (
            <p className="text-[1.1rem] flex flex-col">
              <span className="font-extrabold text-[1.3rem] text-amber-500 underline">
                Description
              </span>
              {description}
            </p>
          )}
  
          {materiauxUtilises && (
            <>
              <span className="font-extrabold text-[1.3rem] text-amber-500 underline">
                Matériaux utilisés
              </span>
              <p className="text-[1.1rem]">
                {materiauxUtilises}
              </p>
            </>
          )}
  
        </div>
      </div>
    )
  }
  
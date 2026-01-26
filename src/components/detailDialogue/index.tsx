import { useEffect, useState } from "react"
import Card from "./card"
const API_URL = import.meta.env.VITE_API_URL;

type Progression = {
  date: string
  tachesRealisees: string
  description?: string
  materiauxUtilises?: string
}

export default function Dialogue({ projetId }: { projetId: string }) {

  const [progressions, setProgressions] = useState<Progression[]>([])
  const [loading, setLoading] = useState(false)

  const fetchProgressions = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem("token")

      const res = await fetch(
        `${API_URL}/api/edit/projets/${projetId}/progression`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await res.json()
      setProgressions(data.progressions)

    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <button
        className="btn btn-accent"
        onClick={() => {
          fetchProgressions()
          ;(document.getElementById("my_modal_3") as HTMLDialogElement).showModal()
        }}
      >
        Details
      </button>

      <dialog id="my_modal_3" className="modal bg-black/60 backdrop-blur-md">
        <div className="modal-box w-11/12 max-w-7xl bg-white">

          <h3 className="font-bold text-[1.3rem] mb-4">
            Détails du projet
          </h3>

          {loading && (
            <p className="text-center font-bold">Chargement...</p>
          )}

          {!loading && progressions.length === 0 && (
            <p className="text-center">Aucune progression enregistrée</p>
          )}

          {!loading && progressions.map((item, index) => (
            <Card
              key={index}
              date={item.date}
              tachesRealisees={item.tachesRealisees}
              description={item.description}
              materiauxUtilises={item.materiauxUtilises}
            />
          ))}

          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
                ✕
              </button>
              <button className="btn">Close</button>
            </form>
          </div>

        </div>
      </dialog>
    </div>
  )
}

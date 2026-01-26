
import Dialogue from "../../components/detailDialogue";
import { FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import AddProgressionModal from "../../components/addProgression";
const API_URL = import.meta.env.VITE_API_URL;

type CardProps = {
    _id:string;
    titre: string;
    description: string;
    dateDebut: string;
    dateFin: string;
    responsable: {
        nom: string;
        telephone: string;
    };
    localisation: string;
    statut: string;
    image?: string; // image optionnelle
};

const deleteProjet = async (projetId: string): Promise<void> => {
  const token = localStorage.getItem("token");
  
  if (!token) {
    throw new Error("Utilisateur non authentifié");
  }

  const response = await fetch(
    `${API_URL }/api/edit/delprojets/${projetId}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    }
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Erreur lors de la suppression");
  }
  window.location.reload();
};

const marquerProjetTermine = async (projetId: string): Promise<void> => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error("Utilisateur non connecté");
  }

  const response = await fetch(
    `${API_URL }/api/edit/projets/${projetId}/terminer`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || "Erreur lors de la mise à jour");
  }
  window.location.reload();
};


export default function Card({
    _id,
    titre,
    description,
    dateDebut,
    dateFin,
    responsable,
    localisation,
    statut,
    image = "https://img.freepik.com/photos-gratuite/vue-aerienne-routes-tordues-entourees-parcs-au-milieu-ville_181624-25726.jpg?semt=ais_hybrid&w=740&q=80",
  }: CardProps) {
    // Couleur badge selon le statut
    const statutColor = statut.toLowerCase() === "terminer" ? "badge-success" : "badge-warning";
  
    return (
      <div className="card lg:card-side bg-base-100 shadow-lg rounded-xl overflow-hidden">
        <figure className="w-[25%]">
          <img src={image} alt={titre} className="object-cover h-full w-full" />
        </figure>
  
        <div className="card-body bg-white text-black w-[70%] flex flex-col justify-between">
          {/* Titre */}
          <h2 className="card-title text-2xl font-bold">{titre}</h2>
  
          {/* Description */}
          <p className="text-[1rem] text-gray-700">{description}</p>
  
          {/* Dates */}
          <div className="h-12 flex gap-2 mt-2">
            <div className="card bg-[var(--jaune)]/50 rounded-box flex justify-center items-center w-full">
              Date de debut : <span className="font-extrabold ml-1">{new Date(dateDebut).toLocaleDateString("fr-FR")}</span>
            </div>
            <div className="divider divider-horizontal font-extrabold">---</div>
            <div className="card bg-[var(--rouge)]/50 rounded-box flex justify-center items-center w-full">
              Date de fin : <span className="font-extrabold ml-1">{new Date(dateFin).toLocaleDateString("fr-FR")}</span>
            </div>
          </div>
  
          {/* Responsable */}
          <div className="pl-5 bg-black/80 mt-2 rounded-2xl h-10 p-2 flex items-center text-[1.1rem] font-extrabold text-emerald-300">
            Responsable : <span className="ml-3 text-white">{responsable.nom}</span>
            <span className="ml-3 text-white">/ Tel : {responsable.telephone}</span>
          </div>
  
          {/* Localisation */}
          <div className="text-[1.1rem] h-12 border border-[var(--border)] rounded-2xl flex items-center gap-3 p-3 text-black font-extrabold">
            <FaMapMarkerAlt size={25} color="red" />
            <span>{localisation}</span>
          </div>
  
          {/* Actions */}
          <div className="card-actions justify-end items-center mt-2">
            <div className={`badge ${statutColor} p-2 mr-4`}>{statut}</div>
            <button className="btn btn-success" 
            onClick={()=>marquerProjetTermine(_id)}
            >Marquer comme terminé</button>

            <button className="btn btn-error" 
            onClick={()=>deleteProjet(_id)}
            >Abandonner</button>
            {/* <button className="btn btn-primary">Modifier</button> */}
            <AddProgressionModal projetId={_id} />
            <Dialogue projetId={_id}/>
          </div>
        </div>
      </div>
    );
  }
  
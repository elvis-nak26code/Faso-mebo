
import { useEffect, useState } from "react";
import Nav from "../../components/NavBar"
import Card from "./card"
export default function RotateText(){
    type ResponsableType = {
        _id: string;
        nom: string;
        telephone: string;
      };
      
      type ProjetType = {
        _id: string;
        nom: string;
        localisation: string;
        dateDebut: string;          // ISO string ou format que tu récupères
        dateFin?: string;           // optionnel
        statut: "EN_COURS" | "TERMINE" | "EN_ATTENTE";  // selon ton enum Mongoose
        description?: string;
        responsable: ResponsableType; // populated responsable
        createdAt?: string;
        updatedAt?: string;
      };

    const [loadin , setLoading] = useState(false)
    const [projet, setProjet] = useState<ProjetType[]>([]);
    const API_URL = import.meta.env.VITE_API_URL;

    const fetchProjets = async () => {
        setLoading(true); // Indique que le chargement commence
        try {
          const token = localStorage.getItem("token");
          if (!token) throw new Error("Token manquant");
      
          const res = await fetch(`${API_URL}/api/edit/getAllProjet`, {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`, // passer le token
            },
          });
      
          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || "Erreur lors de la récupération des projets");
          }
      
          const data = await res.json();
          setProjet(data.projets ?? []); // Met à jour l'état avec la liste des projets
      
        } catch (err) {
          console.error("Erreur fetchProjets:", err);
          setProjet([]); // Si erreur, on met un tableau vide
        } finally {
          setLoading(false); // Fin du chargement
        }
      };
      
    useEffect(()=>{
        fetchProjets()
        // alert(JSON.stringify(projet))
    },[])

    return(
        
        <div className=" ">
            <div className="overflow-y-auto flex flex-col gap-2 mt-14">
                <div className=" min-h-14 fixed top-0 left-0 right-0 z-50 flex justify-end ">
                    <div className=" h-full w-[80%] flex justify-center items-center">
                        <Nav/>
                    </div>
                </div>
                {projet?.length > 0 ? (
                    projet.map((p) => (
                        <Card key={p._id}
                        _id={p._id}
                        titre={p.nom}
                        description={p.description}
                        dateDebut={p.dateDebut}
                        dateFin={p.dateFin}
                        responsable={p.responsable}
                        localisation={p.localisation}
                        statut={p.statut}
                        />
                    ))
                ) : (
                    <p className="text-red-800 ">Aucun projet trouvé</p>
                )}
                


                {/* <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card /> */}
            </div>
        </div>
        
    )
}
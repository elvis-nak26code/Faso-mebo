import { useState } from "react";
import Toast from "../tast";
import { useNavigate } from "react-router-dom";


export default function AddProjetModal() {
  const usenavigate = useNavigate()
  const [ok , stOk] = useState(false)
  const [formData, setFormData] = useState({
    nom: "",
    localisation: "",
    dateDebut: "",
    dateFin: "",
    statut: "",
    description:""
  });

  const handleChange = (
    e: React.ChangeEvent< HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");
      const res = await fetch("https://faso-mebo-api.onrender.com/api/edit/addprojet", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Erreur lors de l’envoi");
      }

      // alert("Projet ajouté avec succès ✅");
      stOk(true)
      document.getElementById("my_modal_2")?.close();

      setFormData({
        nom: "",
        localisation: "",
        dateDebut: "",
        dateFin: "",
        statut: "",
        description:""
      });
      usenavigate(0)
    } catch (error) {
      console.error(error);
      alert("Erreur serveur ❌");
    }
  };

  return (
    <div>
      {/* Bouton ouverture modal */}
      <button
        className="btn btn-accent"
        onClick={() =>
          document.getElementById("my_modal_2")?.showModal()
        }
      >
        Ajouter projet
      </button>

      {/* Modal */}
      <dialog
        id="my_modal_2"
        className="modal bg-black/60 backdrop-blur-md"
      >
        <div className="modal-box w-full max-w-4xl bg-white rounded-xl">
          <h3 className="mb-6 text-center text-lg font-bold text-green-600">
            Nouveau projet
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Nom du projet */}
            <div className=" w-full flex flex-col gap-2">
              <label className="label font-semibold text-black">
                Nom du projet
              </label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Nom du projet"
                className="input input-bordered w-full bg-white text-black/60 border-2 border-black/20"
                required
              />
            </div>

            {/* Localisation */}
            <div className="flex flex-col justify-start  gap-2">
              <label className="label font-semibold text-black ">
                Localisation
              </label>
              <input
                type="text"
                name="localisation"
                value={formData.localisation}
                onChange={handleChange}
                placeholder="Ex : Ouagadougou"
                className="input input-bordered w-full bg-white text-black/60 border-2 border-black/20"
              />
            </div>

            {/* Dates */}
            <div className=" flex  gap-2 ">
              <div className="w-[50%] flex flex-col gap-2">
                <label className="label font-semibold text-black">
                  Date début
                </label>
                <input
                  type="date"
                  name="dateDebut"
                  value={formData.dateDebut}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white text-black/60 border-2 border-black/20"
                />
              </div>

              <div className="w-[50%] flex flex-col gap-2">
                <label className="label font-semibold text-black">
                  Date fin
                </label>
                <input
                  type="date"
                  name="dateFin"
                  value={formData.dateFin}
                  onChange={handleChange}
                  className="input input-bordered w-full bg-white text-black/60 border-2 border-black/20"
                />
              </div>
            </div>

            {/* Statut */}
            <div className="flex flex-col gap-2">
              <label className="label font-semibold text-black">
                Statut du projet
              </label>
              <select
                name="statut"
                value={formData.statut}
                onChange={handleChange}
                className="select select-bordered w-full bg-white text-black/60 border-2 border-black/20"
              >
                <option value="">Choisir un statut</option>
                  <option value="EN_COURS">En cours</option>
                  <option value="TERMINE">Terminé</option>
                  <option value="EN_ATTENTE">En attente</option>
              </select>
            </div>

            <div className=" w-full flex flex-col gap-2">
              <label className="label font-semibold text-black">
                Nom du projet
              </label>
              <textarea 
                onChange={handleChange}
                name="description"
                placeholder="Accent" className="textarea text-black/60 textarea-accent bg-white w-full border-2 border-black/20"></textarea>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4">
              <button type="submit" className="btn btn-success">
                Enregistrer
              </button>

              <button
                type="button"
                className="btn btn-error"
                onClick={() =>
                  document.getElementById("my_modal_2")?.close()
                }
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      </dialog>
      {ok? (<Toast text="Projet ajouté avec succès ✅"/>):('')}
    </div>
  );
}

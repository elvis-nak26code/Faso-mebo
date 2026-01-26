import { useState } from "react";
import Toast from "../tast";
const API_URL = import.meta.env.VITE_API_URL;

type AddProgressionModalProps = {
  projetId: string;
};

export default function AddProgressionModal({ projetId }: AddProgressionModalProps) {
  const [ok, setOk] = useState(false);

  const [formData, setFormData] = useState({
    tachesRealisees: "",
    description: "",
    materiauxUtilises: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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

      const res = await fetch(
        `${API_URL}/api/edit/projets/${projetId}/progression`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      if (!res.ok) {
        throw new Error("Erreur lors de l’ajout de la progression");
      }

      setOk(true);
      document.getElementById("add_progression_modal")?.close();

      setFormData({
        tachesRealisees: "",
        description: "",
        materiauxUtilises: "",
      });
      alert("success")

    } catch (error) {
      console.error(error);
      alert("Erreur serveur ❌");
    }
  };

  return (
    <div>
      {/* Bouton ouverture modal */}
      <button
        className="btn btn-primary"
        onClick={() =>
          document.getElementById("add_progression_modal")?.showModal()
        }
      >
        Ajouter progression
      </button>

      {/* Modal */}
      <dialog
        id="add_progression_modal"
        className="modal bg-black/60 backdrop-blur-md"
      >
        <div className="modal-box w-full max-w-3xl bg-white rounded-xl">
          <h3 className="mb-6 text-center text-lg font-bold text-blue-600">
            Nouvelle progression
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Tâches réalisées */}
            <div className="flex flex-col gap-2">
              <label className="label font-semibold text-black">
                Tâches réalisées
              </label>
              <input
                type="text"
                name="tachesRealisees"
                value={formData.tachesRealisees}
                onChange={handleChange}
                placeholder="Ex : Coulage des fondations"
                className="input input-bordered w-full bg-white text-black/60 border-2 border-black/20"
                required
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-2">
              <label className="label font-semibold text-black">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Détails sur l’avancement"
                className="textarea textarea-accent bg-white text-black/60 border-2 border-black/20"
              />
            </div>

            {/* Matériaux utilisés */}
            <div className="flex flex-col gap-2">
              <label className="label font-semibold text-black">
                Matériaux utilisés
              </label>
              <input
                type="text"
                name="materiauxUtilises"
                value={formData.materiauxUtilises}
                onChange={handleChange}
                placeholder="Ciment, sable, fer..."
                className="input input-bordered w-full bg-white text-black/60 border-2 border-black/20"
              />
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
                  document.getElementById("add_progression_modal")?.close()
                }
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      </dialog>

      {ok && <Toast text="Progression ajoutée avec succès ✅" />}
    </div>
  );
}

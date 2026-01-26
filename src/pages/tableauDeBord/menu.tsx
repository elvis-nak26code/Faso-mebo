import React from "react";
import { useUser } from "../../context/useUser";
import AddProjet from "../../components/addprojet";

export default function Menu() {
  const { user, loading } = useUser();

  // Tant que les données de l'utilisateur ne sont pas récupérées, on peut afficher un loader
  if (loading) {
    return '';
  }

  // Si user n'existe pas après chargement, on peut afficher un message d'erreur ou rien
  if (!user) {
    return '';
  }

  // FAB pour les utilisateurs non ADMIN
  return (
    <>
        {user?.role && user.role !== "ADMIN" && (
            <div className="fab">
                {/* Bouton principal du FAB */}
                <div
                    tabIndex={0}
                    role="button"
                    className="btn btn-lg btn-circle btn-info w-20 h-20 text-4xl"
                >
                    +
                </div>

                {/* Bouton de fermeture */}
                <div className="fab-close">
                    Close <span className="btn btn-circle btn-lg btn-error">✕</span>
                </div>

                {/* Actions du FAB */}
                <div className="text-white p-2 pl-4 rounded-2xl font-extrabold bg-black">
                    Ajouter Materiel <button className="btn btn-lg btn-circle">A</button>
                </div>
                <div className="text-white p-2 pl-4 rounded-2xl font-extrabold bg-black">
                    Ajouter Employé <button className="btn btn-lg btn-circle">B</button>
                </div>
                <div className="text-white p-2 pl-4 rounded-2xl font-extrabold bg-black">
                    <AddProjet /> <button className="btn btn-lg btn-circle">C</button>
                </div>
            </div>
        )}
    </>
  );
}

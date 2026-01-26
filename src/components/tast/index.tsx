import { useState, useEffect } from "react";

interface ToastProps {
  text: string; // texte à afficher dans la toast
}

export default function Toast({ text }: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Affiche la toast avec un petit délai
    const showTimer = setTimeout(() => {
      setShow(true);
    }, 10);

    // Cache la toast après 3 secondes
    const hideTimer = setTimeout(() => {
      setShow(false);
    }, 3010);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div
      className={`fixed top-5 right-5 transition-all duration-500 ease-in-out ${
        show ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-10"
      }`}
    >
      <div className="alert alert-success shadow-lg">
        <span className="font-extrabold">{text}</span>
      </div>
    </div>
  );
}

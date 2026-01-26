import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../../context/useUser";
const API_URL = import.meta.env.VITE_API_URL;

export default function Loadin() {
    const { user, loading, fetchUser } = useUser();

    const navigate = useNavigate();

    const checkAuth = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/connextion");
            return;
        }

        try {
            const response = await fetch(`${API_URL}/api/edit/isConnected`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                navigate("/connextion");
                return;
            }

            const data = await response.json();

            if (data.isConnected === true ) {
                // alert('token valide ')
                navigate("/tableau/global");
            } else {
                navigate("/connextion");
            }

        } catch (error) {
            console.error(error);
            navigate("/connextion");
        }
    };

    useEffect(() => {
        if (!loading) {
            checkAuth();
        }
    }, [loading]);

    return (
        <div className="bg-white h-screen w-full flex justify-center items-center">
            <span className="w-[200px] loading loading-spinner bg-red-600"></span>
        </div>
    );
}

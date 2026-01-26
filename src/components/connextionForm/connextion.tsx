import Logo from '../../assets/logo.png'
import bg from '../../assets/bg.jpg'
import Toast from '../tast';
const API_URL = import.meta.env.VITE_API_URL;

import { useState } from 'react'
import { useNavigate } from 'react-router-dom';

export default function ConnextionForm(){
    const navigate = useNavigate()
    const [email, setEmail] = useState("");
    const [motDePasse, setPassword] = useState("");
    const [message , setMessage] = useState("")

    const submit = async (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        try {
            const response = await fetch(`${API_URL}/api/edit/login`, {
                method: "POST",
                headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    motDePasse,
                }),
            });
            const data = await response.json();
            localStorage.setItem("token", data.token);
            // alert(JSON.stringify(data))
            if (data.message) {
                setMessage(data.message);
        
                // On attend 2.5s pour que la toast disparaisse avant de naviguer
                setTimeout(() => {
                    navigate('/');
                }, 2000);
                } else {
                navigate('/');
                }

            }catch (error) {
                console.error(error);
                
                // alert('connextion echouet nn')
                navigate('/')
            }
    }

    return(
        <div
            style={{ backgroundImage: `url(${bg})` }}
            className={` bg-cover bg-center h-screen h-[100vh] w-full  flex justify-center items-center  flex-col `}>
            <form onSubmit={submit} className="border-white fieldset backdrop-blur-xl    border-base-300  rounded-box w-xl  border p-4 flex flex-col justify-center items-center gap-3.5">

                <legend className="fieldset-legend text-xl bg-white p-1 h-6 rounded-xl z-0 text-black">Connextion</legend>
                <img src={`${Logo}`} alt="" className='w-40 '/>
                <div className="w-[95%]  flex flex-col gap-1.5 z-10 ">
                    <label className="label text-white font-bold text-[1rem]">Email</label>
                    <input onChange={(e) => setEmail(e.target.value)} type="email" className="text-black input w-full h-14 text-[1.3rem] bg-white placeholder-black" placeholder="Email" />
                </div>
            
                <div className="w-[95%]  flex flex-col gap-1">
                    <label className="label text-white font-bold text-[1rem]">Password</label>
                    <input onChange={(e) => setPassword(e.target.value)} type="password"  className="text-black input w-full h-14 text-[1.3rem] bg-white placeholder-black" placeholder="Password" />
                </div>
                
            
                <button type='submit' className="btn btn-neutral mt-4  w-full h-14 text-[1.4rem]">Se connecter</button>
            </form>
            {message && <Toast text={message} />}
        </div>
    )
}
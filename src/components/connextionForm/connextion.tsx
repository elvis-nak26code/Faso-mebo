import Logo from '../../assets/logo.png'
export default function ConnextionForm(){
    return(
        <div className="h-[100vh] w-full  flex justify-center items-center flex-col bg-gradient-to-br from-red-900 via-red-700/90 to-emerald-800">
            <fieldset className="fieldset backdrop-blur-xl  bg-white/30    border-base-300  rounded-box w-xl  border p-4 flex flex-col justify-center items-center gap-3.5">

                <legend className="fieldset-legend text-xl bg-white p-1 h-6 rounded-xl z-0">Connextion</legend>
                <img src={`${Logo}`} alt="" className='w-40 '/>
                <div className="w-[95%]  flex flex-col gap-1.5 z-10 ">
                    <label className="label text-white font-bold text-[1rem]">Email</label>
                    <input type="email" className="input w-full h-14 text-[1.3rem]" placeholder="Email" />
                </div>
            
                <div className="w-[95%]  flex flex-col gap-1">
                    <label className="label text-white font-bold text-[1rem]">Password</label>
                    <input type="password" className="input w-full h-14 text-[1.3rem]" placeholder="Password" />
                </div>
                
            
                <button className="btn btn-neutral mt-4  w-full h-14 text-[1.4rem]">Se connecter</button>
            </fieldset>
        </div>
    )
}
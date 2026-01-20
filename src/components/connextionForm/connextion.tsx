import Logo from '../../assets/logo.png'
import bg from '../../assets/bg.jpg'
export default function ConnextionForm(){
    return(
        <div
            style={{ backgroundImage: `url(${bg})` }}
            className={` bg-cover bg-center h-screen h-[100vh] w-full  flex justify-center items-center  flex-col `}>
            <fieldset className="border-white fieldset backdrop-blur-xl    border-base-300  rounded-box w-xl  border p-4 flex flex-col justify-center items-center gap-3.5">

                <legend className="fieldset-legend text-xl bg-white p-1 h-6 rounded-xl z-0 text-black">Connextion</legend>
                <img src={`${Logo}`} alt="" className='w-40 '/>
                <div className="w-[95%]  flex flex-col gap-1.5 z-10 ">
                    <label className="label text-white font-bold text-[1rem]">Email</label>
                    <input type="email" className="text-black input w-full h-14 text-[1.3rem] bg-white placeholder-black" placeholder="Email" />
                </div>
            
                <div className="w-[95%]  flex flex-col gap-1">
                    <label className="label text-white font-bold text-[1rem]">Password</label>
                    <input type="password"  className="text-black input w-full h-14 text-[1.3rem] bg-white placeholder-black" placeholder="Password" />
                </div>
                
            
                <button className="btn btn-neutral mt-4  w-full h-14 text-[1.4rem]">Se connecter</button>
            </fieldset>
        </div>
    )
}
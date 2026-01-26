import LogoCours from '../../../assets/icons8-en-cours-96.png'
import Termine from '../../../assets/encours.png'
import Retard from '../../../assets/icons8-en-retard-100.png'
import Colapce from './colapce.tsx'
import RotateText from './rotateTexpte.tsx'
import Classement from './classement.tsx'
import State from './state.tsx'

import Cammenbaire from '../globale/diagrameCammenbair'

export default function Global(){
    return(
        <div className=" h-full">
            <div className="h-[25%]  w-full flex justify-around items-center">

                <div className="bg-green-900 text-white border-3 border-[var(--border)] h-[80%] w-[23%] rounded-2xl p-2 flex flex-col justify-around">
                    <div className="h-[18%]  font-bold">En cours</div>
                    <div className="h-[53%] w-full  flex justify-center gap-8 items-center">
                        <img src={`${LogoCours}`} alt="" className='h-14'/>
                        <div className='font-bold text-4xl '>45</div>
                    </div>
                    <div className="h-[23%] bg-yellow-600 rounded-b-xl font-extrabold flex items-center justify-center">Nombre de projets en cours</div>
                </div>

                <div className="bg-yellow-900 border-3 border-[var(--border)] h-[80%] w-[23%] rounded-2xl p-2 flex flex-col justify-around">
                    <div className="h-[18%]  font-bold">En retard</div>
                    <div className="h-[53%] w-full  flex justify-center gap-8 items-center">
                        <img src={`${Retard}`} alt="" className='h-14'/>
                        <div className='font-bold text-4xl '>45</div>
                    </div>
                    <div className="h-[23%] bg-yellow-600 rounded-b-xl font-extrabold flex items-center justify-center">Projets en retard</div>
                </div>

                <div className="bg-red-900 border-3 border-[var(--border)] h-[80%] w-[23%] rounded-2xl p-2 flex flex-col justify-around">
                    <div className="h-[18%]  font-bold">terminés</div>
                    <div className="h-[53%] w-full  flex justify-center gap-8 items-center">
                        <img src={`${Termine}`} alt="" className='h-14'/>
                        <div className='font-bold text-4xl '>45</div>
                    </div>
                    <div className="h-[23%] bg-yellow-600 rounded-b-xl font-extrabold flex items-center justify-center"> Projets terminés</div>
                </div>


                <div className=" border-3 border-[var(--border)] h-[80%] w-[23%] rounded-2xl p-2 flex flex-col justify-around">
                    <div className="h-[18%]  font-bold text-black">terminés</div>
                    <div className="h-[53%] w-full  flex justify-center gap-8 items-center">
                        {/* <img src={`${Termine}`} alt="" className='h-14'/> */}
                        <div className='font-bold text-4xl text-black'>45 sur 100 </div>
                    </div>
                    <div className="h-[23%] bg-yellow-600 rounded-b-xl font-extrabold flex items-center justify-center"> Projet Total </div>
                </div>
            </div>

            <div className="h-[75%]  w-full flex items-center justify-around ">
                <div className="bg-[var(--bg2)] h-full w-[38%] rounded-2xl border-3 border-[var(--border)] p-2 font-bold">
                    <p className='text-black h-[10%]'>Faire des calcule</p>
                    <div className='  h-[90%] place-items-center justify-items-center flex justify-center items-center text-black flex-col'>
                            
                    </div>
                </div>

                <div className="bg-[var(--bg2)] h-full w-[58%] rounded-2xl border-3 border-green-900 p-2">
                    <p className='text-black h-[10%] font-bold'>Appercue rapide des projets</p>
                    <div className=' h-[90%] overflow-auto'>
                            <Colapce value='En retard' model="badge-error"/>
                            <Colapce value='Terminer' model="badge-success"/>
                            <Colapce value='En retard' model="badge-error"/>
                            <Colapce value='Terminer' model="badge-success"/>
                            <Colapce value='en cour' model="badge-warning"/>
                            <Colapce value='En retard' model="badge-error"/>
                            <Colapce value='En cour' model="badge-warning"/>
                            <Colapce value='En retard' model="badge-error"/>
                            <Colapce value='Terminer' model="badge-success"/>
                            <Colapce value='En retard' model="badge-error"/>
                            <Colapce value='Terminer' model="badge-success"/>
                            <Colapce value='en cour' model="badge-warning"/>
                            <Colapce value='En retard' model="badge-error"/>
                            <Colapce value='En cour' model="badge-warning"/>
                    </div>
                </div>

            </div>

            {/* <div className="h-[25%]  w-full flex items-center justify-around">
                <div className="bg-[var(--bg2)] h-[80%] w-[38%] rounded-2xl border-3 border-[var(--border)] flex justify-center items-center">
                    <RotateText />
                </div>
                <div className="bg-[var(--bg2)] h-[80%] w-[58%] rounded-2xl border-3 border-[var(--border)] overflow-auto">
                    <Classement/>
                </div>
            </div> */}
        </div>
    )
}
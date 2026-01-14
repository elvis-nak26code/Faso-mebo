import Card from "./card"
export default function Dialogue(){
    return(
        <div>
            {/* You can open the modal using document.getElementById('ID').showModal() method */}
            <button className="btn btn-accent " onClick={()=>document.getElementById('my_modal_3').showModal()}>Details</button>
            <dialog id="my_modal_3" className="modal bg-black/60 backdrop-blur-md">
                <div className="modal-box w-11/12 max-w-7xl bg-white">
                    <h3 className="font-bold text-lg text-[1.3rem]">Details du projet</h3>
                    <p className="py-4 flex flex-col justify-between">
                        <Card/>
                        <Card/>
                        <Card/>
                        <Card/>
                    </p>
                    <div className="modal-action">
                        <form method="dialog">
                          {/* if there is a button, it will close the modal */}
                            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                            <button className="btn">Close</button>
                        </form>
                    </div>
                </div>
            </dialog>
        </div>
    )
}
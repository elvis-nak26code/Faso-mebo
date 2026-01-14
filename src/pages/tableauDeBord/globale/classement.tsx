export default function Classement(){
    return (
        <ul className="list bg-[var(--bg)] rounded-box shadow-md">

            <li className="p-4 pb-2 text-xs opacity-60 tracking-wide text-black font-extrabold text-[1.1rem]">Classemet des employers</li>
            
            <li className="list-row bg-white text-black">
                <div className="text-4xl font-thin opacity-30 tabular-nums">01</div>
                <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/4@94.webp"/></div>
                <div className="list-col-grow">
                    <div>Ellie Beilish</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Bears of a fever</div>
                </div>
            </li>
            
            <li className="list-row bg-[var(--btn)]">
                <div className="text-4xl font-thin opacity-30 tabular-nums">02</div>
                <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/4@94.webp"/></div>
                <div className="list-col-grow">
                    <div>Ellie Beilish</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Bears of a fever</div>
                </div>
            </li>

            <li className="list-row bg-white text-black">
                <div className="text-4xl font-thin opacity-30 tabular-nums">03</div>
                <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/4@94.webp"/></div>
                <div className="list-col-grow">
                    <div>Ellie Beilish</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Bears of a fever</div>
                </div>
            </li>

            <li className="list-row bg-[var(--btn)]">
                <div className="text-4xl font-thin opacity-30 tabular-nums">04</div>
                <div><img className="size-10 rounded-box" src="https://img.daisyui.com/images/profile/demo/4@94.webp"/></div>
                <div className="list-col-grow">
                    <div>Ellie Beilish</div>
                    <div className="text-xs uppercase font-semibold opacity-60">Bears of a fever</div>
                </div>
            </li>
            
            
        </ul>
    )
}
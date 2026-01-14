export default function Cammenbaire(){
    return(
        <div
            className="radial-progress bg-primary text-primary-content border-primary border-4"
            style={{ "--value": 70 ,"--size": "13vw",  } as React.CSSProperties  } aria-valuenow={70} role="progressbar">
            70%
        </div>
    )
}
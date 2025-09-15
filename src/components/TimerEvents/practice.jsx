import { useRef, useState } from "react"

export function TimeRahul(){
    const[msg,setMsg] = useState("");
    let thread = useRef();

    function level1()
{

    setMsg("volume up to 20%")
}
function level2()
{
     setMsg("volume up to 70%")
}

function level3()
{
     setMsg("volume up to 100%")
}

     function handleclick(){
        setTimeout(level1,2000);
     thread.current=setTimeout(level2,2000);
        setTimeout(level3,5000);
     }


     function handleCancleclick(){
        clearTimeout(thread.current)
     }
     
    return(
        <div>
            <button className="btn btn-warning m-2" onClick={handleCancleclick}>cancle</button>
            <button className="bi bi-volume-up btn btn-danger " onClick={handleclick}></button>
            <h1>{msg}</h1>
        </div>
    )
}
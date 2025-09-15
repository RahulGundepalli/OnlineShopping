import { useRef, useState } from "react"

export function TimerEvent(){

    const[msg,setMsg] =useState('0%');
    
    let thread =useRef(null);
    
    function level1(){

        setMsg("volume up to 20%");

    }

     function level2(){
       setMsg("volume up to 70%");
    }

     function level3(){
   setMsg("volume up to 100%");
    }

function handleVolumeClick(){

   setTimeout(level1,2000);
   thread.current= setTimeout(level2,5000);
   setTimeout(level3,10000);

}
function handleCancleClick(){
    clearTimeout(thread.current);

}


    return(
        <div>
            <button className="btn btn-warning me-2" onClick={handleCancleClick}>Cancle</button>
            <button onClick={handleVolumeClick} className="bi bi-volume-up btn btn-primary me-2"></button>
            <span>{msg}</span>
        </div>
    )
}
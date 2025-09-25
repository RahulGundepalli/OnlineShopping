import { useEffect, useState } from "react"

export function TimerEvent(){

    const[TimeLeft,setTimeLeft] = useState(300);

     useEffect(()=>{
        const now = new Date();
        const Today = new Date(now.setHours(17,17,0,0));//6AM
        
        setTimeout(()=>{
            startCountDown();
        },Today-Date.now());
        
   
      
     },[])


     const startCountDown= function(){
        let timeRemaining = 300;// 5 minuts in sec

    const intervel = setInterval(()=>{
        // setTimeLeft(Math.max(TimeLeft,timeRemaining));
        if(timeRemaining<=0){
                setTimeLeft(0);
                clearInterval(intervel);
        }else{
             setTimeLeft(timeRemaining);
               timeRemaining--;
        }
       
    },1000);


     }


    return(
        <div>
             <dialog>
                 <h1>Remaining Time is -{TimeLeft}</h1>
             </dialog>
        </div>
    )
}
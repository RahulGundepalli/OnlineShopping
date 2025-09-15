// import { useEffect, useState } from "react"

import { useEffect, useState } from "react"

// export function Timer(){
//     const[time,setTime] = useState();

//     function clearTime(){

//         const date = new Date();
//         const time = date.toLocaleTimeString();
//         setTime(time);

//     }


//     useEffect(()=>{
//         setInterval(clearTime,1000);
//     },[]);



//     return(
//         <div className="container-fluid">
//             <div className="text-center fs-1">
//                  {time}
//             </div>
//         </div>
//     )
// }





export function Timer(){
    const[msg,setMsg]= useState()

    function time(){
        var now = new Date();
        var time = now.toLocaleTimeString();
        setMsg(time);
    }

    useEffect(()=>{

        setInterval(time);

    })
    return(
        <div>
            <h1>{msg}</h1>
        </div>
    )

}












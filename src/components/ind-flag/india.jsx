// import {useState} from 'react'

import { useState } from "react";

 export function Flag(){

    const[indFlag,setindiflag] = useState({
        position:'',
        top:'',
        left:''
    })
               
    function handleMouseMove(e){
      setindiflag({
        position:'absolute',
        left:e.clientX +'px',
        top:e.clientY +'px'
    
      })

    }

    
    return(
        <div className="container-fluid" onMouseMove={handleMouseMove}>
          
         <div style={{height:'1000px'}}>
            Indian flag
         </div>

         <img style={indFlag} src='/imagess/ind-flag.webp' width='50' height='50' alt="" />
        </div>
    )
}
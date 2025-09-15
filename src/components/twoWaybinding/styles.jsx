import { useEffect, useState } from "react";

export function StyleBinding(){

const [effects,setEffects] =useState({color:'white',backgroundColor:'red'});

useEffect(()=>{
    setEffects({color:'black',backgroundColor:'yellow'})
},[])

return(
    <div className="container-fluid">

        <h2 style={effects}>React Style Binding</h2>
    </div>
)

}
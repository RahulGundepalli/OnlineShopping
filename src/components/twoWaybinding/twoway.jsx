import { useState } from "react";

export  function TowayBinding(){


    function handleClick(e,msg,arr,obj){
console.log(`
    
    ${e.target.id} \n
    ${e.target.value} \n
    ${e.clientX} \n
    ${e.ctrlKey}\n
    ${e.clientY}\n
    ${msg}\n
    ${arr} \n
    ${obj.Rate}
    
    
    `)
    }

    return(
        <>
        
        <button  value={"Rahul"} id="rahulrock" onClick={(event)=> handleClick(event,'welcome',["Delhi","Hyderabad","chennai"],{Rate:3.9}) }>Insert</button>

        </>
    )
}
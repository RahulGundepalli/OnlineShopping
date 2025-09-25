import { useState } from "react";

export default function Child({ value }) {

    const[name,setName]= useState("");
    function NameChange(e){
        setName(e.target.value);
 
    }

  return (
    <input  type="text" value={value}  onChange={NameChange()} 
    />
  );
}

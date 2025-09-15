import { useState } from "react"

export function Laptop(){
    const[uname,setUnamne] =useState();
    function handleText(e){
   const a = (e.target.value);
   setUnamne(a)

  if(a==="Rahul"){
       setUnamne("Username already exists");
  }
  else{
    setUnamne("username avalable");
  }
    }

    return(
        <div>
            <dl>
                <dt>UserName</dt>
                <dd><input type="text" onChange={handleText} /></dd>
                <dd>{uname}</dd>
                <dt>Password</dt>
                <dd><input type="password" /></dd>
            </dl>
        </div>
    )
}
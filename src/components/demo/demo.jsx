import { useState } from "react";

export function Demo(){

    const[msg,setMsg] = useState('');
    const[userName,setuserName]= useState('');

    function handleFoucs(){
        setMsg("Name in Block Letters");
    }

    function handleOnBlue(){
      setMsg('');
        setuserName(userName.toUpperCase());

    }

    function handleNameChange(e){
 
        setuserName(e.target.value);
    }

    return(
        <div>
            <h1>Register here</h1>
            <dl>
                <dt>Name</dt>
                <dd><input type="text" onFocus={handleFoucs} value={userName} onChange={handleNameChange} onBlur={handleOnBlue}/></dd>
                <dd>{msg}</dd>

            </dl>
        </div>
    )
}
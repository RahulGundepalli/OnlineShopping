import { useState } from "react"

export function VerifyForm(){

    const[msg,setMsg] =useState('');
    function handleCopy(){

        setMsg("Msg copied");


    }
    function handlePast(){
        document.onpaste= function(){
            return false;
        }
    }
    return(
        <div className="container-fluid">
            <h1>Registration form</h1>
            <dl>
                <dt>UserName</dt>
                <dd><input type="text" onCopy={handleCopy} /></dd>
                <dd>{msg}</dd>
                <dt>Verify Account</dt>
                <dd><input type="text" onPaste={handlePast}/></dd>
            </dl>
        </div>
    )
}


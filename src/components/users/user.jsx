import axios from "axios";
import { useEffect, useState } from "react";

export function KeyDemo(){

    const[users,setUsers] = useState([{user_id:''}]);
        const [userMsg, setUserMsg] = useState('');
            const [validationClass, setValidationClass] = useState('');
            const [toggleMsg, setToggleMsg] = useState('d-none');   
    useEffect(()=>{
 
        axios('users.json')
        .then(response=>{
            setUsers(response.data);
        })

    },[]);


    function handleKeyUp(e){

        for(var user of users){
            if(user.user_id===e.target.value){
             setUserMsg("this name already exists please take another name");
             setValidationClass("text-danger");
             break;
            }
            else{
                setUserMsg("userName avalable");
                setValidationClass("text-success");
            }
        }

    }


    function handleKeyPress(e){
          if(e.which>=65 && e.which<=90){
            setToggleMsg('d-block');
        } else {
            setToggleMsg('d-none');
        }
    }

    return(
        <div>
            <h3>Register User</h3>
            <dl>
                <dt>User</dt>
                <dd><input type="text" onKeyUp={handleKeyUp} /></dd>
                <dd className={validationClass}>{userMsg}</dd>
                <dt>password</dt>
                <dd><input type="text" onKeyPress={handleKeyPress}/></dd>
                <dd className={toggleMsg}>
                    <span className="bi text-warning bi-exclamation-triangle">Warning : Caps ON</span>
                </dd>

            </dl>
        </div>
    )
}
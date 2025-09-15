import { useState } from "react"

export function FormValidation(){

    const[msg,setMsg] =useState();

    function handleSubmit(e){
        e.preventDefault();
       var form = e.target;
       const formData = new FormData(form);
       console.log(formData)
       for(var item of formData.keys()){
           console.log(item);   
       }


       //we can also get oe bu one like this
      console.log(`User Age : ${formData.get('age')}`);
      console.log(`UserName:${formData.get('UserName')}`)
    }
    return(
        <div className="container-fluid">
            <h2>Register Here</h2>
           <form onSubmit={handleSubmit}>

            <dl>
                <dt>UserName</dt>
                <dd><input type="text" name="UserName"/></dd>
                <dt>Email</dt>
                <dd><input type="text"name="email" /></dd>
                <dt>Age</dt>
                <dd><input type="text" name="age" /></dd>
                <dt>Gender</dt>
                <dd> 
                    <input type="radio" name="Gender" value="Male" /><label>Male</label>
                    <input type="radio" name="Gender" value="Femail"/><label>Female</label>
                 </dd>
            </dl>
            <button>Submit</button>
           </form>

        </div>
    )
}
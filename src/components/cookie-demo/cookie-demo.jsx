// import { useState } from "react"
// import { useCookies } from "react-cookie";



// export function CookieDemo(){

//     const[cookies,setCookie,removeCookie] =useCookies(["username"])
//     const[name,setName] = useState('');


//     function handleNameChange(e){
//          setName(e.target.value);
//     }

//     function handleLoginclick(){
//         setCookie("username",name);
//         console.log(name);
//     }

//       function handleSignout(){
//         removeCookie('username');
//         console.log(cookies['username']);
//     }


//     return(
//         <div className="container-fluid">

//           {
//             (cookies['Ausername'])? <h3>Home -{cookies['username']}
//             <button onClick={handleSignout}>SignOut</button></h3>:<span><input type="text" onChange={handleNameChange}/> <button onClick={handleLoginclick}>Login</button></span>
//           }

//         </div>
//     )
// }


import { useState } from "react"
import { useCookies } from "react-cookie";


export function CookieDemo(){

  const[cookies,setCookie,removeCookie] = useCookies(['userName']);
  const[uname,setuName] = useState('');

  function handleChangeClick(e){
    setuName(e.target.value);
  }

  function handleNameClick(){

    setCookie('userName',uname);
    console.log(uname)

  }

  function handleNameChange(){
    removeCookie('userName');
  }

  return(
    <div className="container-fluid">

      {
        (cookies['userName'])?<h3>{cookies['userName']} <button className="btn text-white btn-warning" onClick={handleNameChange}>SignOut</button></h3>:<span><input type="text" onChange={handleChangeClick}/> <button onClick={handleNameClick} className="btn btn-btn-btn-outline-danger">Login</button></span>
      }
    </div>
  )
}
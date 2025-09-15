// import { useState } from "react"

// export function UseTitleCase(){
//     const[name,setName] = useState('')
//     const[UserName,setUserName] =useState('');  

//     function NameChange(e){
//         setName(e.target.value);
        
//     }


//     function handleNameClick(e){
//       e.preventDefault();

//      setUserName(name);



// //    console.log(userName);
//     }
//     return(
//         <div className="container-fluid">
               
//                <form className="w-50" noValidate>
//                 <dl>
//                     <dt>UserName</dt>
//                     <dd><input type="text"  onChange={NameChange}/></dd>
//                 </dl>
//                 <button className="btn btn-warning " onClick={handleNameClick}>Submit</button>
//                </form>

//           <div className="mt-4">
//                  <span>Text:<span className="fw-bold ms-2 ">{UserName}</span></span>
//                  <span></span>
//           </div>
             
//         </div>
//     )
// }



import { Table1 } from "./table1"
export function Cunditionalrendering(){                      
    return(
        <div className="container-fluid">
            <h1>Employee</h1>
 
            <Table1 caption="RCB Team" fields={['FirstName','LastName','Score','Rate',"Actions"]} data={[{FirstName:"Virat",LName:"Kohli",score:"910",Rate:"23" },{FirstName:"Rohit",LName:"Sharma",score:"610",Rate:"16"},{FirstName:"MS",LName:"Dhoni",score:"210",Rate:"13"}]} ></Table1>

            
        </div>
    )
}
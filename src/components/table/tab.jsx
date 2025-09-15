// import { DataGrid } from "../../controlled-componnts/table"
// export function CustomeDemo(){
//     return(
//         <div className="container-fluid">
//             <h3>Table Points-1</h3>
//             <DataGrid caption="Employe Data Table" sort={true}  fields={["FirstName","lastName","Disignation","salary"]}
            
//             data={[{a:'Raju',LastName:'kumar',Disignation:'developer',salary:'26000'},
//                { Firs:'kiran',LastName:'kumar', Disignation:'analyst',salary:'15000'}
//             ]}
//             />

//              <h2>IPL Points Table</h2>
//             <DataGrid caption="Playoff's Table" fields={['TEAM', 'WON', 'LOST', 'NRR', 'PTS']} data={[{Team:'MI', Won:2, Lost:1, NRR:0.56, PTS:4}]} />


//         </div>
//     )
// }


// ------------------------------------------------------------------------

import { DataGrid } from "../../controlled-componnts/table"
import { useState } from "react";
   


    


export function CustomeDemo(){
    
const [layout, setLayout] = useState('card');

function handleLayoutChange(e){
        setLayout(e.target.value);
    }   
    return(



        <div className="container-fluid">

           <h2>Employee</h2>
            <div className="my-3 w-25">
                <label className="form-label">Select Layout</label>
                <div>
                  <select onChange={handleLayoutChange} className="form-select">
                    <option>Select Layout</option>
                    <option value='grid'>Grid</option>
                    <option value='card'>Card</option>
                  </select>
                </div>
            </div>
{/* [0,1,2] */}


        
            <DataGrid layout={layout} caption="Employe Data Table" sort={true}  fields={["FirstName","lastName","Disignation","salary"]}
            
            data={[
                {FirstName:'Raju',LastName:'kumar',Disignation:'developer',salary:'26000'},
               { FirstName:'kiran',LastName:'kumar', Disignation:'analyst',salary:'15000'},
                {FirstName:'Raju',LastName:'kumar',Disignation:'developer',salary:'26000'},
               { FirstName:'kiran',LastName:'kumar', Disignation:'analyst',salary:'15000'}
            ]}
            />
            {/* <DataGrid layout='grid' caption="Playoff's Table" fields={['TEAM', 'WON', 'LOST', 'NRR', 'PTS']} data={[{Team:'MI', Won:2, Lost:1, NRR:0.56, PTS:4}]} /> */}


        </div>
    )
}
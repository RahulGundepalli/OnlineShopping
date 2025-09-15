// export function DataGrid(props){
//     return(
//         <div>
//             <table className={`table table-hover caption-top`}>
//                 <caption>{props.caption}</caption>
//                 <thead>
//                     <tr className="">{
                    
//                     props.fields.map((field,index)=><th key={index}>{field}  {(props.sort===true)?<button className="btn bi bi-sort-alpha-down"></button>:null}</th>)

//                  }
                 
//                             <th>Actions</th>
//                     </tr>
//                 </thead>

//                 <tbody>
//                        {
//                         props.data.map((item,index)=>
                        
//                         <tr key={index}>
//                             {
//                                 Object.keys(item).map(key=> <td key={key}>{item[key]}</td>)
//                             }


//                                <td>
//                                 <button className="btn btn-danger bi bi-trash"></button>
//                                 <button className="btn btn-warning bi bi-pen mx-2"></button>
//                                 <button className="btn btn-primary bi bi-eye"></button>
//                                </td>

//                         </tr>)
//                        }
//                 </tbody>
//             </table>
//         </div>
//     )
// }\\





export function DataGrid(props){
  
    if(props.layout==="grid"){
        return(
              
        <div>
            <table className={`table table-hover caption-top`}>
                <caption>{props.caption}</caption>
                <thead>
                    <tr className="">{
                    
                    props.fields.map((field,index)=><th key={index}>{field}  {(props.sort===true)?<button className="btn bi bi-sort-alpha-down"></button>:null}</th>)

                 }
                 
                            <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                       {
                        props.data.map((item,index)=>
                        
                        <tr key={index}>
                            {
                                Object.keys(item).map(key=> <td key={key}>{item[key]}</td>)
                            }


                               <td>
                                <button className="btn btn-danger bi bi-trash"></button>
                                <button className="btn btn-warning bi bi-pen mx-2"></button>
                                <button className="btn btn-primary bi bi-eye"></button>
                               </td>

                        </tr>)
                       }
                </tbody>
            </table>




        </div>
    )

    
        

    }

    else if(props.layout==="card"){
        return(
            <div className="d-flex flex-wrap flex-row">
                {
                    props.data.map((item,index)=>
                         <div key={index} className="card p-2 m-2" style={{width:'200px'}}>
                          
                          <div className="card-header">
                            {Object.keys(item)[0]} {Object.keys(item)[1]} {Object.keys(item)[2]} {Object.keys(item)[3]}
                          </div>

                          <div className="card-body">
                            
                            {item[Object.keys(item)[0]]}
                            &nbsp;
                            {item[Object.keys(item)[1]]}



                          </div>

                          <div className="card-footer">
                               <button className="btn btn-warning bi bi-pen-fill mx-2"></button>
                               <button className="btn btn-danger bi bi-trash"></button>
                          </div>

                         </div>)
                }
            </div>
        )

        
    }

    else{
        return(
            <div>
                 <h3>Please Select a Layout - To Display Data</h3>  
            </div>
        )
    }
}
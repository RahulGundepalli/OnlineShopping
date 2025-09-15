import '../components/table/demo';
export function Table(props){
    
    if(props.layout==="grid"){
        return(
             <div className="container-fluid">

                 <table className={`table ${props.theme} table-hover caption-top`}>
                    <caption>{props.caption}</caption>
                    <thead>
                        <tr>{props.fields.map((item,index)=><th key={index}>{item} {(props.sorting===true)?<button className="bi btn bi-sort-alpha-down"></button>:null}</th>)}
                        <th>Actions</th>
                        </tr>
                        
                        
                    </thead>

                    <tbody>
                        {
                            props.data.map((record,index)=>
                            
                                <tr key={index}>
                                   {
                                     Object.keys(record).map((key,index)=><td key={key}>{record[key]}</td>)
                                   }

                                   <td>
                                    <button className='bi bi-trash-fill btn'></button>
                                    <button className='bi bi-pen-fill btn'></button>
                                   </td>

                
                                </tr>
                            )
                        }
                    </tbody>

                    <tfoot>

                    </tfoot>
                 </table>
              
        </div>  
        )


    }

    else if(props.layout==="card"){
        return(
            <div className='container-fluid d-flex flex-wrap flex-row'>
                {
                
                props.data.map((record,index)=>{
                    <div className='card' style={{width:'200px'}}>
                        <div className='header'>
                           { Object.keys(record)[0] }
                           {Object.keys(record)[0]}
                        </div>

                        <div className='card-body'>
                                {record[Object.keys(record)[0]]}
                             &nbsp;
                            {record[Object.keys(record)[1]]}
                        </div>

                    </div>
                })
                }

            </div>
        )
    }

    else{
        return(
            <h1>Please enter the corect layout here</h1>
        )
    }
}
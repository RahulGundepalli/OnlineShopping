


import React, { useState } from "react";

export function Table1(props) {
  const [data, setData] = useState(props.data);
  const [editableRow, setEditableRow] = useState(null);
  const [editData, setEditData] = useState({});

  const handleEditClick = (index) => {
    setEditableRow(index);
    setEditData({ ...data[index] });
  };

  const handleChange = (e, key) => {
    setEditData({ ...editData, [key]: e.target.value });
  };

  const handleSaveClick = () => {
    const updatedData = data.map((row, index) =>
      index === editableRow ? editData : row
    );
    setData(updatedData);
    setEditableRow(null);
  };

  return (
    <table className="table table-hover caption-table">
      <caption></caption>
      <thead>
        <tr>
          {props.fields.map((field, index) => (
            <th key={index}>{field}</th>
          ))}
        
        </tr>
      </thead>

      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            {Object.keys(item).map((key) =>(
              <td key={key}>
                {editableRow === index ? ( 
                  <input
                    type="text"
                    value={editData[key]}
                    onChange={(e) => handleChange(e, key)}
                  />
                ) : (
                  item[key] 
                )}
              </td>
            ))}

            <td>
              {editableRow === index ? (
                <button className="btn btn-success" onClick={handleSaveClick}>
                  Save
                </button>
              ) : (
                <button
                  className="btn btn-warning"
                  onClick={() => handleEditClick(index)}
                >
                  Edit
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}


// import { useState } from "react";
// import { object } from "yup";

// export function Table1(pro){

//     const[name,setName] = useState('');


//     function handleeditClcik(s){
//         // setName(s.target.value)
//         // let item = new item();
//         // update = item;
//         // setName(item)
//         // console.log(item)

      



    
//     }

//     return(
//         <table className="table table-hover caption-table">
//             <caption></caption>
//             <thead>
//                 <tr>
//                     {
//                         pro.fields.map((item,index)=><th key={index}>{item}</th>)
//                     }

//                     {/* <td>Actions</td> */}
//                 </tr>
//             </thead>
                    
//             <tbody>
                
//                 {
//                     pro.data.map((item,index)=> 
                    
//                     <tr key={index}>
                            
//                         {
//                             Object.keys(item).map(key=><td key={key}>{item[key]}</td>)

                           
//                         }  

//                         <td>
//                               <button className="bi bi-pen-fill btn btn-warning" onChange={handleChange} onClick={handleeditClcik}>Edit</button>
//                              <button  className="bi bi-trash-fill btn btn-danger ms-1">Save</button> 
//                         </td> 

//                     </tr>)
//                 }
                 
//             </tbody>
//         </table>
//     )
   
// }





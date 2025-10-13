import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function ShowCartList({cartItems,handleRemove}) {
    const location = useLocation();
    // const cartItems = location.state?.cartItems || [];

    const[count,setCount] = useState(cartItems.map(() => 1));
    const navigate = useNavigate();

    function handleCountIncre(index,r){
      console.log(r);

      const updateCount =[...count];
      updateCount[index] = r;

      setCount(updateCount);

    }

    function handleRemoveItem(index){
   const isConform= confirm("are you shore/want to delete");
      if(isConform){
         handleRemove(index);
      }

    }

    function handleBackClick(){
      navigate(`/`);
    }



    return (
        <div className="" >
            <h1>Cart Item List - <button className="btn btn-warning" onClick={handleBackClick}>Back</button></h1>
            {cartItems.length === 0 ? (
                 <p>No items in cart</p>
            ) : (
               
                // <ul>
                //     {cartItems.map((item, idx) => (
                //         <li key={idx}>{item.title}</li>
                    
                //     ))}
                // </ul>

                <div className="layout">
                 
                  <table  className="w-75" >
                    <thead>
                     <tr  className="border">
                      <th>Id</th>
                      <th>Product Name</th>
                      <th>Product Picture</th>
                      <th>Count</th>
                      <th>Status</th>
                      <th>Buy</th>
                    
                     </tr>
                    </thead>

                        <tbody>
                            {cartItems.map((item,index)=>(
                              <tr  className="border" key={index}>
                                 <td>{index + 1}</td>
                                  <td  className="border">{item.title}</td>
                                  <td>
                                     {
                                       <div className="">
                                          <img src={item.image}  className="border p-1" width={100} height={100} alt="" />
                                       </div>
                                      }
                                   </td>
                                   <td>

                                    {
                                     <div>
                                      <input type="range" min={1} max={5} value={count[index]} onChange={(e)=>handleCountIncre(index, parseInt(e.target.value))} />
                                       <span>{count[index]}</span>
                                       <div>
                                          <span>price:<b>&#8377;{item.price * count[index]}</b></span>
                                       </div>
                                      </div>
                                    }
                                   </td>

                                    <td  className="border">In Stock</td>

                                    <td className="p-1 text-center ">
                                        <div className=" d-flex align-items-center gap-2">
                                           <button className="btn btn-warning">buy</button>
                                         <button onClick={()=> handleRemoveItem(index)} className="bi bi-x btn btn-danger"></button>
                                        </div>
                                   </td>
                              </tr>
                          ))}
                        </tbody>


                           

                  </table>



                 
                </div>
            )}


            {/* <table className="w-100">
             <thead>
               <tr>
                <th>Id</th>
                <th>Name</th>
                <th>Product</th>
              </tr>
             </thead>

                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>RAJU</td>
                        <td>NANDINI</td>
                      </tr>
                    </tbody>

                    <tfoot>
                      <tr>
                        <th colSpan="2">Final</th>
                      </tr>
                    </tfoot>

            </table>  
 */}


                
        </div>
    );
}

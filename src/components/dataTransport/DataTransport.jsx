import { useState } from "react";

export function ChildComponent({onBtnClick}){

    function handleClick(){
        const data = "hello React world";
        onBtnClick(data);

    }

    return(
        <div className="containerfluid bg-danger text-white p-2">
            <h5>Child component</h5>
            <button className="btn btn-warning" onClick={handleClick}>send data to Parent</button>

        </div>
    )
}



export function DataTransport(){

    const[info,setInfo] = useState('');
    
    function dataClick(dataComiingfromPchild){
     setInfo(dataComiingfromPchild);


    }

    return(
        <div className="bg-secondary p-4 text-white">
        <h4>Parent component - {info}</h4>
        <ChildComponent onBtnClick={dataClick}  />
        </div>
    )
}
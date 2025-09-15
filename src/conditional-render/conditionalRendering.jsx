import { useState } from "react";
import {EmiCalculator} from '../components/EMI-caluclator/emiCaluclator';
import{Courses} from '../components/courses/course';


export function RenderOutPut(){


const[data,setData] =useState('');

function loadComponent(Ccomponent){
    
 if(Ccomponent==="emi"){

        setData(<EmiCalculator/>);
 }
 else {
    setData(<Courses/>)
 }

}




    return(

        <div>
            <button onClick={()=>{loadComponent('emi')}}>EMI-Caluclator</button>
            <button onClick={()=>{loadComponent('courses')}}>Products</button>

        <div>
            {data}
        </div>
        </div>

        
    )
}
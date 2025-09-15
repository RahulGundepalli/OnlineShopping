import axios from "axios";
import { useEffect, useState } from "react";

export function useFetch(url){
    
    const[dataCollect,setDataCollect] = useState([]);

    // useEffect(()=>{
    //     fetch(url)
    //     .then(response=> 
    //         response.json()
    //     .then(rahul=>{
    //         setData(rahul);
    //     })
    // )
    // },[url])


    useEffect(()=>{
        axios.get(url)
        .then(respose=>{
            setDataCollect(respose.data);
        })
    },[url])
    
    return dataCollect;
}
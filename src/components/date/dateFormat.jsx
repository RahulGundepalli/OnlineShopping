import moment from "moment";
import { useEffect, useState } from "react"

      
export function DisplayDate(){

const[today,setToday] =useState();

     useEffect(()=>{
        const now = new Date("2012-06-12");
        setToday(moment(now).format('dddd,MMMM,yyyy'));
     })

    return(
        <div>
              <h1>Date</h1>
              {today}
        </div>
    )
}
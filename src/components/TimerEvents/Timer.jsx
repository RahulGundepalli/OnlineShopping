import { useRef, useState } from "react"

export function RealTimer(){

    const[ms,setMs] =useState(0);
    const[sec,setSec] =useState(0);
    const[min,setMinut] = useState(0);
    const[hour,sethour] =useState(0)

    const thread =useRef(null);

    var count=0;
    var seconds =0;
    var minuts =0;
    var hr=0;

    function createTime(){
        count++;
        setMs(count)
        if(count==999){
            seconds++;
            count=0;
            setSec(seconds);
        }
        
        else if(seconds===4){
            minuts++;
             count=0;
            seconds=0;
            setMinut(minuts);
        }

    // setMs(count);

    else if(minuts===3){

        hr++;
        count=0;
        seconds=0;
        minuts=0;
        sethour(hr); 


    }

    }

     function handleStopClick(){
       clearInterval(thread.current);
   }
    




    function handleStartClick(){
      thread.current=  setInterval(createTime,0.01);
    }

    return(
        <div className="container-fluid mt-2">

            <div className="d-flex justify-content-center">

                <div className=" border border-1 p-4">
                    <span>{hour}</span><span>h</span>
                </div> 

                <div className="m border border-1 p-4">
                    <span>{min}</span><span>m</span>
                    </div> 
                    
                <div className="border border-1 p-4"><span>{sec}</span><span>s</span>
                </div> 

                <div className="border border-1 p-4"><span>{ms}</span><span>ms</span>
                </div> 
            </div>


           <div className="d-flex justify-content-center  mt-3">
             <button onClick={handleStartClick} className="btn btn-primary text-center">Start</button>
            <button className="btn btn-warning ms-1 text-center" onClick={handleStopClick}>stop</button>
           </div>
           
        </div>
    )
}
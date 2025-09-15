import { useState } from "react";
// import imagereact from '/react-vite-shopping/public/imagess/react.svg';
import './style.css';

export function Animation(){
    const[animation,setAnimation] =useState({animationName:'Spin', animationDuration:'1s', animationIterationCount:'infinite', animationTimingFunction:'linear'});

    function handleMouseOver(){
        setAnimation({animationName:'Spin', animationDuration:'1s', animationIterationCount:'infinite', animationTimingFunction:'linear'})
    }
    function handleMouseOut(){
         setAnimation({animationName:'Spin', animationDuration:'8s', animationIterationCount:'infinite', animationTimingFunction:'linear'});
    }
    
    return(
        <div className="d-flex justify-content-center align-items-center" style={{height:'100vh'}}>
            <div>
<img src="/imagess/react.svg" onMouseDown={handleMouseOver} style={animation} onMouseUp={handleMouseOut} width={200} height={200} />
            </div>
        </div>
    )
}
import { useState } from "react";

export function Double(){


    function handleDoubleClick(){
 
        window.open("/imagess/m-1.JPG",'iphone','width=300,height=200 ')
    }

    function handleContextMenu(){
        document.oncontextmenu=()=>{
            alert("contextmenu dose not allow right click");
            return false;
        }
    }

    return(
        <div onContextMenu={handleContextMenu}>
            <img src="/imagess/m-1.JPG" onDoubleClick={handleDoubleClick} /> 
        </div>
    )
}
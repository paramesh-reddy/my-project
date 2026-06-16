import React from "react";


const handleClick =(e,firstname)=>{
    console.log("hello my world ",e, firstname)
}



function Events(){
    return(
        <div>

            <button onClick={function(e){
                return handleClick(e, "srikanth ");
            }}>
                submit
            </button>
        </div>
    )
}

export default Events;
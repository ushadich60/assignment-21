

import { useState } from "react"
import "./../App.css"

type propstype ={

    n1name:string
    n2role:string
    n3bio:string

}


function Mycomp1(propsat:propstype){

 let [mystatuuu,setstatus] =useState("•online");

    let[likes,setlikes]=useState(0);




return<>

<div className="cl_1">


 <p className="cl_2">{propsat.n1name}</p>

 <p className="cl_3">{propsat.n2role}</p>
 <p className="cl_4">{mystatuuu}</p>
 <p>
<button onClick={()=>{

    
    

    if(mystatuuu==="•online"){

           
    setstatus("offline")}
    else{setstatus("•online")}

}}>Toggle Status</button>


<button onClick={()=>{

setlikes(likes+1);



}}>❤️Like{likes}</button>


<button>show Bio</button>

 </p>


</div>




</>


}


export default Mycomp1
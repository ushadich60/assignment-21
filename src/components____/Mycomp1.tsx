// dasfasf mobarmeg daaif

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
let[bioshow,setshow]=useState("cl6");
let[buttonshowing,setshowing]=useState("Show")



return<>

<div className={`cl_1${mystatuuu === "o Offline" ? " offline" : ""}`}>


 <p className="cl_2">{propsat.n1name}</p>

 <p className="cl_3">{propsat.n2role}</p>
<p className={`${likes>15 ? "cl_5" : "cl_5hide"}`}>☆popular user!</p>
<p className={`${bioshow ==="cl6" ? "cl6" : "cl6hide"}`}>{propsat.n3bio}</p>
 <p className={`cl_4${mystatuuu==="o Offline" ? " offline" : "" }`}>{mystatuuu}</p>
 <p>
<button onClick={()=>{

    
    

    if(mystatuuu==="•online"){

           
    setstatus("o Offline")}
    else{setstatus("•online")}

}}>Toggle Status</button>


<button onClick={()=>{

setlikes(likes+1);




}}>❤️Like{likes}</button>


<button onClick={()=>{


    console.log("bio");
    if(bioshow==="cl6"){

        setshow("cl6hide")
        setshowing("Show")
    }else{
        setshow("cl6")
        setshowing("Hide")
    }


}}>{buttonshowing} Bio</button>

 </p>


</div>




</>


}


export default Mycomp1
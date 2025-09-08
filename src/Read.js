import React, { useContext } from 'react'
import UserContext from "./UserContext"
import "./Read.css"

const Read = () => {
    let {array,setArray}=useContext(UserContext);
    let del=(index)=>{
        let new_array=[...array]

        new_array.splice(index,1)
        setArray(new_array)
   

    }
    let sortedArray=(()=>{
        return( setArray([...array].sort((a,b)=>a.UserName.localeCompare(b.UserName))))
    })
      
       

    


  return (
    
    <div>
        <button onClick={sortedArray} style={{"width":"10vw","backgroundColor":"black","color":"white","margin-bottom":"20px","font-size":"40px"}}>sort</button>

       {array.length!==0 &&<table>

            <tr><th>s.no</th>
                <th>UserName</th>
                <th>password</th>
                <th>Gmail</th>
                <th>Gender</th>
                <th>College</th>
                <th>UnderGrad</th>
                <th>Percentage</th>
                <th>delete</th>
                <th>update</th>
            </tr>
            
       
        {array.map((item,index)=>{
            return(
            <tr><td>{index}</td>
                <td>{item.UserName}</td>
                <td>{item.password}</td>
                <td>{item.Gmail}</td>
                <td>{item.Gender}</td>
                <td>{item.College}</td>
                <td>{item.UnderGrad}</td>
                <td>{item.Percentage}</td>
                <td><button onClick={()=>del(index)}>Delete</button></td>
                {/* <td><button onClick={()=>upd(index)}>update</button></td> */}
            </tr>)

        })}
    </table>
}
    </div>
  )
}

export default Read
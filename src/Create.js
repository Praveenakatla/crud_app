import React from 'react'
import { useState } from 'react'
import "./Create.css"
import { useContext } from 'react'
import UserContext from './UserContext'

const Create = () => {
      const { array, setArray } = useContext(UserContext);

    
    let [data,setData]=useState({"UserName":"","Gmail":"","password":"","Gender":"","College":"","UnderGrad":"","Percentage":"","inter":"","intperc":""})   
   
    let fun=(e)=>{
        setData({...data,[e.target.name]:e.target.value})


    }
    let submit=()=>{
        setArray([...array,data])
    }
   
    const handleSubmit = (e) => {
        e.preventDefault();
        setData({"UserName":"","Gmail":"","password":"","Gender":"","College":"","UnderGrad":"","Percentage":"","inter":"","intperc":""})


        alert(`Submitted`);
  
    }
    return (
    <form onSubmit={handleSubmit}>
        <fieldset>
            <legend>Personal Details</legend>
            UserName:*<br/><input type="text"  name="UserName" onChange={fun}  value={data.UserName} required/><br/><br/>
            Gmail:*<br/><input type="gmail" name="Gmail" onChange={fun}  value={data.Gmail} required/><br/><br/>
            Password:*<br/><input type="password" name='password' onChange={fun}  value={data.password} required/><br/><br/>
            Gender:*<br/><input type="radio" name="Gender" value="male" checked={data.Gender==="male"} onChange={fun} required />male
            <input type="radio" name="Gender" value="female" checked={data.Gender==="female"} onChange={fun}/>Female
        </fieldset>
        <fieldset id="edudet">
            <legend>Education Details</legend>
           
             College:<br/>   <select name="College" onChange={fun} value={data.College} required>
                    <option value="" selected disabled>Enter ur college name</option>
                    <option value="Bec">Bapatla Engineerig college</option>
                    <option value="BWEC">bapatla womens engineering college</option>
                    <option value="Mi">Mallareddy institute of technology</option>
                    <option value="klu">Klu university</option>
                    <option value="Rvr">Rvr&Jc college</option>

                </select><br/>
           
  
           Graduation:*<br/> <select name="UnderGrad" onChange={fun} value={data.UnderGrad} required>
                <option value="" selected disabled>enter your branch</option>
                <option value="cse">Computer Science&Engineering</option>
                <option value="ece">Electronics and communication engineering </option>
                <option value="Eee">Electrical and eloctronic engineering</option>
                <option value="It">Information technology</option>
            </select><br/>
           Percentage:<input type="text" name="Percentage" onChange={fun} value={data.Percentage} required/><br/>
           12th Standard: <select name="inter" onChange={fun} value={data.inter} required>
            
                <option value=" " >choose your 12th </option>
                <option value="diploma">diploma</option>
                <option value="intermediate">Intermediate</option>
                
            </select><br/>
             Percentage:*<br/><input type="text" name="intperc" onChange={fun} required/>
        </fieldset>

      
        <button onClick={submit}>Submit</button>
        


        
        
    </form>
  )
}

export default Create
import React, { useState } from 'react'

const Employee = () => {

    const [name,setName] = useState("");
    const [role,setRole] = useState("");
    const [email,setEmail] = useState("");
    const [designation,setDesignation] = useState("");
    const [project,setProject] = useState("");

    //console.log(name, role, email, designation, project)

    //If we will use preventDefault then page won't refresh
    const empHandler = async(e)=>{
        e.preventDefault();

        const empDetails = {name,role,designation,project};
        console.log("Employee Details:",empDetails);

        try{
        const response = await fetch("https://jsonplaceholder.typicode.com/",{
            method:"POST",
            //get from api
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(empDetails)
        });
        alert("Data posted successfully!")
    }
    catch(error){
        alert("Error while posting data to backend");
        console.log(error);
    }

    };

  return (
    <div className="empForm">
        <div className="section">
            <form onSubmit={empHandler}>
                <label>Employee Name</label><br/>
                <input type="text" name='name' onChange={(n)=>setName(n.target.value)}/><br/>
                <label>Employee Role</label><br/>
                <input type="text" name='role' onChange={(r)=>setRole(r.target.value)}/><br/>
                <label>Employee Email</label><br/>
                <input type="text" name='email' onChange={(e)=>setEmail(e.target.value)}/><br/>
                <label>Employee Designation</label><br/>
                <input type="text" name='designation' onChange={(d)=>setDesignation(d.target.value)}/><br/>
                <label>Employee Project</label><br/>
                <input type="text" name='project' onChange={(p)=>setProject(p.target.value)}/><br/>
                <button type='submit'>Submit</button>
            </form>
        </div>
    </div>
  )
}

export default Employee

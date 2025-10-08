import React, { useEffect, useState } from 'react'

const userDetails = "https://jsonplaceholder.typicode.com/users";

console.log('We are fetching userdata from',userDetails);

const UserPage = () => {
    const [user,setUser] = useState([]);

    const userHandler =async ()=>{
        const response = await fetch(userDetails)
        const data = await response.json()
        setUser(data)
    };

    useEffect(()=>{
        userHandler()
    },[]);
    //console.log(user);

    return (
    <div>
        {user.map((item) => (
        <div className='userSection'>
            <h2 style={{color:"blue"}}>{item.name}</h2>
            <h2 style={{color:"red"}}>{item.username}</h2>
        </div>
      ))}
    </div>
  );
};

export default UserPage

import axios from 'axios';
import React, { useState } from 'react';

const GetAllUser = () => {
    const[getUser,setGetUser]=useState([]);

    const fetchUser=async()=>{
        const res=await axios.get("http://localhost:5000/api/authentication/getAll")
    }
    return (
        <div>
            
        </div>
    );
};

export default GetAllUser;
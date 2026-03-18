import React, { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Login from '../Login'
export default function RegisterUser() {
    const [Id, setId] = useState("")
    const [password, setPassword] = useState("")
const navigate = useNavigate()
    const handle = () => {
        const store = {
            Id: Id,
            password: password
        }
        // console.log(store)
        const data = localStorage.setItem("store", JSON.stringify(store))
        navigate("/login");
   
        

    }
    
    return (
        <>
            <input type='text' value={Id} onChange={(e) => setId(e.target.value)} />
            <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handle}> Register</button>
        </>
    )
}

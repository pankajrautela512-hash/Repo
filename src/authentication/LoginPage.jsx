import React, { useState } from 'react'
// import { data } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
export default function LoginPage() {
   
    const [Id, setId] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const handle = ()=>{
        const dataup = JSON.parse(localStorage.getItem("store"))
        if(dataup && dataup.Id === Id && dataup.password === password){
            localStorage.setItem("user", JSON.stringify(dataup))
            console.log("match")
            navigate("/profile")
        }
        else{
            console.log("wrong ")
            navigate("/login")
        }
    }
    return (
        <>
            <input type='text' value={Id} onChange={(e) => setId(e.target.value)} />
            <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handle}>Login</button>
        </>
    )
}

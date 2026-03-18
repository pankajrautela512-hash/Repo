import React, { useState } from 'react'
import { finduser } from './Database'
import { useNavigate } from 'react-router-dom'
export default function Login() {
    const [id, setId] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()
    const handle = () => {
        const user = finduser(id, password)
        if (user) {
            localStorage.setItem('user', JSON.stringify(user))
            alert("Successful Login")
            navigate("/dashboard")
        } else {
            alert("ID and password incorrect")
        }

    }
    return (
        <>
            <h1> Login page</h1>
            <input type='text' value={id} onChange={(e) => setId(e.target.value)} />
            <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handle}> login</button>
        </>
    )
}

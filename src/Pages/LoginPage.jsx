import React from 'react'
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const navigatore = useNavigate()
  const handle = (role) => {
    const data = {
      name: "pankaj",
      role: role
    };
    localStorage.setItem("data" , JSON.stringify(data))
    if (data.role === "Admin") {
      navigatore("/admin")
    }
    if (data.role === "User") {
      navigatore("/user")
    }
  }
  return (
    <>
      <button onClick={() => handle("Admin")} > Admin</button>
      <button onClick={() => handle("User")} > User</button>
    </>
  )
}

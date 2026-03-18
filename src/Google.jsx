import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import React from 'react'

export default function Google() {
const handlesuccess = (credentialResponse)=>{
    const user = jwtDecode(credentialResponse.credential)
console.log(user)
alert("welcome "+ user.name);
}
    return (
    <>
    <GoogleLogin onSuccess={handlesuccess}
    onError={()=>alert("failed")}>

    </GoogleLogin>
    </>
  )
}

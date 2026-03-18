import React from 'react'
import UserPanel from './UserPanel';
import { Route } from 'react-router-dom';

export default function AdminPanel() {
    const user = JSON.parse(localStorage.getItem("data"))

    return (
        <>
            <h1> iam user panel</h1>
            <h2> all user details here!</h2>
            <p>{user.name}  </p>
            <UserPanel />

        </>
    )
}

import React from 'react'
import { Navigate } from 'react-router-dom';

export default function Protect({ children }) {
    const data = JSON.parse(localStorage.getItem("data"))
    if (!data) {
        return <Navigate to="/login" />
    }
    return children;
}

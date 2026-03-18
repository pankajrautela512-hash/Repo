import React, { useState } from 'react'
import { userContext } from './ContextC'

export default function ContextProvider() {
    const [user, setUser] = useState(null)

    return (
        <>
            <userContext.Provider value={{ user, setUser }} />
        </>
    )
}

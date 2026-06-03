'use client'

import { redirect } from "next/navigation";

export default function LogoutButton()
{
    function handleClick()
    {
        cookieStore.delete("user");
        redirect('/login')
    }
    return (
        <>
        <button onClick={handleClick}>
            Logout
        </button>
        </>
    )
}
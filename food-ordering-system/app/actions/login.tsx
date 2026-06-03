'use server'
import { cookies } from "next/headers";
import pool from "../lib/db";
import { redirect } from "next/navigation";


export default async function login(formData: FormData)
{
    const email = formData.get("email");
    const password = formData.get("password");

    const user = await pool.query(
        `
        SELECT * from users where email = '${email}' and password = '${password}';
        `
    );

    console.log("user : ",user.rows)

    // store userId in cookies
    if(user.rows.length !== 0)
    {
        const  userId = user.rows[0].id;
        const cookieStore = await cookies();
        cookieStore.set("user", userId.toString());
        
        console.log(cookieStore);
        
        redirect('/')
        // const userId = user.id
    }

}
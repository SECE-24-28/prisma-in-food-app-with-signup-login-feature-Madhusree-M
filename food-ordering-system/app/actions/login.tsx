'use server'
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

// Old pg pool import:
// import pool from "../lib/db";


export default async function login(formData: FormData)
{
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    // Old SQL query:
    // const user = await pool.query(
    //     `
    //     SELECT * from users where email = '${email}' and password = '${password}';
    //     `
    // );
    //
    // console.log("user : ",user.rows)

    const user = await prisma.users.findFirst({
        where: {
            email,
            password,
        },
    });

    console.log("user : ", user)

    // store userId in cookies
    if(user)
    {
        // Old pg row access:
        // const  userId = user.rows[0];
        const userId = user;
        const cookieStore = await cookies();
        cookieStore.set("user", userId.id.toString());
        cookieStore.set("email",userId.email )
        
        // console.log(cookieStore);
        
        redirect('/')
        // const userId = user.id
    }

}

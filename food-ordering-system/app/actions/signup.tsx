'use server'

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

// Old pg pool import:
// import pool from "../lib/db";

export default async function signup(formData:FormData) {
    const username = String(formData.get("username") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    // Old SQL query:
    // await pool.query(`
    //     INSERT into users (username, email, password)
    //     values('${username}', '${email}', '${password}')
    //     `)

    await prisma.users.create({
        data: {
            username,
            email,
            password,
        },
    });

        console.log("Data saved successfully..");

        redirect('/login') //used for naigation
}

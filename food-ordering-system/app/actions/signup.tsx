'use server'

import { redirect } from "next/navigation";
import pool from "../lib/db";

export default async function signup(formData:FormData) {
    const username = formData.get("username");
    const email = formData.get("email");
    const password = formData.get("password");

    await pool.query(`
        INSERT into users (username, email, password)
        values('${username}', '${email}', '${password}')
        `)

        console.log("Data saved successfully..");

        redirect('/login') //used for naigation
}
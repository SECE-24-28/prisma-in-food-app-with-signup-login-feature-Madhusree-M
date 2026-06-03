'use client'

import login from "../actions/login";

export default function Login()
{

    // function handleSubmit()
    // {
    //     alert("Login successful");
    // }
    return(
        <>
        <form action={login}>
            <label htmlFor="email">Email : </label>
            <input type="email" name="email" id="email" />

            <br /><br />

            <label htmlFor="password">Password :</label>
            <input type="password" name="password" id="password" />

            <br /><br />

            <button type="submit">Submit</button>
        </form>
        </>
    )
}














// 'use client';

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Login() {
//     const router = useRouter();

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     const handleLogin = () => {
//         let users = JSON.parse(localStorage.getItem("users") || "[]");

//         const user = users.find(
//             (u: any) =>
//                 u.email === email && u.password === password
//         );

//         if (!user) {
//             alert("Invalid credentials");
//             return;
//         }

//         localStorage.setItem(
//             "currentUser",
//             JSON.stringify({ email: user.email })
//         );

//         alert("Login successful");

//         router.push("/dashboard");
//     };

//     return (
//         <div className="p-5">
//             <h1 className="text-2xl font-bold">Login</h1>

//             <input
//                 className="border p-2 mt-2 block"
//                 placeholder="Email"
//                 onChange={(e) => setEmail(e.target.value)}
//             />

//             <input
//                 className="border p-2 mt-2 block"
//                 type="password"
//                 placeholder="Password"
//                 onChange={(e) => setPassword(e.target.value)}
//             />

//             <button
//                 className="mt-4 border px-4 py-2"
//                 onClick={handleLogin}
//             >
//                 Login
//             </button>
//         </div>
//     );
// }
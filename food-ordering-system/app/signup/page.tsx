'use client'

import signup from "../actions/signup";

function SignUp()
{

    // function handleSubmit()
    // {
    //     alert("Signup success")
    // }
    return(
        <>
            <form action={signup}>
                <label htmlFor="username">Username :</label>
                <input type="text" name="username" 
                id="username" 
                placeholder="Enter your username"/>

                <br /><br />

                <label htmlFor="email">Email :</label>
                <input type="email" name="email" 
                id="email" 
                placeholder="Enter your Email"/>

                <br /><br />

                <label htmlFor="password">Password :</label>
                <input type="password" name="password" 
                id="password" 
                placeholder="Enter your password"/>

                <br /><br />

                <button type="submit">Submit</button>
            </form>

        </>
    )
}

export default SignUp;



// 'use client';

// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function Signup() {
//     const router = useRouter();

//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");

//     const handleSignup = () => {
//         let users = JSON.parse(localStorage.getItem("users") || "[]");

//         const exists = users.find((u: any) => u.email === email);

//         if (exists) {
//             alert("User already exists");
//             return;
//         }

//         users.push({ email, password });

//         localStorage.setItem("users", JSON.stringify(users));

//         alert("Signup successful");

//         router.push("/login");
//     };

//     return (
//         <div className="p-5">
//             <h1 className="text-2xl font-bold">Signup</h1>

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
//                 onClick={handleSignup}
//             >
//                 Signup
//             </button>
//         </div>
//     );
// }
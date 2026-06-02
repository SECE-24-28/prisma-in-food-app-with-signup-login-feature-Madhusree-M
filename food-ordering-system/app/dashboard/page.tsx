'use client';

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter();
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        const currentUser = localStorage.getItem("currentUser");

        if (!currentUser) {
            router.push("/login");
        } else {
            setUser(JSON.parse(currentUser));
        }
    }, []);

    const logout = () => {
        localStorage.removeItem("currentUser");
        router.push("/login");
    };

    if (!user) return null;

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold">
                Welcome {user.email}
            </h1>

            <button
                className="mt-4 border px-4 py-2"
                onClick={logout}
            >
                Logout
            </button>
        </div>
    );
}
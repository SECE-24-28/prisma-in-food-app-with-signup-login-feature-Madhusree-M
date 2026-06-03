import Link from "next/link";
import { cookies } from "next/headers";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {

    const cookieStore = await cookies();

    const userId = cookieStore.get("user")?.value;
    const email = cookieStore.get("email")?.value;
    // console.log("userId---------",cookieStore);



    return (
        <nav className="flex items-center justify-between px-6 py-3 border-b shadow-sm bg-blue-200">

            {/* LEFT - Logo + Title */}
            <Link href="/" className="flex items-center gap-2">
                <img
                    src="/logo.png"
                    className="w-10 h-10 rounded-full"
                    alt="logo"
                />
                <span className="font-bold text-xl text-blue-700">
                    A2Z Food
                </span>
            </Link>

            {/* MIDDLE - Links */}
            <div className="flex gap-6 font-medium">
                <Link href="/" className="hover:text-blue-600">
                    Home
                </Link>

                <Link href="/restaurants" className="hover:text-blue-600">
                    Restaurants
                </Link>

                <Link href="/menu" className="hover:text-blue-600">
                    Menu
                </Link>
            </div>

            {/* RIGHT - Auth / Actions */}
            <div className="flex items-center gap-3">
                {userId ? (
                    <>
                        <span className="text-sm text-gray-600">
                            {email}
                        </span>

                        <LogoutButton/>
                    </>
                ) : (
                    <>
                        <Link
                            href="/login"
                            className="border px-3 py-1 rounded-md hover:bg-gray-100"
                        >
                            Login
                        </Link>

                        <Link
                            href="/signup"
                            className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                        >
                            Signup
                        </Link>
                    </>
                )}
            </div>

        </nav>
    );
}
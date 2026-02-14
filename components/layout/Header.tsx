import Link from "next/link";
import { HeaderClient } from "./HeaderClient";

export function Header() {
    return (
        <>
        {/* <div className="h-30"></div> */}
        <header className="flex sticky top-0 z-10 justify-center items-center gap-3 h-13 bg-zinc-400">
            <Link href='/' className="flex items-center px-3 cursor-pointer h-full font-semibold hover:bg-zinc-800 hover:text-zinc-50 transition">Home</Link>
            <Link href='/cart'  className="flex items-center px-3 cursor-pointer h-full font-semibold hover:bg-zinc-800 hover:text-zinc-50 transition">Cart</Link>
            <HeaderClient />
        </header>
        </>
    );
}
import Link from "next/link";

export default function Header(){
    return (
         <header>
            <nav className="p-5 m-5 text-center">
                <Link className="p-5 m-5"  href="/">Home</Link>
                <Link className="p-5 m-5" href="/posts">Posts</Link>
                <Link className="p-5 m-5" href="/contacts">Contacts</Link>
            </nav>
        </header>
    )
}
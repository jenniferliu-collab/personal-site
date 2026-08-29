import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-links">
        <Link href="/about">About</Link>
        <Link href="/research">Research</Link>
        <Link href="/writing">Writing</Link>
        <Link href="/reading">Reading</Link>
      </div>
    </nav>
  );
}
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="nav-home">
        <Link href="/" aria-label="Home">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="home-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 10.5 12 3l9 7.5" />
            <path d="M5 9.5V20h14V9.5" />
            <path d="M10 20v-6h4v6" />
          </svg>
        </Link>
      </div>

      <div className="navbar-links">
        <Link href="/about">About</Link>
        <Link href="/research">Research</Link>
        <Link href="/writing">Writing</Link>
        <Link href="/media">Media</Link>
      </div>

      <div className="nav-spacer" aria-hidden="true" />
    </nav>
  );
}
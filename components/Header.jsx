import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        <span className="brand-mark">R</span>
        <span>Resume<span>Roaster</span></span>
      </Link>
      <nav>
        <Link href="/#how">How it works</Link>
        <Link className="nav-button" href="/upload">Try it free</Link>
      </nav>
    </header>
  );
}
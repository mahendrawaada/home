import Link from 'next/link';

export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <h1 className="logo">Mahendrwada S. R. C. Murthy</h1>
        <nav>
          <ul className="nav">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/biography">Biography</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/lessons">Lessons</Link></li>
            <li><Link href="/about">About</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
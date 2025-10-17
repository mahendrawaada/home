export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© {year} Mahendrwada Sri Rama Chandra Murthy</p>
        <p>
          Built with Next.js — <a href="https://github.com/" target="_blank" rel="noreferrer">Open source</a>
        </p>
      </div>
    </footer>
  );
}
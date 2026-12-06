import Link from 'next/link';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__mark">MX</span>
          <span>
            Mar Xyle Marisse <i>·</i> Virtual Executive Assistant
          </span>
        </div>
        <p className="footer__note">Organized. Reliable. Proactive. Detail-Oriented.</p>
        <Link href="#top" className="footer__top">
          Back to top <span aria-hidden="true">↑</span>
        </Link>
      </div>
    </footer>
  );
}

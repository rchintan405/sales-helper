import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
    <div className="footer-inner">
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">
            <div className="footer-brand-icon">S</div>
            SalesHelper
          </div>
          <div className="footer-tagline">
            Your AI Sales Assistant for agencies and freelancers. Respond,
            estimate, and close more deals in seconds.
          </div>
        </div>
        <div>
          <div className="footer-col-title">Product</div>
          <ul className="footer-links">
            <li><a href="https://saleshelper.co">Features</a></li>
            <li><a href="#templates">Templates</a></li>
            <li><a href="https://saleshelper.co">Pricing</a></li>
            <li><a href="https://saleshelper.co">Changelog</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Resources</div>
          <ul className="footer-links">
            <li><a href="https://saleshelper.co">Blog</a></li>
            <li><a href="https://saleshelper.co">Help Center</a></li>
            <li><a href="#templates">Templates</a></li>
            <li><a href="https://saleshelper.co">Guides</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li><a href="https://saleshelper.co">About Us</a></li>
            <li><a href="https://saleshelper.co">Careers</a></li>
            <li><a href="https://saleshelper.co">Privacy Policy</a></li>
            <li><a href="https://saleshelper.co">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Stay in the loop</div>
          <div className="footer-newsletter-label">
            Get tips on proposals, sales, and growing your agency.
          </div>
          <div className="footer-email-row">
            <input className="footer-email-input" type="email" placeholder="Enter your email" />
            <button className="footer-email-btn">→</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">
          © 2026 SalesHelper. All rights reserved.
        </div>
        <div className="social-links">
          <a href="https://saleshelper.co" className="social-link">𝕏</a>
          <a href="https://saleshelper.co" className="social-link">in</a>
          <a href="https://saleshelper.co" className="social-link">▶</a>
          {/* <a href="https://saleshelper.co" class="social-link">📷</a> */}
        </div>
      </div>
    </div>
  </footer>
  );
}
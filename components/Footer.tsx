import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-main">
        <h2 className="footer-title">COMFORT THAT LASTS @Trend Tide</h2>
        <p className="footer-subtitle">
          Come get comfortable with us! Join our family and share your Trend Tide style with other fans.
        </p>

        <div className="footer-content">
          <div className="footer-column">
            <h3>CUSTOMER SERVICE</h3>
            <ul>
              <li><Link href="#">Order Status</Link></li>
              <li><Link href="#">Contact Us</Link></li>
              <li><Link href="#">Shipping and Returns</Link></li>
              <li><Link href="#">FAQ</Link></li>
              <li><Link href="#">Privacy Policy</Link></li>
              <li><Link href="#">Terms of Use</Link></li>
            </ul>
            <div className="footer-column">
              <h3>ABOUT US</h3>
              <ul>
                <li><Link href="#">Our Story</Link></li>
                <li><Link href="#">Store Locator</Link></li>
                <li><Link href="#">Shoe Care + Refurbishment</Link></li>
                <li><Link href="#">Affiliate Program</Link></li>
              </ul>
            </div>
          </div>

          <div className="footer-column">
            <h3>Our Social Media</h3>
            <p>Follow us on our social media to get the latest news and updates.

              
            </p>
            <div className="social-links">
              <Link href="#" className="social-icon facebook">
                <img src="/image/icons/5-1.svg" alt="Facebook" />
              </Link>
              <Link href="#" className="social-icon instagram">
                <img src="/image/icons/5-2.svg" alt="Instagram" />
              </Link>
              <Link href="#" className="social-icon pinterest">
                <img src="/image/icons/5-3.svg" alt="Pinterest" />
              </Link>
            </div>
          </div>

          <div className="footer-column">
            <h3>EMAIL SIGN UP</h3>
            <h4>Buy your favorite things from our server</h4>
            <p> You can buy the shoes and get 3 day priority shipping from our server</p>
          </div>

          
        </div>
{/* 
        <div className="footer-bottom">
          <div className="payment-methods">
            <div className="footer-img1">
              <img src="/image/icons/6-1.svg" alt="Apple Pay" />
              <img src="/image/icons/6-2.svg" alt="Apple Pay" />
              <img src="/image/icons/6-3.svg" alt="Discover" />
              <img src="/image/icons/6-4.svg" alt="Google Pay" />
              <img src="/image/icons/6-5.svg" alt="Mastercard" />
              <img src="/image/icons/6-6.svg" alt="Shop Pay" />
              <img src="/image/icons/6-7.svg" alt="Visa" />
            </div>
            <div className="footer-img1">
              <img src="/image/icons/6-8.svg" alt="Visa" />
              <img src="/image/icons/6-9.svg" alt="Visa" />
            </div>
          </div>
        </div> */}
      </div>
    </footer>
  );
}

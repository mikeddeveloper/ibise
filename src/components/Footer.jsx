import Marquee from "../lib/Marquee";
import { LogoMark, IconX, IconInstagram, IconLinkedin, IconPin } from "../icons";

const currentYear = new Date().getFullYear();

const CITIES = ["Lagos", "Ibadan", "Abuja", "Kano", "Enugu", "Port Harcourt", "Benin City", "Kaduna"];

export default function Footer() {
  return (
    <footer className="footer section--alt">
      <div className="footer__ticker">
        <Marquee gradient={false} speed={26}>
          {CITIES.map((city) => (
            <span className="footer__ticker-item" key={city}>
              <span className="footer__ticker-pin">
                <IconPin />
              </span>
              {city}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="footer__ghost" aria-hidden="true">
        Ibisee
      </div>

      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="nav__logo">
            <LogoMark />
            <span>Ibisee</span>
          </a>
          <p>ibi iṣẹ́ — a place of work.</p>
          <div className="footer__social">
            <a href="#" aria-label="Ibisee on X">
              <IconX />
            </a>
            <a href="#" aria-label="Ibisee on Instagram">
              <IconInstagram />
            </a>
            <a href="#" aria-label="Ibisee on LinkedIn">
              <IconLinkedin />
            </a>
          </div>
        </div>

        <div className="footer__col">
          <p className="footer__heading">Product</p>
          <a href="#how-it-works">How it works</a>
          <a href="#employers">For employers</a>
          <a href="#resume">Resume help</a>
          <a href="#feed">Feed</a>
        </div>

        <div className="footer__col">
          <p className="footer__heading">Company</p>
          <a href="#top">About</a>
          <a href="#top">Careers</a>
          <a href="#top">Contact</a>
        </div>

        <div className="footer__col">
          <p className="footer__heading">Legal</p>
          <a href="#top">Privacy</a>
          <a href="#top">Terms</a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>&copy; {currentYear} Ibisee. Made for Nigeria&rsquo;s next generation.</p>
      </div>
    </footer>
  );
}

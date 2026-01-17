import { useState } from "react";
import styles from "@/styles/Footer.module.css";

export default function Footer() {
  const [open, setOpen] = useState(null);

  const toggle = (key) => {
    setOpen(open === key ? null : key);
  };

  return (
    <footer className={styles.footer}>
      {/* ================= TOP SECTION (DESKTOP + MOBILE) ================= */}
      <div className={styles.top}>
        <div>
          <h4>BE THE FIRST TO KNOW</h4>
          <p>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. this is simply dummy text.
          </p>

          <div className={styles.subscribe}>
            <input placeholder="Enter your e-mail..." />
            <button>SUBSCRIBE</button>
          </div>
        </div>

        <div>
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>

          <h4 className={styles.currencyTitle}>CURRENCY</h4>
          <div className={styles.currency}>
            <img src="/flags/us.png" alt="USD" />
            <span>USD</span>
          </div>

          <small>
            Transactions will be completed in Euros and a currency reference is
            available on hover.
          </small>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        {/* mettä muse */}
        <div className={styles.column}>
          <button
            className={styles.accordionBtn}
            onClick={() => toggle("about")}
            aria-expanded={open === "about"}
          >
            mettä muse <span className={styles.chevron}>⌄</span>
          </button>

          <ul className={open === "about" ? styles.open : ""}>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>

        {/* QUICK LINKS */}
        <div className={styles.column}>
          <button
            className={styles.accordionBtn}
            onClick={() => toggle("links")}
            aria-expanded={open === "links"}
          >
            QUICK LINKS <span className={styles.chevron}>⌄</span>
          </button>

          <ul className={open === "links" ? styles.open : ""}>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        {/* FOLLOW US */}
        <div className={styles.column}>
          <button
            className={styles.accordionBtn}
            onClick={() => toggle("social")}
            aria-expanded={open === "social"}
          >
            FOLLOW US <span className={styles.chevron}>⌄</span>
          </button>

          <div
            className={`${styles.socials} ${
              open === "social" ? styles.open : ""
            }`}
          >
            <img src="/socials/instagram.png" alt="Instagram" />
            <img src="/socials/linkedin.png" alt="LinkedIn" />
          </div>

          <h5 className={styles.acceptsTitle}>mettä muse ACCEPTS</h5>
          <div className={styles.payments}>
            <img src="/payments/gpay.png" />
            <img src="/payments/mastercard.png" />
            <img src="/payments/paypal.png" />
            <img src="/payments/amex.png" />
            <img src="/payments/applepay.png" />
            <img src="/payments/opay.png" />
          </div>
        </div>
      </div>

      <p className={styles.copy}>
        Copyright © 2023 mettamuse. All rights reserved.
      </p>
    </footer>
  );
}

"use client";
import styles from "./page.module.css";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

export default function Home() {
  const { user, loading, logout } = useAuth();
const router = useRouter();
  return (
    <main className={styles.page}>
      <nav className={styles.navbar}>
        <div className={styles.logo}>EquiHome.</div>

        <div className={styles.navLinks}>
          <span>How It Works</span>
          <span>For Homeowners</span>
          <span>For Investors</span>
        </div>
{!loading && (
  user ? (
    <>
      <span>Welcome, {user.name}</span>

      <button
        className={styles.navButton}
        onClick={async () => {
          await logout();
          router.push("/login");
        }}
      >
        Logout
      </button>
    </>
  ) : (
    <button
      className={styles.navButton}
      onClick={() => router.push("/login")}
    >
      Login
    </button>
  )
)}
      </nav>

      <section className={styles.hero}>
        <span className={styles.tag}>
          A Smarter Way to Unlock Property Value
        </span>

        <h1>
          Your Home Has Value.
          <br />
          <span className={styles.highlight}>
            Let It Work for You.
          </span>
        </h1>

        <p className={styles.description}>
          Explore a new way to access your home&apos;s equity or discover
          property-backed investment opportunities through our platform.
        </p>

        <div className={styles.actions}>
          <button className={styles.primaryButton}>
            I'm a Homeowner
          </button>

          <button className={styles.secondaryButton}>
            I'm an Investor
          </button>
        </div>
      </section>

     
<section className={styles.section}>
  <h2>One Platform. Two Opportunities.</h2>
  <p>
    Connecting homeowners and investors through property value.
  </p>

  <div className={styles.cards}>
    <div className={styles.card}>
      <span className={styles.cardIcon}>⌂</span>
      <h3>For Homeowners</h3>
      <p>
        Explore options to unlock the value of your property
        and understand how shared appreciation works.
      </p>
      <button className={styles.cardButton}>
        Explore Homeowner Benefits →
      </button>
    </div>

    <div className={styles.card}>
      <span className={styles.cardIcon}>↗</span>
      <h3>For Investors</h3>
      <p>
        Discover property opportunities and explore
        potential returns linked to property appreciation.
      </p>
      <button className={styles.cardButton}>
        Explore Investment Opportunities →
      </button>
    </div>
  </div>
</section>


<section className={styles.howItWorks}>
  <h2>How Our Platform Works</h2>
  <p className={styles.howDescription}>
    A simple process to explore property-backed opportunities.
  </p>

  <div className={styles.steps}>
    <div className={styles.step}>
      <span>01</span>
      <h3>Create Your Account</h3>
      <p>Register as a homeowner or investor.</p>
    </div>

    <div className={styles.step}>
      <span>02</span>
      <h3>Explore Opportunities</h3>
      <p>Submit property details or explore listed opportunities.</p>
    </div>

    <div className={styles.step}>
      <span>03</span>
      <h3>Review & Connect</h3>
      <p>Review available information and relevant details.</p>
    </div>
  </div>
</section>


<footer className={styles.footer}>
  <div className={styles.footerContent}>
    <div>
      <h2>EquiHome.</h2>
      <p>
        Connecting homeowners and investors through property value.
      </p>
    </div>

    <div>
      <h3>Platform</h3>
      <p>How It Works</p>
      <p>For Homeowners</p>
      <p>For Investors</p>
    </div>

    <div>
      <h3>Account</h3>
      <p>Login</p>
      <p>Register</p>
    </div>
  </div>

  <div className={styles.footerBottom}>
    © 2026 EquiHome. All rights reserved.
  </div>
</footer>


    </main>
  );
}

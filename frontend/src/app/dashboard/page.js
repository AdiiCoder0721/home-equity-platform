
"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import styles from "./page.module.css";

export default function DashboardPage() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <main className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Welcome, {user.name}!</h1>

        <button
          className={styles.logoutButton}
          onClick={async () => {
            await logout();
            router.push("/login");
          }}
        >
          Logout
        </button>
      </div>

      <section className={styles.roleCard}>
        <p className={styles.accountType}>
          Account Type: {user.role}
        </p>

        {user.role === "homeowner" && (
          <>
            <h2>Homeowner Dashboard</h2>
            <p>Manage your property and explore its value.</p>

            <button
              className={styles.logoutButton}
              onClick={() => router.push("/properties")}
            >
              Manage My Properties
            </button>
          </>
        )}

        {user.role === "investor" && (
          <>
            <h2>Investor Dashboard</h2>
            <p>Explore property investment opportunities.</p>
          </>
        )}
      </section>
    </main>
  );
}

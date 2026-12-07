
"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import API_BASE_URL from "@/lib/api";
import styles from "./page.module.css";

const initialForm = {
  title: "",
  address: "",
  city: "",
  state: "",
  pincode: "",
  propertyType: "",
  area: "",
  areaUnit: "sqft",
  estimatedValue: "",
};

export default function PropertiesPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [form, setForm] = useState(initialForm);
  const [properties, setProperties] = useState([]);
  const [fetching, setFetching] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role !== "homeowner") {
      setFetching(false);
      return;
    }

    const fetchProperties = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/properties/my-properties`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to fetch properties");
        }

        const result = data.data?.properties ?? data.data;
        setProperties(Array.isArray(result) ? result : []);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setFetching(false);
      }
    };

    fetchProperties();
  }, [user, loading, router]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/properties`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            ...form,
            area: Number(form.area),
            estimatedValue: Number(form.estimatedValue),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Property submission failed");
      }

      setMessage(data.message || "Property submitted successfully!");
      setForm(initialForm);

      const propertyResponse = await fetch(
        `${API_BASE_URL}/properties/my-properties`,
        {
          method: "GET",
          credentials: "include",
        }
      );

      const propertyData = await propertyResponse.json();

      if (propertyResponse.ok) {
        const result =
          propertyData.data?.properties ?? propertyData.data;

        setProperties(Array.isArray(result) ? result : []);
      }
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user) {
    return <p className={styles.loading}>Loading...</p>;
  }

  if (user.role !== "homeowner") {
    return (
      <main className={styles.container}>
        <h2>Access Denied</h2>
        <p>Only homeowners can manage properties.</p>
        <button onClick={() => router.push("/dashboard")}>
          Back to Dashboard
        </button>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <div className={styles.header}>
        <div>
          <h1>My Properties</h1>
          <p>Submit and manage your property details.</p>
        </div>

        <button
          className={styles.backButton}
          onClick={() => router.push("/dashboard")}
        >
          Back to Dashboard
        </button>
      </div>

      <section className={styles.formCard}>
        <h2>Submit Your Property</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>Property Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. 3 BHK Residential House"
              required
            />
          </div>

          <div className={styles.field}>
            <label>Full Address</label>
            <input
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Enter property address"
              required
            />
          </div>

          <div className={styles.grid}>
            <div className={styles.field}>
              <label>City</label>
              <input
                name="city"
                value={form.city}
                onChange={handleChange}
                placeholder="Enter city"
                required
              />
            </div>

            <div className={styles.field}>
              <label>State</label>
              <input
                name="state"
                value={form.state}
                onChange={handleChange}
                placeholder="Enter state"
                required
              />
            </div>
          </div>

          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Pincode</label>
              <input
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
                placeholder="Enter pincode"
                required
              />
            </div>

            <div className={styles.field}>
              <label>Property Type</label>
              <input
                name="propertyType"
                value={form.propertyType}
                onChange={handleChange}
                placeholder="e.g. Residential"
                required
              />
            </div>
          </div>

          <div className={styles.grid}>
            <div className={styles.field}>
              <label>Property Area</label>
              <input
                type="number"
                name="area"
                value={form.area}
                onChange={handleChange}
                placeholder="Enter area"
                min="1"
                required
              />
            </div>

            <div className={styles.field}>
              <label>Area Unit</label>
              <select
                name="areaUnit"
                value={form.areaUnit}
                onChange={handleChange}
              >
                <option value="sqft">Square Feet</option>
                <option value="sqm">Square Meter</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label>Estimated Property Value (INR)</label>
            <input
              type="number"
              name="estimatedValue"
              value={form.estimatedValue}
              onChange={handleChange}
              placeholder="Enter estimated value"
              min="1"
              required
            />
          </div>

          {message && (
            <p className={styles.success}>{message}</p>
          )}

          {error && (
            <p className={styles.error}>{error}</p>
          )}

          <button
            type="submit"
            className={styles.submitButton}
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit Property"}
          </button>
        </form>
      </section>

      <section className={styles.listSection}>
        <h2>My Submitted Properties</h2>

        {fetching ? (
          <p>Loading properties...</p>
        ) : error && properties.length === 0 ? (
          <p>Unable to load properties. Please refresh and try again.</p>
        ) : properties.length === 0 ? (
          <p className={styles.empty}>
            No properties submitted yet.
          </p>
        ) : (
          <div className={styles.propertyGrid}>
            {properties.map((property) => (
              <article
                className={styles.propertyCard}
                key={property._id}
              >
                <h3>{property.title}</h3>

                <p>{property.address}</p>
                <p>
                  {property.city}, {property.state} - {property.pincode}
                </p>
                <p>Type: {property.propertyType}</p>
                <p>
                  Area: {property.area} {property.areaUnit}
                </p>
                <p>
                  Estimated Value:{" "}
                  {new Intl.NumberFormat("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                  }).format(property.estimatedValue)}
                </p>

                <span className={styles.status}>
                  Status: {property.status?.replaceAll("_", " ")}
                </span>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

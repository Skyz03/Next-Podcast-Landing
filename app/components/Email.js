"use client";
import { useState } from "react";

export default function Email({ email, setEmail, error, setError }) {
  const validateEmail = (value) => {
    // Simple regex pattern to check if email contains "@" and a domain
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(value);
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setEmail(value);

    // Validate email using regex pattern
    if (!validateEmail(value)) {
      setError("Oops! Please check your email");
    } else {
      setError("");
    }
  };

  return (
    <div className="w-full">
      <input
        className={`rounded-full w-full p-4 transition-all duration-300 outline-none ${
          error
            ? "border-2 border-red bg-secondary-darkest text-white"
            : "border-2 border-transparent bg-secondary-dark text-white"
        }`}
        type="email"
        name="email"
        id="email"
        placeholder="Email address"
        value={email}
        onChange={handleChange}
        aria-invalid={!!error}
        aria-describedby={error ? "email-error" : undefined}
      />
    </div>
  );
}

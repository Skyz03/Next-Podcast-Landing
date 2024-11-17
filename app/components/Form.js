"use client";
import { useState } from "react";
import Button from "./Button";
import Email from "./Email";

export default function Form() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="flex flex-col w-full items-center justify-center md:justify-start px-4 md:px-0">
      <div className="flex flex-col md:flex-row w-full md:w-full items-start ">
        <div className="flex flex-col w-full">
          <Email
            email={email}
            setEmail={setEmail}
            error={error}
            setError={setError}
          />
          {error && (
            <p className="text-red mt-2 md:mt-0 md:ml-4 md:hidden">{error}</p>
          )}
        </div>

        {/* Button */}
        <div className="mt-4 md:mt-0 md:ml-0 w-full md:w-auto">
          <Button disabled={!!error} />
        </div>
      </div>

      {/* Error Message for larger screens (desktop) */}
      {error && <p className="hidden md:block text-red mt-2">{error}</p>}
    </div>
  );
}

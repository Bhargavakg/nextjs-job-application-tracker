
"use client";

import { useEffect, useState } from "react";

export default function WelcomeMessage() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    setMessage("Welcome to Job Application Tracker!");
  }, []);

  return (
    <div className="mt-5 rounded-lg bg-blue-50 p-5">
      <h2 className="font-semibold">
        {message}
      </h2>
    </div>
  );
}

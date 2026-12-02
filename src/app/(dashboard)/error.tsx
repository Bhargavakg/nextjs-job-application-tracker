
"use client";

import { useEffect } from "react";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function DashboardError({
  error,
  reset,
}: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-64 flex-col items-center justify-center">
      <h2 className="text-2xl font-bold text-red-600">
        Something went wrong!
      </h2>

      <p className="mt-3 text-gray-600">
        We couldn't load this page.
      </p>

      <button
        onClick={() => reset()}
        className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-white"
      >
        Try Again
      </button>
    </div>
  );
}

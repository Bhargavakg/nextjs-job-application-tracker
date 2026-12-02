
"use client";

import { useState } from "react";

export default function ApplicationCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-6 rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold">
        Application Counter
      </h2>

      <p className="mt-3 text-3xl font-bold">
        {count}
      </p>

      <div className="mt-5 flex gap-3">
        <button
          onClick={() => setCount(count + 1)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white"
        >
          Increment
        </button>

        <button
          onClick={() => setCount(0)}
          className="rounded-lg bg-gray-700 px-4 py-2 text-white"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

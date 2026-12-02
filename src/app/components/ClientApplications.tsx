
"use client";

import { useEffect, useState } from "react";
import type { Application } from "../../lib/applications";

export default function ClientApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchApplications() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch applications");
        }

        const data: Application[] = await response.json();

        setApplications(data);
      } catch {
        setError("Unable to load applications");
      } finally {
        setLoading(false);
      }
    }

    fetchApplications();
  }, []);

  if (loading) {
    return <p>Loading applications...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="mt-6 rounded-xl bg-white p-5">
      <h2 className="text-xl font-bold">
        Client-side API Data
      </h2>

      {applications.map((application) => (
        <div key={application.id} className="mt-4 border-b pb-3">
          <p className="font-semibold">
            {application.title}
          </p>

          <p className="text-sm text-gray-600">
            {application.body}
          </p>
        </div>
      ))}
    </div>
  );
}


"use client";

import { useState } from "react";

const applications = [
  { id: 1, company: "Infosys", status: "Interview" },
  { id: 2, company: "TCS", status: "Applied" },
  { id: 3, company: "Accenture", status: "Selected" },
];

export default function ApplicationFilter() {
  const [status, setStatus] = useState("All");

  const filteredApplications =
    status === "All"
      ? applications
      : applications.filter(
          (app) => app.status === status
        );

  return (
    <div className="mt-6 rounded-xl bg-white p-6">
      <h2 className="text-xl font-bold">
        Applications
      </h2>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="mt-4 rounded-lg border p-3"
      >
        <option value="All">All</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
      </select>

      <div className="mt-5 space-y-3">
        {filteredApplications.map((app) => (
          <div key={app.id} className="rounded-lg border p-4">
            <h3 className="font-semibold">
              {app.company}
            </h3>
            <p className="text-gray-600">
              {app.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

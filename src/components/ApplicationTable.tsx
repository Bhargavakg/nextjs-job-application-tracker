
"use client";

import { useState } from "react";
import Link from "next/link";
import StatusBadge from "./StatusBadge";

type ApplicationStatus =
  | "Applied"
  | "Interview"
  | "Selected"
  | "Rejected";

type Application = {
  id: number;
  company: string;
  role: string;
  appliedDate: string;
  status: ApplicationStatus;
};

const initialApplications: Application[] = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    appliedDate: "2026-11-25",
    status: "Interview",
  },
  {
    id: 2,
    company: "Infosys",
    role: "React Developer",
    appliedDate: "2026-11-24",
    status: "Applied",
  },
  {
    id: 3,
    company: "Microsoft",
    role: "UI Developer",
    appliedDate: "2026-11-20",
    status: "Selected",
  },
  {
    id: 4,
    company: "TCS",
    role: "Frontend Developer",
    appliedDate: "2026-11-18",
    status: "Rejected",
  },
  {
    id: 5,
    company: "Accenture",
    role: "React Developer",
    appliedDate: "2026-11-15",
    status: "Applied",
  },
];

export default function ApplicationsTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("newest");

  // Step 1: Search applications
  const filteredApplications = initialApplications.filter(
    (application) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        application.company.toLowerCase().includes(searchText) ||
        application.role.toLowerCase().includes(searchText);

      // Step 2: Filter by status
      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    }
  );

  // Step 3: Sort applications by date
  const sortedApplications = [...filteredApplications].sort(
    (a, b) => {
      const dateA = new Date(a.appliedDate).getTime();
      const dateB = new Date(b.appliedDate).getTime();

      return sortOrder === "newest"
        ? dateB - dateA
        : dateA - dateB;
    }
  );

  return (
    <div className="space-y-5">
      {/* Search and Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500 sm:flex-1"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Result Count */}
      <p className="text-sm text-gray-500">
        Showing {sortedApplications.length} applications
      </p>

      {/* Applications Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-500">
            <tr>
              <th className="px-5 py-3">Company</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Applied Date</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {sortedApplications.length > 0 ? (
              sortedApplications.map((application) => (
                <tr key={application.id}>
                  <td className="px-5 py-4 font-medium">
                    {application.company}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {application.role}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {application.appliedDate}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={application.status} />
                  </td>

                  <td className="px-5 py-4">
                    <Link
                      href={`/applications/${application.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-5 py-10 text-center text-gray-500"
                >
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

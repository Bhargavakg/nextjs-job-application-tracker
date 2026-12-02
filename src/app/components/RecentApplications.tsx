
import Link from "next/link";
import StatusBadge from "./StatusBadge";

const applications = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Developer",
    appliedDate: "2026-11-25",
    status: "Interview" as const,
  },
  {
    id: 2,
    company: "Infosys",
    role: "React Developer",
    appliedDate: "2026-11-24",
    status: "Applied" as const,
  },
  {
    id: 3,
    company: "Microsoft",
    role: "UI Developer",
    appliedDate: "2026-11-20",
    status: "Selected" as const,
  },
  {
    id: 4,
    company: "TCS",
    role: "Frontend Developer",
    appliedDate: "2026-11-18",
    status: "Rejected" as const,
  },
];

export default function RecentApplications() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      <div className="flex items-center justify-between p-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Recent Applications
        </h2>

        <Link
          href="/applications"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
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
            {applications.map((application) => (
              <tr key={application.id}>
                <td className="px-5 py-4 font-medium text-gray-900">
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

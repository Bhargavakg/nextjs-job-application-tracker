
import { getApplications } from "../../../lib/applications";
import Link from "next/link";

export default async function ApplicationsPage() {
  const applications = await getApplications();

  return (
    <div>
      <h1 className="text-3xl font-bold">
        My Applications
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your job applications.
      </p>

      <div className="mt-6 overflow-x-auto rounded-xl border bg-white">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Company</th>
              <th className="p-4">Role</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {applications.map((application) => (
              <tr key={application.id} className="border-t">
                <td className="p-4">
                  {application.id}
                </td>

                <td className="p-4">
                  Company {application.userId}
                </td>

                <td className="p-4">
                  {application.title}
                </td>

                <td className="p-4">
                  <Link
                    href={`/applications/${application.id}`}
                    className="font-medium text-blue-600"
                  >
                    View Details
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

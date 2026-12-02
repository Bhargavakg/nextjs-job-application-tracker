
import ApplicationsTable from "@/components/ApplicationTable";

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Applications
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Search, filter and manage your job applications.
        </p>
      </div>
      <ApplicationsTable />
    </div>
  );
}

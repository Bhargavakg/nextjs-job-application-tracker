
import StatCard from "../../components/StatCard";
import RecentApplications from "../../components/RecentApplications";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Track and manage your job applications.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Applications"
          value={25}
          description="All applications"
        />

        <StatCard
          title="Interviews"
          value={8}
          description="Interview opportunities"
        />

        <StatCard
          title="Selected"
          value={3}
          description="Successful applications"
        />

        <StatCard
          title="Rejected"
          value={5}
          description="Unsuccessful applications"
        />
      </div>

      {/* Recent Applications */}
      <RecentApplications />
    </div>
  );
}


export default function DashboardPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <p className="mt-2 text-gray-600">
        Welcome to your Job Application Tracker.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl bg-blue-100 p-6">
          <h2>Total Applications</h2>
          <p className="mt-2 text-3xl font-bold">25</p>
        </div>

        <div className="rounded-xl bg-yellow-100 p-6">
          <h2>Interviews</h2>
          <p className="mt-2 text-3xl font-bold">8</p>
        </div>

        <div className="rounded-xl bg-green-100 p-6">
          <h2>Selected</h2>
          <p className="mt-2 text-3xl font-bold">2</p>
        </div>
      </div>
    </div>
  );
}

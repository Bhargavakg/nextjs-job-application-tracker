
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-gray-900">
          Job Application Tracker
        </h1>

        <p className="mt-2 text-gray-600">
          Manage your job applications and track your career progress.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-gray-500">Total Applications</h2>
            <p className="mt-3 text-3xl font-bold">25</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-gray-500">Interviews</h2>
            <p className="mt-3 text-3xl font-bold">8</p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <h2 className="text-gray-500">Selected</h2>
            <p className="mt-3 text-3xl font-bold">2</p>
          </div>
        </div>
      </div>
    </main>
  );
}

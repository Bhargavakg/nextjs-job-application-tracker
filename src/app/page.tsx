
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold">
        Job Application Tracker
      </h1>

      <p className="mt-2 text-gray-600">
        Manage your job applications in one place.
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/dashboard"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Dashboard
        </Link>

        <Link
          href="/applications"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Applications
        </Link>

        <Link
          href="/companies"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Companies
        </Link>

        <Link
          href="/profile"
          className="rounded-lg bg-blue-600 px-5 py-3 text-white"
        >
          Profile
        </Link>
      </div>
    </main>
  );
}

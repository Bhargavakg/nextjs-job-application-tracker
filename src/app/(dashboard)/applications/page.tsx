import BackButton from "../../components/BackButton";

const applications = [
  {
    id: 1,
    company: "Infosys",
    role: "React Developer",
    status: "Interview",
  },
  {
    id: 2,
    company: "TCS",
    role: "Frontend Developer",
    status: "Applied",
  },
  {
    id: 3,
    company: "Accenture",
    role: "UI Developer",
    status: "Selected",
  },
];

export default function ApplicationsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        My Applications
          </h1>
          <BackButton />
      <div className="mt-6 space-y-4">
        {applications.map((application) => (
          <div
            key={application.id}
            className="rounded-xl border bg-white p-5 shadow-sm"
          >
            <h2 className="text-xl font-semibold">
              {application.company}
            </h2>

            <p className="text-gray-600">
              {application.role}
            </p>

            <p className="mt-2 text-sm font-medium">
              Status: {application.status}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

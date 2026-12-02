import ApplicationCounter from "../../components/ApplicationCounter";
import ApplicationFilter from "../../components/ApplicationFilter";
import WelcomeMessage from "../../components/WelcomeMessage";
type DashboardStats = {
  totalApplications: number;
  interviews: number;
  selected: number;
};

async function getDashboardStats(): Promise<DashboardStats> {
  return {
    totalApplications: 25,
    interviews: 8,
    selected: 2,
  };
}

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Dashboard
      </h1>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow">
          <h2>Total Applications</h2>
          <p className="mt-3 text-3xl font-bold">
            {stats.totalApplications}
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2>Interviews</h2>
          <p className="mt-3 text-3xl font-bold">
            {stats.interviews}
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2>Selected</h2>
          <p className="mt-3 text-3xl font-bold">
            {stats.selected}
          </p>
        </div>
      </div>
      <ApplicationCounter />
      <WelcomeMessage />
      <ApplicationFilter />
    </div>
  );
}

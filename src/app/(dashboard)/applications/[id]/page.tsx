
type ApplicationDetailsProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApplicationDetailsPage({
  params,
}: ApplicationDetailsProps) {
  const { id } = await params;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        Application Details
      </h1>

      <div className="mt-6 rounded-xl border bg-white p-6">
        <p className="text-gray-500">
          Application ID
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          {id}
        </h2>

        <p className="mt-4">
          Here we will display complete job application details.
        </p>
      </div>
    </div>
  );
}

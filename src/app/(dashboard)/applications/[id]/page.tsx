
import { notFound } from "next/navigation";
import { getApplicationById } from "../../../../lib/applications";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ApplicationDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  let application;

  try {
    application = await getApplicationById(id);
  } catch {
    notFound();
  }

  return (
    <div>
      <h1 className="text-3xl font-bold">
        Application Details
      </h1>

      <div className="mt-6 rounded-xl border bg-white p-6">
        <p className="text-gray-500">
          Application ID: {application.id}
        </p>

        <h2 className="mt-4 text-xl font-bold">
          {application.title}
        </h2>

        <p className="mt-4 text-gray-600">
          {application.body}
        </p>

        <p className="mt-5 font-medium">
          Company ID: {application.userId}
        </p>
      </div>
    </div>
  );
}

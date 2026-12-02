
export default function ApplicationsLoading() {
  return (
    <div className="space-y-5">
      <div className="h-8 w-56 animate-pulse rounded bg-gray-200" />

      <div className="h-5 w-72 animate-pulse rounded bg-gray-200" />

      <div className="space-y-3 rounded-xl border bg-white p-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-12 animate-pulse rounded bg-gray-100"
          />
        ))}
      </div>
    </div>
  );
}

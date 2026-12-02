
type StatusBadgeProps = {
  status: "Applied" | "Interview" | "Selected" | "Rejected";
};

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  const statusStyles = {
    Applied: "bg-blue-100 text-blue-700",
    Interview: "bg-yellow-100 text-yellow-700",
    Selected: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
  };

  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

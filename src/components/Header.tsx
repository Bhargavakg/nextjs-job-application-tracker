
export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">
          Job Application Tracker
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600">
          Welcome, Bhargav
        </span>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
          B
        </div>
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
    {
        name: "Dashboard",
        href: "/dashboard",
        icon:"📊"
    },
    {
        name: "Applications",
        href: "/applications",
        icon:"📁"
    },
    {
        name: "Companies",
        href: "/companies",
        icon:"🏢"
    },
    {
        name: "Profile",
        href: "/profile",
        icon:"👤"
    }
];

export default function Sidebar() {
    const pathname = usePathname();
    return (
        <aside className="min-h-screen w-64 bg-slate-900 p-5 text-white">
            <h1 className="mb-10 text-xl font-bold">
                JobTracker
            </h1>

            <nav className="space-y-2">
                {menuItems.map((item) => {
                    const isActive =
                        pathname === item.href ||
                        pathname.startsWith(item.href + "/");

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${isActive
                                    ? "bg-blue-600 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                                }`}
                        >
                            <span>{item.icon}</span>
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </aside>
    )
}
"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
    const router = useRouter();
    return (
        <button onClick={() => { router.back() }} className="mt-6 rounded-lg bg-gray-800 px-5 py-3 text-white">
            Go Back
        </button>
    )
}
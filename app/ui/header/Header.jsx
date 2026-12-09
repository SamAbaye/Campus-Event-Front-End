"use client";

import Link from "next/link";
import Image from "next/image";
import logo from '@/public/assets/image.png'
import { useSearchParams, useRouter } from "next/navigation";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/events", label: "Events" },
    { href: "/create", label: "Create" },
];

export default function Header() {

    const searchParams = useSearchParams();
    const router = useRouter();

    const query = searchParams.get("q") || "";

    const handleSearch = (term) => {
        const params = new URLSearchParams(searchParams.toString());
        
        if (term) {
            params.set('q', term);
        } else {
            params.delete('q'); 
        }
        
        router.replace(`/menu?${params.toString()}`, { scroll: false });

    };
    return (
        <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            <Link href="/" className="flex items-center gap-2">
                <Image
                src={logo}
                alt="Addis Eats logo"
                width={40}
                height={40}
                className="rounded-md"
                priority
                sizes="(max-width: 768px) 100vw, 400px"
                />
                <span className="text-sm font-semibold leading-tight text-stone-900">
                Campus <br />
                Events
                </span>
            </Link>

            <nav aria-label="Main" className="flex items-center gap-3 sm:gap-6">
                <ul className="flex items-center gap-1">
                {navLinks.map(({ href, label }) => (
                    <li key={href}>
                    <Link
                        href={href}
                        className="rounded-md px-2 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-100 hover:text-stone-900 sm:px-3"
                    >
                        {label}
                    </Link>
                    </li>
                ))}
                </ul>

                
                <div className="w-full max-w-md mx-4">
                    <input
                    type="text"
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search for dishes, starters, desserts..."
                    className="w-full px-4 py-2 text-sm border border-gray-300 rounded-full focus:outline-none focus:border-red-400"
                    />
                </div>
            </nav>
            </div>
        </header>
    );
}
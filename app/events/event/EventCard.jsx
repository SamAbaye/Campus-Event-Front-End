import React from 'react'
import Link from "next/link";
import Image from 'next/image';
import eventImage from '@/public/assets/image.png'
const EventCard = ({
    id,
    title,
    description,
    location,
    eventDate,
    category,
    isPublished,
    status,
    sessions,
}) => {
    const secondaryBadge = status
        ? { label: `${status}`, className: "badge-fasting" }
        : null;
    return (
        <article className="group flex w-full flex-col overflow-hidden rounded-xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <Link href={`/events/${id}`} className="flex h-full flex-col">
            <div className="relative h-40 w-full overflow-hidden">
                <Image
                loading="eager"
                src={eventImage}
                alt={`${title}`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover transition duration-300 group-hover:scale-105"
                />
            </div>

            <div className="flex flex-1 flex-col gap-2 p-4">
                <span className="text-xs font-medium uppercase tracking-wide text-gray-500">
                {category}
                </span>

                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

                <div className="flex flex-wrap gap-2">
                {isPublished && (
                    <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-800">
                    ⭐ Published
                    </span>
                )}
                {secondaryBadge && (
                    <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${secondaryBadge.className}`}
                    >
                    {secondaryBadge.label}
                    </span>
                )}
                </div>
                <p className="mt-auto pt-2 text-base font-bold text-amber-600">
                Location: {location}
                </p>

                <p className="mt-auto pt-2 text-base font-bold text-amber-600">
                Date: {eventDate}
                </p>
            </div>
            </Link>
        </article>
    );
};

export default EventCard
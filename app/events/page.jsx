import React from 'react'
import FilterShell from './event/FilterShell'
import { Suspense } from 'react'
export default function page() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-stone-900 md:text-4xl">Our Events</h1>
        <p className="mt-2 text-stone-600">Welcome to Our Events</p>
      </header>
      <Suspense fallback={<p className="animate-pulse py-20 text-center text-stone-500">Loading events…</p>}>
        <FilterShell/>
      </Suspense>
    </main>
  )
}

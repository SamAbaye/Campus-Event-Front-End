import React from 'react'

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
    <div className="max-w-6xl mx-auto px-6 py-12">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-8 border-b border-slate-800">
        <div>
            <a href="#" className="text-2xl font-bold text-white tracking-tight">
            Addis Events <span className="text-indigo-500">2026</span>
            </a>
            <p className="mt-2 text-sm text-slate-400">
            2026 &bull; Addis Ababa, Ethiopia
            </p>
        </div>

        <a href="#tickets" className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition">
            Join Us
        </a>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
        <nav aria-label="Footer Navigation">
            <ul className="flex flex-wrap justify-center gap-6">
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
                <li><a href="mailto:hello@example.com" className="hover:text-white transition">Contact</a></li>
            </ul>
        </nav>

        <p className="text-slate-500">
            &copy; 2026 Events. All rights reserved.
        </p>
        </div>

    </div>
    </footer>

);
}

export default Footer
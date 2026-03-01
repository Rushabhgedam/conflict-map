export default function TimelineControls() {
    return (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-military-800/90 backdrop-blur-md px-6 py-4 rounded-xl border border-military-700 shadow-2xl z-10 w-[600px] flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">
                <span>T - 24 Hours</span>
                <span className="text-accent-red flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse"></span>
                    Live (Delayed)
                </span>
            </div>
            <div className="flex items-center gap-4">
                <button className="text-gray-400 hover:text-white transition-colors">
                    {/* Play/Pause SVG */}
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                    </svg>
                </button>
                <div className="flex-1 relative group">
                    <input type="range" min="0" max="100" defaultValue="100" className="w-full accent-accent-red z-10 relative bg-transparent" />
                    {/* Timeline markers track UI (optional styling) */}
                </div>
            </div>
        </div>
    );
}

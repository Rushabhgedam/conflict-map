import { useStore } from '../store/useStore';

export default function Sidebar() {
    const { selectedIncident } = useStore();

    return (
        <aside className="w-80 bg-military-800 border-r border-military-700 flex flex-col z-10 shadow-xl overflow-y-auto">
            <div className="p-6 border-b border-military-700">
                <h1 className="text-xl tracking-wider font-bold text-accent-red mb-1 uppercase">Conflict Intel Map</h1>
                <p className="text-xs text-gray-400">Near Real-Time Threat Analysis</p>
            </div>

            <div className="p-6 flex-1 flex flex-col gap-6">
                <section>
                    <h2 className="text-sm tracking-widest text-gray-400 uppercase mb-3 font-semibold">Live Feeds</h2>
                    {/* Toggles */}
                    <div className="flex flex-col gap-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="accent-accent-red w-4 h-4" />
                            <span className="text-sm">ACLED Verified</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="accent-accent-red w-4 h-4" />
                            <span className="text-sm">GDELT Live News</span>
                        </label>
                    </div>
                </section>

                <section>
                    <h2 className="text-sm tracking-widest text-gray-400 uppercase mb-3 font-semibold">Incident Type</h2>
                    <div className="flex flex-col gap-3">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="accent-accent-red w-4 h-4" />
                            <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-accent-yellow shadow-[0_0_8px_var(--color-accent-yellow)]"></div>Drone Strike</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="accent-accent-red w-4 h-4" />
                            <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-accent-orange shadow-[0_0_8px_var(--color-accent-orange)]"></div>Missile Strike</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input type="checkbox" defaultChecked className="accent-accent-red w-4 h-4" />
                            <span className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-accent-red shadow-[0_0_8px_var(--color-accent-red)]"></div>Heavy Bombardment</span>
                        </label>
                    </div>
                </section>

                <section>
                    <h2 className="text-sm tracking-widest text-gray-400 uppercase mb-3 font-semibold">Threat Level</h2>
                    <input type="range" min="1" max="10" defaultValue="1" className="w-full accent-accent-red" />
                    <div className="flex justify-between text-xs text-gray-500 mt-2">
                        <span>All Events</span>
                        <span>Severe Only</span>
                    </div>
                </section>

                {/* Intelligence Report */}
                {selectedIncident && (
                    <section className="mt-auto pt-4 border-t border-military-700 pb-2">
                        <h2 className="text-sm tracking-widest text-accent-red uppercase mb-3 font-semibold flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-accent-red animate-pulse"></span>
                            Live Intel Report
                        </h2>
                        <div className="bg-military-900 border border-military-700 rounded-lg p-4 shadow-lg text-sm text-gray-300">
                            <div className="flex justify-between items-start mb-2">
                                <span className="font-bold text-white max-w-[150px] truncate" title={selectedIncident.location}>{selectedIncident.location}</span>
                                <span className={`text-[10px] text-gray-900 font-bold uppercase px-2 py-0.5 rounded ${selectedIncident.type === 'missile' ? 'bg-accent-orange' :
                                        selectedIncident.type === 'drone' ? 'bg-accent-yellow' : 'bg-accent-red'
                                    }`}>{selectedIncident.type}</span>
                            </div>
                            <div className="text-xs text-gray-400 mb-3 font-mono">
                                T: {new Date(selectedIncident.timestamp).toLocaleTimeString()}
                            </div>

                            {/* Raw Snippet from OSINT Feed */}
                            {selectedIncident.snippet && (
                                <p className="mb-3 leading-relaxed text-xs overflow-hidden line-clamp-4 text-gray-400 italic border-l-2 border-military-700 pl-2">
                                    "{selectedIncident.snippet.replace(/<\/?[^>]+(>|$)/g, "")}"
                                </p>
                            )}

                            {selectedIncident.url && (
                                <a href={selectedIncident.url} target="_blank" rel="noreferrer" className="text-accent-red text-xs hover:text-white transition-colors flex items-center gap-1 mt-2">
                                    View Source Intelligence
                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                                </a>
                            )}
                        </div>
                    </section>
                )}
            </div>

            <div className="p-4 bg-military-900 border-t border-military-700 text-[10px] text-gray-500 text-center mt-auto">
                Data latency deliberately delayed by 15-30 mins.
            </div>
        </aside>
    );
}

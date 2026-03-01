import { useStore } from '../store/useStore';

export default function EventPopup() {
    const { selectedIncident, setSelectedIncident } = useStore();

    if (!selectedIncident) return null;

    return (
        <div className="absolute top-8 right-8 w-80 bg-military-800/95 backdrop-blur-md border border-military-700 shadow-2xl z-20 rounded-lg overflow-hidden flex flex-col pointer-events-auto">
            <div className="flex justify-between items-center bg-military-900 px-4 py-3 border-b border-military-700">
                <h3 className="text-sm font-bold tracking-wider uppercase text-gray-200">Incident Report</h3>
                <button
                    onClick={() => setSelectedIncident(null)}
                    className="text-gray-400 hover:text-white transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="p-4 flex flex-col gap-3 text-sm">
                <div className="flex justify-between items-start">
                    <span className="text-gray-400">Location</span>
                    <span className="font-semibold text-right max-w-[180px]">{selectedIncident.location}</span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="text-gray-400">Type</span>
                    <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider bg-black
            ${selectedIncident.type === 'drone' ? 'text-accent-yellow border border-accent-yellow/30' : ''}
            ${selectedIncident.type === 'missile' ? 'text-accent-orange border border-accent-orange/30' : ''}
            ${selectedIncident.type === 'bombardment' ? 'text-accent-red border border-accent-red/30' : ''}
          `}>
                        {selectedIncident.type}
                    </span>
                </div>

                <div className="flex justify-between items-center">
                    <span className="text-gray-400">Time (Local)</span>
                    <span>{new Date(selectedIncident.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <div className="flex justify-between items-center mt-2 pt-3 border-t border-military-700/50">
                    <span className="text-gray-400">Confidence Match</span>
                    <span className="text-green-400 font-bold">{(selectedIncident.confidence * 100).toFixed(0)}%</span>
                </div>

                <div className="flex flex-col gap-1 mt-1">
                    <span className="text-gray-400 text-xs">Verified Sources:</span>
                    <div className="flex gap-2 text-xs">
                        {selectedIncident.sources.map(src => (
                            <span key={src} className="text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded">{src}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

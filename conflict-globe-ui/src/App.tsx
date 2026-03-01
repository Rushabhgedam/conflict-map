import { useEffect } from 'react';
import GlobeViewer from './components/GlobeViewer';
import Sidebar from './components/Sidebar';
import TimelineControls from './components/TimelineControls';
import EventPopup from './components/EventPopup';
import { useStore } from './store/useStore';

function App() {
  const fetchLiveEvents = useStore(state => state.fetchLiveEvents);

  useEffect(() => {
    // Fetch immediately on mount
    fetchLiveEvents();

    // Poll every 20 seconds
    const interval = setInterval(() => {
      fetchLiveEvents();
    }, 20000);

    return () => clearInterval(interval);
  }, [fetchLiveEvents]);

  return (
    <div className="flex w-screen h-screen bg-military-900 text-white overflow-hidden relative font-sans">
      <Sidebar />
      <main className="flex-1 relative h-full">
        <GlobeViewer />
        <EventPopup />
        <TimelineControls />
      </main>
    </div>
  );
}

export default App;

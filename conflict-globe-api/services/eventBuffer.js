export const EVENT_TYPES = ['drone', 'missile', 'bombardment'];

// The in-memory buffer to hold all active events
class EventBuffer {
  constructor() {
    this.events = [];
    this.bufferDurationMs = 24 * 60 * 60 * 1000; // Keep last 24 hours of events
    this.securityDelayMs = 15 * 60 * 1000; // 15 minute delay before public release
  }

  // Add a new event to the buffer
  addEvent(event) {
    this.events.push({
      ...event,
      ingestedAt: Date.now(), // When the system saw it
    });
    this.pruneOldEvents();
  }

  // Remove events older than 24 hours
  pruneOldEvents() {
    const cutoff = Date.now() - this.bufferDurationMs;
    this.events = this.events.filter(e => new Date(e.timestamp).getTime() > cutoff);
  }

  // Get events that are older than the 15 minute security threshold
  getSafeEvents() {
    const safeCutoff = Date.now() - this.securityDelayMs;
    // For GDELT data parsed retroactively, the ingestedAt is NOW, but the timestamp could be 10 hours ago.
    // The security rule is: It is ONLY safe if the actual event timestamp is older than 15 minutes.
    return this.events
      .filter(e => {
        const eventTime = new Date(e.timestamp).getTime();
        return eventTime <= safeCutoff;
      })
      .map(e => {
        // Strip out internal fields before sending to client
        const { ingestedAt, ...publicData } = e;
        return publicData;
      })
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }

  // Seed with some initial data so the map isn't empty on startup
  seedMockData() {
    const now = Date.now();
    this.addEvent({
      id: `seed-1`,
      type: 'missile',
      latitude: 48.3794,
      longitude: 31.1656, 
      timestamp: new Date(now - 20 * 60000).toISOString(), // 20 mins ago (safe)
      location: 'Central Ukraine',
      sources: ['ACLED', 'Reuters'],
      confidence: 0.95
    });
    this.addEvent({
      id: `seed-2`,
      type: 'drone',
      latitude: 33.8547,
      longitude: 35.8623, 
      timestamp: new Date(now - 45 * 60000).toISOString(), // 45 mins ago (safe)
      location: 'Beqaa Valley, Lebanon',
      sources: ['GDELT'],
      confidence: 0.82
    });
    this.addEvent({
      id: `seed-3`,
      type: 'bombardment',
      latitude: 29.5, // Moving test point
      longitude: -95.0, // Moving test point
      timestamp: new Date(now - 5 * 60000).toISOString(), // 5 mins ago (UNSAFE - will not show on map yet)
      location: 'Classified Location (Testing Delay)',
      sources: ['OSINT'],
      confidence: 0.78
    });
  }
}

export const eventBuffer = new EventBuffer();

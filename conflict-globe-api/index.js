import express from 'express';
import cors from 'cors';
import { eventBuffer } from './services/eventBuffer.js';
import { ingestorService } from './services/ingestor.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// API Endpoints
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.get('/api/events/live', (req, res) => {
  // Only return events that pass the security delay
  const safeEvents = eventBuffer.getSafeEvents();
  
  res.json({
    count: safeEvents.length,
    delayedByMs: eventBuffer.securityDelayMs,
    events: safeEvents
  });
});

app.get('/api/events/debug', (req, res) => {
  // Optional: A secret debug endpoint to view the raw buffer (including unsafe events)
  res.json({
    totalCount: eventBuffer.events.length,
    events: eventBuffer.events
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`[Server] Conflict Globe API running on http://localhost:${PORT}`);
  
  // Start the background data ingestion loop
  ingestorService.startPolling();
});

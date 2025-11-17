import express from 'express';
import http from 'http';
import cors from 'cors';
import bodyParser from 'body-parser';
import { Server as SocketIOServer } from 'socket.io';
import Redis from 'ioredis';
import path from 'path';
import fs from 'fs';
import apiRouter from './routes/api.js';

const PORT = process.env.PORT || 5000;
const REDIS_URL = process.env.REDIS_URL || process.env.REDIS_TLS_URL || 'redis://localhost:6379';
const REPORTS_DIR = process.env.REPORTS_DIR || path.join(process.cwd(), 'reports');

if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '2mb' }));
app.use('/reports', express.static(REPORTS_DIR));

const server = http.createServer(app);
const io = new SocketIOServer(server, { cors: { origin: '*'} });
const telemetryNamespace = io.of('/telemetry');

// Queue setup
let connection;
try {
  connection = new Redis(REDIS_URL);
} catch (e) {
  connection = null;
}

let reportQueue;
let queueEvents;
if (connection) {
  try {
    const { Queue, QueueEvents } = await import('bullmq');
    reportQueue = new Queue('reports', { connection });
    queueEvents = new QueueEvents('reports', { connection });
  } catch (e) {
    console.log('BullMQ unavailable, using in-memory jobs');
    reportQueue = null;
  }
} else {
  reportQueue = null;
}

app.locals.io = io;
app.locals.telemetryNamespace = telemetryNamespace;
app.locals.reportQueue = reportQueue;
app.locals.REPORTS_DIR = REPORTS_DIR;

// Routes
app.use('/api', apiRouter);

// Telemetry broadcaster (mock for dev)
const positions = [
  { id: 'P-001', name: 'Transformer-1', lat: 28.6139, lon: 77.2090 },
  { id: 'P-002', name: 'Feeder-2', lat: 19.0760, lon: 72.8777 },
  { id: 'P-003', name: 'Substation-3', lat: 13.0827, lon: 80.2707 }
];

setInterval(() => {
  const p = positions[Math.floor(Math.random() * positions.length)];
  const payload = {
    positionId: p.id,
    timestamp: Date.now(),
    voltage: 200 + Math.random() * 40,
    current: 8 + Math.random() * 4,
    status: Math.random() < 0.1 ? 'CRITICAL' : Math.random() < 0.3 ? 'WARNING' : 'OK',
    lat: p.lat + (Math.random() - 0.5) * 0.005,
    lon: p.lon + (Math.random() - 0.5) * 0.005
  };
  telemetryNamespace.emit('telemetry', payload);
}, 3000);

// Report worker
if (reportQueue) {
  const { default: registerReportWorker } = await import('./jobs/reportProcessor.js');
  registerReportWorker({ connection, REPORTS_DIR });
}

server.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
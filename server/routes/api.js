import express from 'express';
import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

const positionsMock = [
  { id: 'P-001', name: 'Transformer-1', lat: 28.6139, lon: 77.2090, health: 0.92, complaints: 1 },
  { id: 'P-002', name: 'Feeder-2', lat: 19.0760, lon: 72.8777, health: 0.78, complaints: 2 },
  { id: 'P-003', name: 'Substation-3', lat: 13.0827, lon: 80.2707, health: 0.65, complaints: 3 }
];

// GET /api/positions
router.get('/positions', (req, res) => {
  res.json(positionsMock);
});

// GET /api/positions/:id/telemetry
router.get('/positions/:id/telemetry', (req, res) => {
  const { id } = req.params;
  const { from, to, agg } = req.query;
  const now = Date.now();
  const start = from ? Number(from) : now - 24 * 60 * 60 * 1000;
  const end = to ? Number(to) : now;
  const points = Array.from({ length: 200 }).map((_, i) => ({
    positionId: id,
    timestamp: start + ((end - start) * i) / 200,
    voltage: 200 + Math.random() * 40,
    current: 8 + Math.random() * 4,
    status: Math.random() < 0.05 ? 'CRITICAL' : Math.random() < 0.2 ? 'WARNING' : 'OK'
  }));
  res.json({ points, agg: agg || 'none' });
});

// POST /api/feedback
router.post('/feedback', (req, res) => {
  const { positionId, message } = req.body || {};
  const pos = positionsMock.find(p => p.id === positionId);
  if (pos) pos.complaints = (pos.complaints || 0) + 1;
  const summary = { positionId, message, complaints: pos?.complaints || 0 };
  req.app.locals.io.emit('position:update', summary);
  res.json({ ok: true, summary });
});

// Reports
const inMemoryJobs = new Map();

router.post('/reports/generate', async (req, res) => {
  const { range = {}, format = 'pdf', email } = req.body || {};
  const jobId = uuidv4();
  const queue = req.app.locals.reportQueue;
  if (queue) {
    await queue.add('generate', { range, format, email, jobId }, { jobId });
  } else {
    // Fallback: generate immediately
    inMemoryJobs.set(jobId, { status: 'processing' });
    const { default: { generateReportImmediate } } = await import('../jobs/reportProcessor.js');
    generateReportImmediate({ range, format, email, jobId, REPORTS_DIR: req.app.locals.REPORTS_DIR })
      .then(filePath => inMemoryJobs.set(jobId, { status: 'done', url: `/reports/${path.basename(filePath)}` }))
      .catch(err => inMemoryJobs.set(jobId, { status: 'error', error: String(err) }));
  }
  res.json({ jobId });
});

router.get('/reports/status/:jobId', (req, res) => {
  const { jobId } = req.params;
  if (inMemoryJobs.has(jobId)) {
    res.json(inMemoryJobs.get(jobId));
    return;
  }
  res.json({ status: 'queued' });
});

// Schedule recurring reports (dev: simulate immediate run)
router.post('/reports/schedule', async (req, res) => {
  const { cron = '0 8 * * *', format = 'pdf', email } = req.body || {};
  // In dev, just acknowledge; production would add a repeatable BullMQ job
  res.json({ scheduled: true, cron, format, email });
});

// List available reports
router.get('/reports/list', (req, res) => {
  const dir = req.app.locals.REPORTS_DIR;
  try {
    const names = fs.readdirSync(dir);
    const files = names.map((name) => {
      const stat = fs.statSync(path.join(dir, name));
      return { name, size: stat.size, mtime: stat.mtimeMs };
    });
    res.json({ files });
  } catch (e) {
    res.json({ files: [] });
  }
});

// ML Analyze (mock)
router.post('/ml/analyze', async (req, res) => {
  const telemetry = req.body?.points || [];
  const anomalies = telemetry.filter(p => p.voltage < 210 || p.status === 'CRITICAL').slice(0, 5);
  const insights = anomalies.map(a => ({
    title: `Voltage anomaly at ${new Date(a.timestamp).toLocaleTimeString()}`,
    explanation: 'Sudden sag likely due to transformer overload',
    confidence: 0.8 + Math.random() * 0.15,
    explainers: [
      'High load variance (~22%) preceding the event',
      'Ambient temp correlate negative with voltage (proxy)',
      'Feeder impedance spikes (sensor noise)']
  }));
  res.json({ insights, anomalies, confidence: 0.87, explainers: insights[0]?.explainers || [] });
});

export default router;
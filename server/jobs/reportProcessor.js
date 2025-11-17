import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import nodemailer from 'nodemailer';
import { Worker } from 'bullmq';

export default function registerReportWorker({ connection, REPORTS_DIR }) {
  new Worker('reports', async (job) => {
    const { range, format, email, jobId } = job.data;
    const filePath = await buildReport({ range, format, REPORTS_DIR });
    if (email) await sendEmailWithAttachment(email, filePath);
    return { filePath };
  }, { connection });
}

export async function generateReportImmediate({ range, format, REPORTS_DIR }) {
  return buildReport({ range, format, REPORTS_DIR });
}

async function buildReport({ range, format, REPORTS_DIR }) {
  const filename = `report_${Date.now()}.${format === 'csv' ? 'csv' : 'pdf'}`;
  const filePath = path.join(REPORTS_DIR, filename);
  if (format === 'csv') {
    const rows = ['timestamp,positionId,voltage,current,status'];
    for (let i = 0; i < 50; i++) {
      const ts = Date.now() - i * 60000;
      rows.push(`${ts},P-00${(i%3)+1},${200+Math.random()*40},${8+Math.random()*4},${Math.random()<0.1?'CRITICAL':Math.random()<0.3?'WARNING':'OK'}`);
    }
    fs.writeFileSync(filePath, rows.join('\n'));
  } else {
    const doc = new PDFDocument({ size: 'A4', margin: 40 });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);
    doc.fontSize(20).text('GridSense Report', { align: 'center' });
    doc.moveDown();
    doc.fontSize(12).text(`Range: ${JSON.stringify(range)}`);
    doc.moveDown();
    doc.text('Summary:');
    for (let i = 0; i < 10; i++) {
      doc.circle(50, doc.y + 8, 3).fill('#20e3b2').stroke('#20e3b2');
      doc.text(`  Event ${i+1}: voltage ${Math.round(200+Math.random()*40)}V`, 60);
      doc.moveDown(0.5);
    }
    doc.end();
    await new Promise((resolve) => stream.on('finish', resolve));
  }
  return filePath;
}

async function sendEmailWithAttachment(to, filePath) {
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.example.com',
      port: Number(process.env.SMTP_PORT || 587),
      secure: false,
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
    });
    await transporter.sendMail({
      from: process.env.SMTP_USER || 'noreply@gridsense.local',
      to,
      subject: 'Your GridSense Report',
      text: 'Attached is your requested report.',
      attachments: [{ filename: path.basename(filePath), path: filePath }]
    });
  } catch (e) {
    console.log('Email send skipped:', e.message);
  }
}
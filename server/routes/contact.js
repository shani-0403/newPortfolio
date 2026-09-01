import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const router = express.Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const submissionsDir = path.join(__dirname, '..', 'submissions');

// Ensure submissions directory exists
if (!fs.existsSync(submissionsDir)) {
  fs.mkdirSync(submissionsDir, { recursive: true });
}

// Basic input sanitizer
function sanitize(str) {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
}

// Email validator
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    const cleanName = sanitize(name);
    const cleanEmail = sanitize(email);
    const cleanSubject = sanitize(subject) || 'No Subject';
    const cleanMessage = sanitize(message);

    if (!cleanName) {
      return res.status(400).json({ success: false, error: 'Name is required' });
    }

    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      return res.status(400).json({ success: false, error: 'A valid email address is required' });
    }

    if (!cleanMessage || cleanMessage.length < 5) {
      return res.status(400).json({ success: false, error: 'Message must be at least 5 characters long' });
    }

    const submission = {
      id: `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject,
      message: cleanMessage,
      receivedAt: new Date().toISOString(),
      ip: req.ip || req.connection?.remoteAddress || 'unknown',
    };

    // Save to disk
    const filePath = path.join(submissionsDir, `${submission.id}.json`);
    fs.writeFileSync(filePath, JSON.stringify(submission, null, 2), 'utf-8');

    console.log(`[Contact API] Received submission from ${cleanName} <${cleanEmail}>`);

    return res.status(200).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      id: submission.id,
    });
  } catch (error) {
    console.error('[Contact API Error]:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal error occurred while processing your message.',
    });
  }
});

// GET /api/contact (health check)
router.get('/', (req, res) => {
  res.json({ status: 'Contact API is operational' });
});

export default router;

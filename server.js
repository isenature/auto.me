// server.js
// Simple backend for AutoElectro Repair site.
// Serves the static Windows98-style frontend and stores contact messages
// in a local JSON file (messages.json). No database required.

const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;
const MESSAGES_FILE = path.join(__dirname, 'messages.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Ensure messages file exists
if (!fs.existsSync(MESSAGES_FILE)) {
  fs.writeFileSync(MESSAGES_FILE, '[]', 'utf8');
}

function readMessages() {
  try {
    const raw = fs.readFileSync(MESSAGES_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    return [];
  }
}

function writeMessages(messages) {
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(messages, null, 2), 'utf8');
}

// POST /api/contact - store a new contact message
app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body || {};

  if (!name || typeof name !== 'string' || !message || typeof message !== 'string') {
    return res.status(400).json({ ok: false, error: 'Name and message are required.' });
  }

  const entry = {
    id: Date.now(),
    name: name.trim().slice(0, 200),
    phone: (phone || '').trim().slice(0, 50),
    message: message.trim().slice(0, 2000),
    date: new Date().toISOString()
  };

  const messages = readMessages();
  messages.push(entry);
  writeMessages(messages);

  console.log('New contact message received:', entry.name, entry.date);
  res.json({ ok: true });
});

// GET /api/messages - view stored messages (basic admin view, no auth)
// Remove or protect this route before real-world deployment.
app.get('/api/messages', (req, res) => {
  res.json(readMessages());
});

app.listen(PORT, () => {
  console.log('AutoElectro Repair server running on port ' + PORT);
});

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────
// ADMIN ROUTES
// ─────────────────────────────────────────

// Root opens admin dashboard directly
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin', 'dashboard.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin', 'dashboard.html'));
});

// ─────────────────────────────────────────
// MEMBER ROUTES
// ─────────────────────────────────────────

app.get('/member', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'member', 'login.html'));
});

app.get('/member/login', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'member', 'login.html'));
});

// ─────────────────────────────────────────
// QR CHECKIN ROUTE
// ─────────────────────────────────────────

app.get('/checkin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'checkin.html'));
});

// ─────────────────────────────────────────
// TEST ROUTE
// ─────────────────────────────────────────

app.get('/api/test', (req, res) => {
  res.json({ message: 'GymPro API is running!' });
});

// ─────────────────────────────────────────
// START SERVER
// ─────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅ GymPro Server running on http://localhost:${PORT}`);
  console.log(`👑 Admin Panel: http://localhost:${PORT}/admin`);
  console.log(`💪 Member Login: http://localhost:${PORT}/member`);
  console.log(`📱 QR Checkin: http://localhost:${PORT}/checkin`);
});
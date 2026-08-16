const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

router.post('/signup', async (req, res) => {
  const { name, email, password, age, city, bio } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  const hashed = await bcrypt.hash(password, 10);
  try {
    const info = db.prepare('INSERT INTO users (name,email,password) VALUES (?,?,?)').run(name || null, email, hashed);
    const userId = info.lastInsertRowid;
    db.prepare('INSERT INTO profiles (user_id, bio, age, city) VALUES (?,?,?,?)').run(userId, bio || '', age || null, city || '');
    const token = jwt.sign({ id: userId, email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'email and password required' });
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user) return res.status(400).json({ error: 'invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: 'invalid credentials' });
  const token = jwt.sign({ id: user.id, email }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
});

router.get('/profiles', (req, res) => {
  const rows = db.prepare('SELECT p.id, u.name, p.bio, p.age, p.city FROM profiles p JOIN users u ON p.user_id = u.id').all();
  res.json(rows);
});

module.exports = router;

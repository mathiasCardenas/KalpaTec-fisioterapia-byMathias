const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5001;
const DB_FILE = path.join(__dirname, 'db.json');

app.use(cors());
app.use(express.json());

// Helper function to hash passwords
function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Helper to initialize and read db
async function readDb() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      const initialDb = { users: [], sessions: [] };
      fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2));
      return initialDb;
    }
    const data = await fs.promises.readFile(DB_FILE, 'utf8');
    return JSON.parse(data || '{"users":[],"sessions":[]}');
  } catch (e) {
    console.error("Error reading database:", e);
    return { users: [], sessions: [] };
  }
}

// Helper to write db
async function writeDb(db) {
  try {
    await fs.promises.writeFile(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
    return true;
  } catch (e) {
    console.error("Error writing database:", e);
    return false;
  }
}

// --- AUTH ENDPOINTS ---

// Register
app.post('/api/auth/register', async (req, res) => {
  const { nombre, email, password, rol, institucion } = req.body;
  if (!nombre || !email || !password || !rol) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }

  const db = await readDb();
  const exists = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(400).json({ error: 'El correo electrónico ya está registrado' });
  }

  const newUser = {
    id: 'u_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    nombre,
    email: email.toLowerCase(),
    password: hashPassword(password),
    rol,
    institucion: institucion || '',
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  await writeDb(db);

  // Return user without password
  const { password: _, ...userWithoutPassword } = newUser;
  res.status(201).json(userWithoutPassword);
});

// Login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Faltan credenciales' });
  }

  const db = await readDb();
  const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user || user.password !== hashPassword(password)) {
    return res.status(401).json({ error: 'Correo o contraseña incorrectos' });
  }

  const { password: _, ...userWithoutPassword } = user;
  res.status(200).json(userWithoutPassword);
});

// List Users (needed for Fisioterapeuta to see patients)
app.get('/api/users', async (req, res) => {
  const db = await readDb();
  // Map to exclude passwords
  const users = db.users.map(({ password, ...u }) => u);
  res.status(200).json(users);
});

// --- GAME SESSIONS ENDPOINTS ---

// Save Game Session
app.post('/api/sessions', async (req, res) => {
  const { userId, score, starIdx, reps, combo, secs, level } = req.body;
  if (!userId) {
    return res.status(400).json({ error: 'UserId es obligatorio para registrar la sesión' });
  }

  const db = await readDb();
  const user = db.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  const newSession = {
    id: 's_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
    userId,
    userName: user.nombre,
    userRol: user.rol,
    score: Number(score) || 0,
    starIdx: Number(starIdx) || 0,
    reps: Number(reps) || 0,
    combo: Number(combo) || 0,
    secs: Number(secs) || 0,
    level: Number(level) || 1,
    date: new Date().toISOString()
  };

  db.sessions.push(newSession);
  await writeDb(db);

  res.status(201).json(newSession);
});

// Get Game Sessions (optional query filter by userId)
app.get('/api/sessions', async (req, res) => {
  const { userId } = req.query;
  const db = await readDb();
  
  let sessions = db.sessions;
  if (userId) {
    sessions = sessions.filter(s => s.userId === userId);
  }
  
  // Sort by date descending (newest first)
  sessions.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  res.status(200).json(sessions);
});

// Serve static assets in production (if build folder exists)
const buildPath = path.join(__dirname, 'build');
if (fs.existsSync(buildPath)) {
  app.use(express.static(buildPath));
  // Serve index.html for any route that doesn't match API endpoints
  app.get('*', (req, res) => {
    res.sendFile(path.join(buildPath, 'index.html'));
  });
}

// Start Server
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import { mockDatabase } from './database/mockDb';

const app = express();
app.use(cors());
app.use(express.json());

// Middleware to simulate async network latency via a query parameter
const simulateDelay = (req: Request, res: Response, next: NextFunction) => {
  const delay = parseInt(req.query.delay as string) || 0;
  if (delay > 0) {
    setTimeout(next, delay);
  } else {
    next();
  }
};

app.use(simulateDelay);

// Dummy Login API
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { username, password, role } = req.body;
  
  // Basic validation against mock DB
  const user = mockDatabase.find(u => u.username === username && u.role === role);
  
  if (user && password === 'password123') { // Simple global dummy password
    res.status(200).json({
      success: true,
      token: `dummy-jwt-token-for-${user.id}`,
      user: { id: user.id, username: user.username, role: user.role, email: user.email }
    });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials or role mismatch' });
  }
});

// Get User Records (Scoped to user level)
app.get('/api/users/:id/records', (req: Request, res: Response) => {
  const user = mockDatabase.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  
  res.status(200).json({ records: user.records });
});

// Admin Route: Manage all users
app.get('/api/admin/users', (req: Request, res: Response) => {
  res.status(200).json(mockDatabase);
});

app.listen(3000, () => console.log('Mock API running on http://localhost:3000'));
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export interface User {
  id: string;
  email: string;
  name: string;
  password: string;
}

// In-memory user store (replace with database in production)
const users: User[] = [];

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(user: Omit<User, 'password'>): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string): Omit<User, 'password'> | null {
  try {
    return jwt.verify(token, JWT_SECRET) as Omit<User, 'password'>;
  } catch (error) {
    return null;
  }
}

export function findUserByEmail(email: string): User | undefined {
  return users.find(u => u.email === email);
}

export function createUser(name: string, email: string, hashedPassword: string): Omit<User, 'password'> {
  const user: User = {
    id: Date.now().toString(),
    name,
    email,
    password: hashedPassword
  };
  users.push(user);
  
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export function authenticateToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) {
    console.error('Auth Middleware: No token provided. Header:', req.headers['authorization']);
    return res.status(401).json({ message: 'No token provided' });
  }

  jwt.verify(token, 'dajsdnasjd', (err: any, payload: any) => {
    if (err) {
      console.error('Auth Middleware: Invalid token.', err);
      return res.status(403).json({ message: 'Invalid token', error: err });
    }
    req.userId = payload.id;
    next();
  });
}

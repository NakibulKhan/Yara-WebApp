import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { User } from './auth.model';

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}


export class AuthController {
  static async updateProfile(req: Request, res: Response) {
    try {
      const userId = req.userId;
      if (!userId) return res.status(401).json({ message: "Unauthorized" });
      const { firstName, lastName, email, dateOfBirth, phoneNumber, emergencyContact } = req.body;
      const updatedUser = await AuthService.updateProfile(userId, { firstName, lastName, email, dateOfBirth, phoneNumber, emergencyContact });
      res.json(updatedUser);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }
  static async register(req: Request, res: Response) {
    try {
      const { firstName, lastName, email, password, dateOfBirth, phoneNumber, emergencyContact } = req.body;
      const token = await AuthService.register({ firstName, lastName, email, password, dateOfBirth, phoneNumber, emergencyContact });
      res.json({ token });
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const token = await AuthService.login(req.body.email, req.body.password);
      res.json({ token });
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }

  static async me(req: Request, res: Response) {
    const user = await User.findById(req.userId).select('-password');
    res.json(user);
  }
}

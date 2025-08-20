
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { User } from './auth.model';
import type { IUser } from './auth.model';
dotenv.config();

export class AuthService {
  static async register({ firstName, lastName, email, password, dateOfBirth, phoneNumber, emergencyContact }: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    dateOfBirth: string;
    phoneNumber?: string;
    emergencyContact?: string;
  }) {
    const existing = await User.findOne({ email });
    if (existing) throw new Error('Email already used');
    const user = new User({ firstName, lastName, email, password, dateOfBirth, phoneNumber, emergencyContact });
    await user.save();
    return AuthService.generateToken(user.id);
  }

  static async login(email: string, password: string) {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      throw new Error('Invalid credentials');
    }
    return AuthService.generateToken(user.id);
  }

  private static generateToken(userId: string) {
    // Set token expiry to 30 days
    return jwt.sign({ id: userId }, 'dajsdnasjd', { expiresIn: '30d' });
  }
  static async updateProfile(userId: string, data: {
    firstName?: string;
    lastName?: string;
    email?: string;
    dateOfBirth?: string;
    phoneNumber?: string;
    emergencyContact?: string;
  }) {
    const user = await User.findById(userId);
    if (!user) throw new Error('User not found');
    // Only update provided fields
    const allowedKeys: string[] = [
      "firstName", "lastName", "email", "dateOfBirth", "phoneNumber", "emergencyContact"
    ];
    allowedKeys.forEach((key) => {
      if ((data as any)[key] !== undefined) {
        (user as any)[key] = (data as any)[key];
      }
    });
    await user.save();
    // Return user without password
    const userObj = user.toObject();
    delete (userObj as any).password;
    return userObj;
  }
}

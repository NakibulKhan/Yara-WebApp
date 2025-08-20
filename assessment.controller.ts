// ...existing code...
import { Request, Response } from 'express';
import { Assessment } from './assessment.model';

export class AssessmentController {
  // ...existing code...
  // Delete assessment by id
  static async deleteAssessment(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await Assessment.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Assessment not found" });
      }
      return res.status(200).json({ message: "Assessment deleted" });
    } catch (err) {
      return res.status(500).json({ message: "Server error" });
    }
  }
  // Get count of assessments completed by user in current month
  static async getMonthlyCount(req: Request, res: Response) {
    try {
      const { userId } = req.query;
      if (!userId) {
        return res.status(400).json({ message: 'userId is required' });
      }
      // Get Bangladesh time now
      const now = new Date();
      const bdNow = new Date(now.getTime() + (6 * 60 * 60 * 1000));
      const year = bdNow.getUTCFullYear();
      const month = bdNow.getUTCMonth();
      // Start of month in BD time
      const startOfMonth = new Date(Date.UTC(year, month, 1, 0, 0, 0));
      // End of month in BD time
      const endOfMonth = new Date(Date.UTC(year, month + 1, 0, 23, 59, 59));
      const count = await Assessment.countDocuments({
        userId,
        date: { $gte: startOfMonth, $lte: endOfMonth }
      });
      res.json({ count });
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }
  static async getAllWithUser(req: Request, res: Response) {
    try {
      const { userId } = req.query;
      if (!userId) {
        return res.status(400).json({ message: 'userId is required' });
      }
      const assessments = await Assessment.find({ userId }).populate({ path: 'userId', select: 'email firstName lastName dateOfBirth' });
      res.json(assessments);
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }
  static async saveResult(req: Request, res: Response) {
    try {
      let { userId, anxietyPercent, depressionPercent, ptsdPercent } = req.body;
      // Log incoming data for debugging
      console.log("Received assessment:", req.body);

      // Ensure values are numbers
      anxietyPercent = Number(anxietyPercent);
      depressionPercent = Number(depressionPercent);
      ptsdPercent = Number(ptsdPercent);

      if (
        isNaN(anxietyPercent) ||
        isNaN(depressionPercent) ||
        isNaN(ptsdPercent)
      ) {
        return res.status(400).json({ message: "Percentages must be numbers" });
      }

      // Fetch user email
      let email = undefined;
      try {
        const { User } = require('../Auth/auth.model');
        const user = await User.findById(userId);
        if (user && user.email) {
          email = user.email;
        }
      } catch (err) {
        // If user fetch fails, continue without email
      }
      // Set date to Bangladesh time (UTC+6)
      const now = new Date();
      const bdDate = new Date(now.getTime() + (6 * 60 * 60 * 1000));
      const assessment = new Assessment({
        userId,
        anxietyPercent,
        depressionPercent,
        ptsdPercent,
        email,
        date: bdDate,
      });
      await assessment.save();
      res.status(201).json({ message: 'Assessment saved' });
    } catch (e: any) {
      res.status(400).json({ message: e.message });
    }
  }
}

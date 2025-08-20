import Psychiatrist from './psychiatrist.model';
import { Request, Response } from 'express';

export type AuthenticatedRequest = Request & { userId?: string };

export const addPsychiatrist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, specialty, email, phone, status } = req.body;
    const userId = req.userId;
    if (!userId) {
      return res.status(400).json({ error: 'User ID missing from request. Please login and try again.' });
    }
    const psychiatrist = new Psychiatrist({
      userId,
      name,
      specialty,
      email,
      phone,
      status,
    });
    await psychiatrist.save();
    res.status(201).json(psychiatrist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add psychiatrist', details: (error as Error).message });
  }
};

export const getPsychiatrists = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    const psychiatrists = await Psychiatrist.find({ userId });
    res.status(200).json(psychiatrists);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch psychiatrists' });
  }
};

export const updatePsychiatrist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const psychiatrist = await Psychiatrist.findOneAndUpdate({ _id: id, userId }, req.body, { new: true });
    if (!psychiatrist) return res.status(404).json({ error: 'Psychiatrist not found' });
    res.status(200).json(psychiatrist);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update psychiatrist' });
  }
};

export const deletePsychiatrist = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const psychiatrist = await Psychiatrist.findOneAndDelete({ _id: id, userId });
    if (!psychiatrist) return res.status(404).json({ error: 'Psychiatrist not found' });
    res.status(200).json({ message: 'Psychiatrist deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete psychiatrist' });
  }
};

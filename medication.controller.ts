import Medication from './medication.model';
import { Request, Response } from 'express';

export type AuthenticatedRequest = Request & { userId?: string };

export const addMedication = async (req: AuthenticatedRequest, res: Response) => {
  try {
    console.log('addMedication userId:', req.userId);
    console.log('addMedication body:', req.body);
    const { name, prescribedBy, dosage, frequency, startDate, status } = req.body;
    const userId = req.userId;
    const medication = new Medication({
      userId,
      name,
      prescribedBy,
      dosage,
      frequency,
      startDate,
      status,
    });
    await medication.save();
    res.status(201).json(medication);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add medication' });
  }
};

export const getMedications = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.userId;
    const medications = await Medication.find({ userId });
    res.status(200).json(medications);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch medications' });
  }
};

export const updateMedication = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const medication = await Medication.findOneAndUpdate({ _id: id, userId }, req.body, { new: true });
    if (!medication) return res.status(404).json({ error: 'Medication not found' });
    res.status(200).json(medication);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update medication' });
  }
};

export const deleteMedication = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.userId;
    const medication = await Medication.findOneAndDelete({ _id: id, userId });
    if (!medication) return res.status(404).json({ error: 'Medication not found' });
    res.status(200).json({ message: 'Medication deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete medication' });
  }
};

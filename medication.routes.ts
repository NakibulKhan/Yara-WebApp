import { Router, Request, Response } from 'express';
import { addMedication, getMedications, updateMedication, deleteMedication } from './medication.controller';
import type { AuthenticatedRequest } from './medication.controller';
import { authenticateToken } from '../Auth/auth.middleware';

const router = Router();

router.post('/', authenticateToken, (req: Request, res: Response) => addMedication(req as AuthenticatedRequest, res));
router.get('/', authenticateToken, (req: Request, res: Response) => getMedications(req as AuthenticatedRequest, res));
router.put('/:id', authenticateToken, (req: Request, res: Response) => updateMedication(req as AuthenticatedRequest, res));
router.delete('/:id', authenticateToken, (req: Request, res: Response) => deleteMedication(req as AuthenticatedRequest, res));

export default router;

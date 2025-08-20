import { Router, Request, Response } from 'express';

import { addPsychiatrist, getPsychiatrists, updatePsychiatrist, deletePsychiatrist } from './psychiatrist.controller';
import type { AuthenticatedRequest } from './psychiatrist.controller';
import { authenticateToken } from '../Auth/auth.middleware';

const router = Router();

router.post('/', authenticateToken, (req: Request, res: Response) => addPsychiatrist(req as AuthenticatedRequest, res));
router.get('/', authenticateToken, (req: Request, res: Response) => getPsychiatrists(req as AuthenticatedRequest, res));
router.put('/:id', authenticateToken, (req: Request, res: Response) => updatePsychiatrist(req as AuthenticatedRequest, res));
router.delete('/:id', authenticateToken, (req: Request, res: Response) => deletePsychiatrist(req as AuthenticatedRequest, res));

export default router;

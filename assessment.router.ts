import { Router } from 'express';
import { AssessmentController } from './assessment.controller';

const router = Router();

router.post('/save', AssessmentController.saveResult);
router.get('/all', AssessmentController.getAllWithUser);
router.get('/monthly-count', AssessmentController.getMonthlyCount);
router.delete('/:id', AssessmentController.deleteAssessment);

export const assessmentRouter = router;

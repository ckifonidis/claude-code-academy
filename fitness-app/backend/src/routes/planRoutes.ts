import { Router } from 'express';
import { getPlan, createPlan, updateDay, deletePlan } from '../controllers/planController';

const router = Router();

router.get('/', getPlan);
router.post('/', createPlan);
router.put('/day/:date', updateDay);
router.delete('/', deletePlan);

export default router;

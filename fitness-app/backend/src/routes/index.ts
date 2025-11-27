import { Router } from 'express';
import exerciseRoutes from './exerciseRoutes';
import mealRoutes from './mealRoutes';
import planRoutes from './planRoutes';
import configRoutes from './configRoutes';

const router = Router();

router.use('/exercises', exerciseRoutes);
router.use('/meals', mealRoutes);
router.use('/plan', planRoutes);
router.use('/config', configRoutes);

export default router;

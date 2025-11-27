import { Router } from 'express';
import { getAllMeals, createMeal, deleteMeal } from '../controllers/mealController';

const router = Router();

router.get('/', getAllMeals);
router.post('/', createMeal);
router.delete('/:id', deleteMeal);

export default router;

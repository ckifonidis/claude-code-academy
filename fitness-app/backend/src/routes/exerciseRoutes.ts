import { Router } from 'express';
import {
  getAllExercises,
  getExercisesByMuscleGroup,
  createExercise,
} from '../controllers/exerciseController';

const router = Router();

router.get('/', getAllExercises);
router.get('/:muscleGroup', getExercisesByMuscleGroup);
router.post('/', createExercise);

export default router;

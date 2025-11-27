import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  FitnessCenter,
  Restaurant,
  Hotel,
  Add,
  Delete,
} from '@mui/icons-material';
import { usePlan, useExercises, useMeals } from '../context';
import type { MealType, PlanDay } from '@shared/types';
import LoadingSpinner from '../components/common/LoadingSpinner';

const mealSlotLabels: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack1: 'Snack 1',
  snack2: 'Snack 2',
};

const DashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { plan, loading, deletePlan, resetWizard } = usePlan();
  const { getExerciseById } = useExercises();
  const { getMealById } = useMeals();
  const [selectedDay, setSelectedDay] = React.useState<PlanDay | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = React.useState(false);

  const handleDeletePlan = async () => {
    await deletePlan();
    setDeleteDialogOpen(false);
    navigate('/');
  };

  const handleCreateNew = () => {
    resetWizard();
    navigate('/wizard');
  };

  if (loading) {
    return <LoadingSpinner message="Loading plan..." />;
  }

  if (!plan) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h5" gutterBottom>
          No Active Plan
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          You don't have an active fitness plan yet.
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateNew}
        >
          Create New Plan
        </Button>
      </Box>
    );
  }

  const getDayCalories = (day: PlanDay): number => {
    let total = 0;
    Object.values(day.meals).forEach((mealId) => {
      if (mealId) {
        const meal = getMealById(mealId);
        if (meal) total += meal.calories;
      }
    });
    return total;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" gutterBottom>
            Your 2-Week Plan
          </Typography>
          <Typography color="text.secondary">
            {new Date(plan.startDate).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
            })}{' '}
            -{' '}
            {new Date(plan.endDate).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </Typography>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button
            variant="outlined"
            color="error"
            startIcon={<Delete />}
            onClick={() => setDeleteDialogOpen(true)}
          >
            Delete Plan
          </Button>
        </Stack>
      </Box>

      <Grid container spacing={2}>
        {plan.days.map((day) => {
          const exercises = day.exercises
            .map((id) => getExerciseById(id))
            .filter(Boolean);
          const mealCount = Object.values(day.meals).filter(Boolean).length;
          const calories = getDayCalories(day);

          return (
            <Grid item xs={12} sm={6} md={4} lg={3} key={day.date}>
              <Card
                sx={{
                  height: '100%',
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  backgroundColor: day.isRestDay ? 'action.hover' : 'background.paper',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
                onClick={() => setSelectedDay(day)}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {new Date(day.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </Typography>
                    {day.isRestDay && (
                      <Chip size="small" label="Rest" icon={<Hotel />} color="primary" />
                    )}
                  </Box>

                  {!day.isRestDay && (
                    <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                      <Chip
                        size="small"
                        icon={<FitnessCenter />}
                        label={exercises.length}
                        variant="outlined"
                      />
                      <Chip
                        size="small"
                        icon={<Restaurant />}
                        label={mealCount}
                        variant="outlined"
                        color="secondary"
                      />
                    </Stack>
                  )}

                  {calories > 0 && (
                    <Typography variant="body2" color="text.secondary">
                      {calories} kcal
                    </Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Dialog
        open={!!selectedDay}
        onClose={() => setSelectedDay(null)}
        maxWidth="sm"
        fullWidth
      >
        {selectedDay && (
          <>
            <DialogTitle>
              {new Date(selectedDay.date).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
              {selectedDay.isRestDay && (
                <Chip size="small" label="Rest Day" sx={{ ml: 1 }} />
              )}
            </DialogTitle>
            <DialogContent>
              {!selectedDay.isRestDay && selectedDay.exercises.length > 0 && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h6" gutterBottom>
                    <FitnessCenter sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Exercises
                  </Typography>
                  <List dense>
                    {selectedDay.exercises.map((id) => {
                      const exercise = getExerciseById(id);
                      return exercise ? (
                        <ListItem key={id}>
                          <ListItemText
                            primary={exercise.name}
                            secondary={`${exercise.sets}x${exercise.reps} | ${exercise.muscleGroup} | ${exercise.difficulty}`}
                          />
                        </ListItem>
                      ) : null;
                    })}
                  </List>
                </Box>
              )}

              {Object.keys(selectedDay.meals).length > 0 && (
                <Box>
                  <Typography variant="h6" gutterBottom>
                    <Restaurant sx={{ mr: 1, verticalAlign: 'middle' }} />
                    Meals
                  </Typography>
                  <List dense>
                    {Object.entries(selectedDay.meals).map(([slot, mealId]) => {
                      const meal = mealId ? getMealById(mealId) : null;
                      return meal ? (
                        <ListItem key={slot}>
                          <ListItemText
                            primary={`${mealSlotLabels[slot as MealType]}: ${meal.name}`}
                            secondary={`${meal.calories} kcal | P: ${meal.protein}g C: ${meal.carbs}g F: ${meal.fat}g`}
                          />
                        </ListItem>
                      ) : null;
                    })}
                  </List>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" fontWeight="bold">
                    Total: {getDayCalories(selectedDay)} kcal
                  </Typography>
                </Box>
              )}

              {selectedDay.isRestDay && selectedDay.exercises.length === 0 && Object.keys(selectedDay.meals).length === 0 && (
                <Typography color="text.secondary">
                  This is a rest day with no scheduled meals.
                </Typography>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setSelectedDay(null)}>Close</Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Plan?</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete your current fitness plan? This action cannot be
            undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={handleDeletePlan}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DashboardPage;

import React, { useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Chip,
  Stack,
  Divider,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { CheckCircle, FitnessCenter, Hotel } from '@mui/icons-material';
import { usePlan, useExercises, useMeals } from '../../../context';
import type { MealType } from '@shared/types';

const mealSlotLabels: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack1: 'Snack 1',
  snack2: 'Snack 2',
};

const ReviewStep: React.FC = () => {
  const { wizardData } = usePlan();
  const { getExerciseById } = useExercises();
  const { getMealById } = useMeals();

  const summary = useMemo(() => {
    const startDate = new Date(wizardData.startDate);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 13);

    let totalExercises = 0;
    let totalCalories = 0;

    Object.values(wizardData.dayExercises).forEach((exercises) => {
      totalExercises += exercises.length;
    });

    Object.values(wizardData.dayMeals).forEach((dayMeals) => {
      Object.values(dayMeals).forEach((mealId) => {
        if (mealId) {
          const meal = getMealById(mealId);
          if (meal) totalCalories += meal.calories;
        }
      });
    });

    return {
      startDate: startDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      endDate: endDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      workoutDays: 14 - wizardData.restDays.length,
      restDays: wizardData.restDays.length,
      totalExercises,
      totalCalories,
      avgCaloriesPerDay: Math.round(totalCalories / 14),
    };
  }, [wizardData, getMealById]);

  const days = useMemo(() => {
    const result = [];
    const startDate = new Date(wizardData.startDate);
    for (let i = 0; i < 14; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      result.push({
        date: dateStr,
        label: date.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
        isRestDay: wizardData.restDays.includes(dateStr),
        exercises: (wizardData.dayExercises[dateStr] || [])
          .map((id) => getExerciseById(id))
          .filter(Boolean),
        meals: wizardData.dayMeals[dateStr] || {},
      });
    }
    return result;
  }, [wizardData, getExerciseById]);

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <CheckCircle sx={{ fontSize: 48, color: 'success.main', mb: 1 }} />
        <Typography variant="h5" gutterBottom>
          Review Your Plan
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Here's a summary of your 2-week fitness plan
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Plan Overview
              </Typography>
              <Stack spacing={1}>
                <Typography>
                  <strong>Start:</strong> {summary.startDate}
                </Typography>
                <Typography>
                  <strong>End:</strong> {summary.endDate}
                </Typography>
                <Divider />
                <Stack direction="row" spacing={2}>
                  <Chip
                    icon={<FitnessCenter />}
                    label={`${summary.workoutDays} workout days`}
                    color="primary"
                  />
                  <Chip
                    icon={<Hotel />}
                    label={`${summary.restDays} rest days`}
                    variant="outlined"
                  />
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Stats
              </Typography>
              <Stack spacing={1}>
                <Typography>
                  <strong>Total Exercises:</strong> {summary.totalExercises}
                </Typography>
                <Typography>
                  <strong>Meals Per Day:</strong> {wizardData.mealsPerDay}
                </Typography>
                <Typography>
                  <strong>Avg Calories/Day:</strong> {summary.avgCaloriesPerDay} kcal
                </Typography>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Typography variant="h6" gutterBottom>
        Daily Breakdown
      </Typography>
      <Grid container spacing={2}>
        {days.map((day) => (
          <Grid item xs={12} sm={6} md={4} key={day.date}>
            <Card
              sx={{
                height: '100%',
                backgroundColor: day.isRestDay ? 'action.hover' : 'background.paper',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="subtitle1" fontWeight="bold">
                    {day.label}
                  </Typography>
                  {day.isRestDay && (
                    <Chip size="small" label="Rest" icon={<Hotel />} />
                  )}
                </Box>

                {!day.isRestDay && day.exercises.length > 0 && (
                  <Box sx={{ mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Exercises ({day.exercises.length}):
                    </Typography>
                    <List dense disablePadding>
                      {day.exercises.slice(0, 3).map((ex) => (
                        <ListItem key={ex!.id} disableGutters sx={{ py: 0 }}>
                          <ListItemText
                            primary={ex!.name}
                            primaryTypographyProps={{ variant: 'body2' }}
                          />
                        </ListItem>
                      ))}
                      {day.exercises.length > 3 && (
                        <Typography variant="caption" color="text.secondary">
                          +{day.exercises.length - 3} more
                        </Typography>
                      )}
                    </List>
                  </Box>
                )}

                {Object.keys(day.meals).length > 0 && (
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Meals ({Object.keys(day.meals).length}):
                    </Typography>
                    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                      {Object.entries(day.meals).map(([slot, mealId]) => {
                        const meal = getMealById(mealId as string);
                        return meal ? (
                          <Chip
                            key={slot}
                            size="small"
                            label={mealSlotLabels[slot as MealType]}
                            variant="outlined"
                          />
                        ) : null;
                      })}
                    </Stack>
                  </Box>
                )}

                {!day.isRestDay && day.exercises.length === 0 && Object.keys(day.meals).length === 0 && (
                  <Typography variant="body2" color="text.secondary">
                    No exercises or meals assigned
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
};

export default ReviewStep;

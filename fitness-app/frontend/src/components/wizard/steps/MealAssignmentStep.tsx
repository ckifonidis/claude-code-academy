import React, { useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  Stack,
  Chip,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Restaurant, Add, Check } from '@mui/icons-material';
import { usePlan, useMeals } from '../../../context';
import type { MealType, CreateMealRequest } from '@shared/types';
import LoadingSpinner from '../../common/LoadingSpinner';

const mealSlotLabels: Record<MealType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack1: 'Snack 1',
  snack2: 'Snack 2',
};

const getMealSlots = (count: 3 | 4 | 5): MealType[] => {
  const slots: MealType[] = ['breakfast', 'lunch', 'dinner'];
  if (count >= 4) slots.push('snack1');
  if (count >= 5) slots.push('snack2');
  return slots;
};

const MealAssignmentStep: React.FC = () => {
  const { wizardData, setDayMeal } = usePlan();
  const { meals, loading, addMeal } = useMeals();
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<MealType | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newMealOpen, setNewMealOpen] = useState(false);
  const [newMeal, setNewMeal] = useState<CreateMealRequest>({
    name: '',
    mealType: 'breakfast',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  });

  const days = useMemo(() => {
    const result = [];
    const startDate = new Date(wizardData.startDate);
    for (let i = 0; i < 14; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      result.push({
        date: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
      });
    }
    return result;
  }, [wizardData.startDate]);

  const currentDay = days[selectedDay];
  const mealSlots = getMealSlots(wizardData.mealsPerDay);
  const dayMeals = currentDay ? wizardData.dayMeals[currentDay.date] || {} : {};

  const handleSlotClick = (slot: MealType) => {
    setSelectedSlot(slot);
    setDialogOpen(true);
  };

  const handleMealSelect = (mealId: string) => {
    if (currentDay && selectedSlot) {
      setDayMeal(currentDay.date, selectedSlot, mealId);
    }
    setDialogOpen(false);
  };

  const handleAddMeal = async () => {
    try {
      const created = await addMeal(newMeal);
      if (currentDay && selectedSlot) {
        setDayMeal(currentDay.date, selectedSlot, created.id);
      }
      setNewMealOpen(false);
      setDialogOpen(false);
      setNewMeal({
        name: '',
        mealType: selectedSlot || 'breakfast',
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
      });
    } catch (err) {
      console.error('Failed to add meal:', err);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading meals..." />;
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Restaurant sx={{ fontSize: 48, color: 'secondary.main', mb: 1 }} />
        <Typography variant="h5" gutterBottom>
          Plan Your Meals
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Assign meals to each time slot for every day
        </Typography>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={selectedDay}
          onChange={(_, v) => setSelectedDay(v)}
          variant="scrollable"
          scrollButtons="auto"
        >
          {days.map((day) => {
            const filledSlots = Object.keys(wizardData.dayMeals[day.date] || {}).length;
            return (
              <Tab
                key={day.date}
                label={
                  <Stack direction="row" spacing={1} alignItems="center">
                    <span>{day.label}</span>
                    {filledSlots > 0 && (
                      <Chip size="small" label={filledSlots} color="secondary" />
                    )}
                  </Stack>
                }
              />
            );
          })}
        </Tabs>
      </Box>

      {currentDay && (
        <Grid container spacing={2}>
          {mealSlots.map((slot) => {
            const mealId = dayMeals[slot];
            const meal = mealId ? meals.find((m) => m.id === mealId) : null;

            return (
              <Grid item xs={12} sm={6} md={4} key={slot}>
                <Card
                  sx={{
                    border: meal ? 2 : 1,
                    borderColor: meal ? 'secondary.main' : 'divider',
                    borderStyle: meal ? 'solid' : 'dashed',
                  }}
                >
                  <CardActionArea onClick={() => handleSlotClick(slot)}>
                    <CardContent sx={{ textAlign: 'center', minHeight: 120 }}>
                      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                        {mealSlotLabels[slot]}
                      </Typography>
                      {meal ? (
                        <>
                          <Typography variant="h6">{meal.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {meal.calories} kcal
                          </Typography>
                        </>
                      ) : (
                        <Typography color="text.secondary">Click to assign meal</Typography>
                      )}
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          Select Meal for {selectedSlot ? mealSlotLabels[selectedSlot] : ''}
        </DialogTitle>
        <DialogContent>
          <Button
            variant="outlined"
            startIcon={<Add />}
            fullWidth
            sx={{ mb: 2 }}
            onClick={() => {
              setNewMeal((prev) => ({ ...prev, mealType: selectedSlot || 'breakfast' }));
              setNewMealOpen(true);
            }}
          >
            Add New Meal
          </Button>
          <Grid container spacing={1}>
            {meals.map((meal) => (
              <Grid item xs={12} key={meal.id}>
                <Card
                  sx={{ cursor: 'pointer' }}
                  onClick={() => handleMealSelect(meal.id)}
                >
                  <CardContent sx={{ py: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="subtitle1">{meal.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {meal.calories} kcal | P: {meal.protein}g C: {meal.carbs}g F:{' '}
                          {meal.fat}g
                        </Typography>
                      </Box>
                      {currentDay &&
                        selectedSlot &&
                        dayMeals[selectedSlot] === meal.id && (
                          <Check color="success" />
                        )}
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={newMealOpen} onClose={() => setNewMealOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add New Meal</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Meal Name"
              value={newMeal.name}
              onChange={(e) => setNewMeal((prev) => ({ ...prev, name: e.target.value }))}
              fullWidth
              required
            />
            <FormControl fullWidth>
              <InputLabel>Meal Type</InputLabel>
              <Select
                value={newMeal.mealType}
                label="Meal Type"
                onChange={(e) =>
                  setNewMeal((prev) => ({ ...prev, mealType: e.target.value as MealType }))
                }
              >
                {Object.entries(mealSlotLabels).map(([value, label]) => (
                  <MenuItem key={value} value={value}>
                    {label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Calories"
              type="number"
              value={newMeal.calories}
              onChange={(e) =>
                setNewMeal((prev) => ({ ...prev, calories: parseInt(e.target.value) || 0 }))
              }
              fullWidth
            />
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <TextField
                  label="Protein (g)"
                  type="number"
                  value={newMeal.protein}
                  onChange={(e) =>
                    setNewMeal((prev) => ({ ...prev, protein: parseInt(e.target.value) || 0 }))
                  }
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Carbs (g)"
                  type="number"
                  value={newMeal.carbs}
                  onChange={(e) =>
                    setNewMeal((prev) => ({ ...prev, carbs: parseInt(e.target.value) || 0 }))
                  }
                  fullWidth
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Fat (g)"
                  type="number"
                  value={newMeal.fat}
                  onChange={(e) =>
                    setNewMeal((prev) => ({ ...prev, fat: parseInt(e.target.value) || 0 }))
                  }
                  fullWidth
                />
              </Grid>
            </Grid>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNewMealOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleAddMeal}
            disabled={!newMeal.name.trim()}
          >
            Add Meal
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default MealAssignmentStep;

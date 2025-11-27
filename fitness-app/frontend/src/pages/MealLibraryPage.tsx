import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Search, Add } from '@mui/icons-material';
import { useMeals } from '../context';
import type { MealType, CreateMealRequest } from '@shared/types';
import MealCard from '../components/meal/MealCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorAlert from '../components/common/ErrorAlert';

const mealTypes: { value: MealType; label: string }[] = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack1', label: 'Snack 1' },
  { value: 'snack2', label: 'Snack 2' },
];

const MealLibraryPage: React.FC = () => {
  const { meals, loading, error, fetchMeals, addMeal, deleteMeal } = useMeals();
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newMeal, setNewMeal] = useState<CreateMealRequest>({
    name: '',
    mealType: 'breakfast',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  });

  const filteredMeals = meals.filter(
    (meal) =>
      searchQuery === '' ||
      meal.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddMeal = async () => {
    try {
      await addMeal(newMeal);
      setDialogOpen(false);
      setNewMeal({
        name: '',
        mealType: 'breakfast',
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0,
      });
    } catch (err) {
      console.error('Failed to add meal:', err);
    }
  };

  const handleDeleteMeal = async (id: string) => {
    try {
      await deleteMeal(id);
    } catch (err) {
      console.error('Failed to delete meal:', err);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading meals..." />;
  }

  if (error) {
    return <ErrorAlert message={error} onRetry={fetchMeals} />;
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Meal Library</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setDialogOpen(true)}
        >
          Add Meal
        </Button>
      </Box>

      <TextField
        placeholder="Search meals..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        fullWidth
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
        sx={{ mb: 3 }}
      />

      {meals.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No Meals Yet
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Add your first meal to get started with meal planning.
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setDialogOpen(true)}
          >
            Add Your First Meal
          </Button>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filteredMeals.map((meal) => (
            <Grid item xs={12} sm={6} md={4} key={meal.id}>
              <MealCard meal={meal} onDelete={() => handleDeleteMeal(meal.id)} />
            </Grid>
          ))}
        </Grid>
      )}

      {filteredMeals.length === 0 && meals.length > 0 && (
        <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          No meals found matching your search.
        </Typography>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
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
                  setNewMeal((prev) => ({
                    ...prev,
                    mealType: e.target.value as MealType,
                  }))
                }
              >
                {mealTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Calories"
              type="number"
              value={newMeal.calories}
              onChange={(e) =>
                setNewMeal((prev) => ({
                  ...prev,
                  calories: parseInt(e.target.value) || 0,
                }))
              }
              fullWidth
              inputProps={{ min: 0 }}
            />
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <TextField
                  label="Protein (g)"
                  type="number"
                  value={newMeal.protein}
                  onChange={(e) =>
                    setNewMeal((prev) => ({
                      ...prev,
                      protein: parseInt(e.target.value) || 0,
                    }))
                  }
                  fullWidth
                  inputProps={{ min: 0 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Carbs (g)"
                  type="number"
                  value={newMeal.carbs}
                  onChange={(e) =>
                    setNewMeal((prev) => ({
                      ...prev,
                      carbs: parseInt(e.target.value) || 0,
                    }))
                  }
                  fullWidth
                  inputProps={{ min: 0 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Fat (g)"
                  type="number"
                  value={newMeal.fat}
                  onChange={(e) =>
                    setNewMeal((prev) => ({
                      ...prev,
                      fat: parseInt(e.target.value) || 0,
                    }))
                  }
                  fullWidth
                  inputProps={{ min: 0 }}
                />
              </Grid>
            </Grid>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleAddMeal}
            disabled={!newMeal.name.trim()}
          >
            Add Meal
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MealLibraryPage;

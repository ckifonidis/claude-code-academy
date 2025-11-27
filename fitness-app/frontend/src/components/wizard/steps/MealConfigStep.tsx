import React from 'react';
import {
  Box,
  Typography,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Restaurant, Check } from '@mui/icons-material';
import { usePlan } from '../../../context';

const mealSlotLabels: Record<number, string[]> = {
  3: ['Breakfast', 'Lunch', 'Dinner'],
  4: ['Breakfast', 'Lunch', 'Dinner', 'Snack'],
  5: ['Breakfast', 'Lunch', 'Dinner', 'Snack 1', 'Snack 2'],
};

const MealConfigStep: React.FC = () => {
  const { wizardData, setMealsPerDay } = usePlan();

  const handleChange = (_: React.MouseEvent<HTMLElement>, value: number | null) => {
    if (value !== null) {
      setMealsPerDay(value as 3 | 4 | 5);
    }
  };

  return (
    <Paper sx={{ p: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Restaurant sx={{ fontSize: 48, color: 'secondary.main', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Configure Daily Meals
        </Typography>
        <Typography variant="body1" color="text.secondary">
          How many meals do you want to plan per day?
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
        <ToggleButtonGroup
          value={wizardData.mealsPerDay}
          exclusive
          onChange={handleChange}
          size="large"
        >
          <ToggleButton value={3}>3 Meals</ToggleButton>
          <ToggleButton value={4}>4 Meals</ToggleButton>
          <ToggleButton value={5}>5 Meals</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Box sx={{ maxWidth: 400, mx: 'auto' }}>
        <Typography variant="h6" gutterBottom>
          Your meal slots:
        </Typography>
        <List>
          {mealSlotLabels[wizardData.mealsPerDay].map((label) => (
            <ListItem key={label}>
              <ListItemIcon>
                <Check color="success" />
              </ListItemIcon>
              <ListItemText primary={label} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
};

export default MealConfigStep;

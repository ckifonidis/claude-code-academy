import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
  IconButton,
} from '@mui/material';
import { Restaurant, Delete } from '@mui/icons-material';
import type { Meal } from '@shared/types';

interface MealCardProps {
  meal: Meal;
  selected?: boolean;
  onClick?: () => void;
  onDelete?: () => void;
  showDetails?: boolean;
}

const mealTypeLabels: Record<string, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snack1: 'Snack 1',
  snack2: 'Snack 2',
};

const MealCard: React.FC<MealCardProps> = ({
  meal,
  selected = false,
  onClick,
  onDelete,
  showDetails = true,
}) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.();
  };

  return (
    <Card
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        border: selected ? 2 : 0,
        borderColor: 'secondary.main',
        transition: 'all 0.2s',
        '&:hover': onClick
          ? {
              transform: 'translateY(-2px)',
              boxShadow: 3,
            }
          : {},
      }}
      onClick={onClick}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
          <Restaurant color="secondary" />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="div">
              {meal.name}
            </Typography>
            <Chip
              label={mealTypeLabels[meal.mealType] || meal.mealType}
              size="small"
              variant="outlined"
              sx={{ mt: 0.5 }}
            />
          </Box>
          {onDelete && (
            <IconButton size="small" onClick={handleDelete} color="error">
              <Delete fontSize="small" />
            </IconButton>
          )}
        </Box>

        {showDetails && (
          <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
            <Typography variant="body2">
              <strong>{meal.calories}</strong> kcal
            </Typography>
            <Typography variant="body2" color="success.main">
              <strong>P:</strong> {meal.protein}g
            </Typography>
            <Typography variant="body2" color="warning.main">
              <strong>C:</strong> {meal.carbs}g
            </Typography>
            <Typography variant="body2" color="error.main">
              <strong>F:</strong> {meal.fat}g
            </Typography>
          </Stack>
        )}
      </CardContent>
    </Card>
  );
};

export default MealCard;

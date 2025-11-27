import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  Stack,
} from '@mui/material';
import { FitnessCenter } from '@mui/icons-material';
import type { Exercise } from '@shared/types';

interface ExerciseCardProps {
  exercise: Exercise;
  selected?: boolean;
  onClick?: () => void;
  showDetails?: boolean;
}

const difficultyColors: Record<string, 'success' | 'warning' | 'error'> = {
  easy: 'success',
  medium: 'warning',
  hard: 'error',
};

const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exercise,
  selected = false,
  onClick,
  showDetails = true,
}) => {
  return (
    <Card
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        border: selected ? 2 : 0,
        borderColor: 'primary.main',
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
          <FitnessCenter color="primary" />
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="div">
              {exercise.name}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
              <Chip
                label={exercise.muscleGroup}
                size="small"
                variant="outlined"
              />
              <Chip
                label={exercise.difficulty}
                size="small"
                color={difficultyColors[exercise.difficulty]}
              />
              {exercise.isCustom && (
                <Chip label="Custom" size="small" color="secondary" />
              )}
            </Stack>
          </Box>
        </Box>

        {showDetails && (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {exercise.description}
            </Typography>
            <Stack direction="row" spacing={2}>
              <Typography variant="body2">
                <strong>Sets:</strong> {exercise.sets}
              </Typography>
              <Typography variant="body2">
                <strong>Reps:</strong> {exercise.reps}
              </Typography>
              {exercise.duration && (
                <Typography variant="body2">
                  <strong>Duration:</strong> {exercise.duration} min
                </Typography>
              )}
            </Stack>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default ExerciseCard;

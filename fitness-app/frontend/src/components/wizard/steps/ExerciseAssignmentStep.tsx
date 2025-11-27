import React, { useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Tabs,
  Tab,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { ExpandMore, FitnessCenter } from '@mui/icons-material';
import { usePlan, useExercises } from '../../../context';
import type { MuscleGroup } from '@shared/types';
import LoadingSpinner from '../../common/LoadingSpinner';

const muscleGroups: MuscleGroup[] = ['chest', 'back', 'shoulders', 'arms', 'legs', 'core'];

const ExerciseAssignmentStep: React.FC = () => {
  const { wizardData, setDayExercises } = usePlan();
  const { exercises, loading } = useExercises();
  const [selectedDay, setSelectedDay] = useState(0);

  const workoutDays = useMemo(() => {
    const result = [];
    const startDate = new Date(wizardData.startDate);
    for (let i = 0; i < 14; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateStr = date.toISOString().split('T')[0];
      if (!wizardData.restDays.includes(dateStr)) {
        result.push({
          date: dateStr,
          label: date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          }),
        });
      }
    }
    return result;
  }, [wizardData.startDate, wizardData.restDays]);

  const currentDay = workoutDays[selectedDay];
  const selectedExercises = currentDay
    ? wizardData.dayExercises[currentDay.date] || []
    : [];

  const handleExerciseToggle = (exerciseId: string) => {
    if (!currentDay) return;
    const current = wizardData.dayExercises[currentDay.date] || [];
    const updated = current.includes(exerciseId)
      ? current.filter((id) => id !== exerciseId)
      : [...current, exerciseId];
    setDayExercises(currentDay.date, updated);
  };

  if (loading) {
    return <LoadingSpinner message="Loading exercises..." />;
  }

  if (workoutDays.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6" color="text.secondary">
          All days are marked as rest days. Go back and select some workout days.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <FitnessCenter sx={{ fontSize: 48, color: 'primary.main', mb: 1 }} />
        <Typography variant="h5" gutterBottom>
          Assign Exercises
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Select exercises for each workout day
        </Typography>
      </Box>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs
          value={selectedDay}
          onChange={(_, v) => setSelectedDay(v)}
          variant="scrollable"
          scrollButtons="auto"
        >
          {workoutDays.map((day) => (
            <Tab
              key={day.date}
              label={
                <Stack direction="row" spacing={1} alignItems="center">
                  <span>{day.label}</span>
                  {(wizardData.dayExercises[day.date]?.length || 0) > 0 && (
                    <Chip
                      size="small"
                      label={wizardData.dayExercises[day.date].length}
                      color="primary"
                    />
                  )}
                </Stack>
              }
            />
          ))}
        </Tabs>
      </Box>

      {currentDay && (
        <Box>
          <Typography variant="subtitle1" gutterBottom>
            Selected: {selectedExercises.length} exercise(s)
          </Typography>

          {muscleGroups.map((group) => {
            const groupExercises = exercises.filter((ex) => ex.muscleGroup === group);
            const selectedCount = groupExercises.filter((ex) =>
              selectedExercises.includes(ex.id)
            ).length;

            return (
              <Accordion key={group} defaultExpanded={false}>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography sx={{ textTransform: 'capitalize' }}>
                      {group}
                    </Typography>
                    {selectedCount > 0 && (
                      <Chip size="small" label={selectedCount} color="primary" />
                    )}
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container spacing={1}>
                    {groupExercises.map((exercise) => (
                      <Grid item xs={12} sm={6} key={exercise.id}>
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedExercises.includes(exercise.id)}
                              onChange={() => handleExerciseToggle(exercise.id)}
                            />
                          }
                          label={
                            <Box>
                              <Typography variant="body2">{exercise.name}</Typography>
                              <Typography variant="caption" color="text.secondary">
                                {exercise.sets}x{exercise.reps} | {exercise.difficulty}
                              </Typography>
                            </Box>
                          }
                        />
                      </Grid>
                    ))}
                  </Grid>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Box>
      )}
    </Paper>
  );
};

export default ExerciseAssignmentStep;

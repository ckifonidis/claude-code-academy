import React, { useMemo } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardActionArea,
  CardContent,
  Chip,
} from '@mui/material';
import { Hotel, FitnessCenter } from '@mui/icons-material';
import { usePlan } from '../../../context';

const RestDaysStep: React.FC = () => {
  const { wizardData, toggleRestDay } = usePlan();

  const days = useMemo(() => {
    const result = [];
    const startDate = new Date(wizardData.startDate);
    for (let i = 0; i < 14; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      result.push({
        date: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
      });
    }
    return result;
  }, [wizardData.startDate]);

  return (
    <Paper sx={{ p: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Hotel sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          Select Rest Days
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Click on days to mark them as rest days. Rest days won't have exercises
          assigned.
        </Typography>
      </Box>

      <Grid container spacing={2}>
        {days.map((day) => {
          const isRestDay = wizardData.restDays.includes(day.date);
          return (
            <Grid item xs={6} sm={4} md={3} lg={12 / 7} key={day.date}>
              <Card
                sx={{
                  backgroundColor: isRestDay ? 'action.selected' : 'background.paper',
                  border: isRestDay ? 2 : 1,
                  borderColor: isRestDay ? 'primary.main' : 'divider',
                }}
              >
                <CardActionArea onClick={() => toggleRestDay(day.date)}>
                  <CardContent sx={{ textAlign: 'center', py: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      {day.dayName}
                    </Typography>
                    <Typography variant="h5">{day.dayNumber}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {day.month}
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                      {isRestDay ? (
                        <Chip
                          icon={<Hotel fontSize="small" />}
                          label="Rest"
                          size="small"
                          color="primary"
                        />
                      ) : (
                        <Chip
                          icon={<FitnessCenter fontSize="small" />}
                          label="Workout"
                          size="small"
                          variant="outlined"
                        />
                      )}
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Selected rest days: {wizardData.restDays.length} | Workout days:{' '}
          {14 - wizardData.restDays.length}
        </Typography>
      </Box>
    </Paper>
  );
};

export default RestDaysStep;

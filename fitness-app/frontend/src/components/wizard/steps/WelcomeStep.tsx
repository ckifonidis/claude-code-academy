import React from 'react';
import { Box, Typography, TextField, Paper } from '@mui/material';
import { CalendarMonth } from '@mui/icons-material';
import { usePlan } from '../../../context';

const WelcomeStep: React.FC = () => {
  const { wizardData, setStartDate } = usePlan();

  return (
    <Paper sx={{ p: 4, textAlign: 'center' }}>
      <CalendarMonth sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
      <Typography variant="h4" gutterBottom>
        Welcome to the Fitness Planner
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Let's create your personalized 2-week exercise and meal plan. This wizard will
        guide you through the process step by step.
      </Typography>

      <Box sx={{ maxWidth: 300, mx: 'auto' }}>
        <Typography variant="h6" gutterBottom>
          Select Start Date
        </Typography>
        <TextField
          type="date"
          value={wizardData.startDate}
          onChange={(e) => setStartDate(e.target.value)}
          fullWidth
          inputProps={{
            min: new Date().toISOString().split('T')[0],
          }}
        />
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Your plan will run for 14 days starting from this date.
        </Typography>
      </Box>
    </Paper>
  );
};

export default WelcomeStep;

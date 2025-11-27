import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
} from '@mui/material';
import {
  FitnessCenter,
  Restaurant,
  CalendarMonth,
  PlayArrow,
} from '@mui/icons-material';
import { usePlan } from '../context';
import LoadingSpinner from '../components/common/LoadingSpinner';

const features = [
  {
    icon: <FitnessCenter sx={{ fontSize: 48 }} />,
    title: 'Exercise Library',
    description: 'Browse 30+ exercises organized by muscle group',
  },
  {
    icon: <Restaurant sx={{ fontSize: 48 }} />,
    title: 'Meal Planning',
    description: 'Track calories and macros for each meal',
  },
  {
    icon: <CalendarMonth sx={{ fontSize: 48 }} />,
    title: '2-Week Plans',
    description: 'Create comprehensive workout and meal schedules',
  },
];

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { plan, loading, resetWizard } = usePlan();

  const handleStartWizard = () => {
    resetWizard();
    navigate('/wizard');
  };

  if (loading) {
    return <LoadingSpinner message="Loading..." />;
  }

  return (
    <Box>
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="h2" gutterBottom>
          Fitness Planner
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
          Plan your workouts and meals for the next 2 weeks
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          {plan ? (
            <>
              <Button
                variant="contained"
                size="large"
                startIcon={<CalendarMonth />}
                onClick={() => navigate('/dashboard')}
              >
                View Current Plan
              </Button>
              <Button
                variant="outlined"
                size="large"
                startIcon={<PlayArrow />}
                onClick={handleStartWizard}
              >
                Create New Plan
              </Button>
            </>
          ) : (
            <Button
              variant="contained"
              size="large"
              startIcon={<PlayArrow />}
              onClick={handleStartWizard}
            >
              Start Planning
            </Button>
          )}
        </Stack>
      </Box>

      <Grid container spacing={4} sx={{ mt: 2 }}>
        {features.map((feature) => (
          <Grid item xs={12} md={4} key={feature.title}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent sx={{ py: 4 }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>{feature.icon}</Box>
                <Typography variant="h5" gutterBottom>
                  {feature.title}
                </Typography>
                <Typography color="text.secondary">{feature.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {plan && (
        <Card sx={{ mt: 4, backgroundColor: 'primary.light', color: 'primary.contrastText' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Active Plan
            </Typography>
            <Typography>
              {new Date(plan.startDate).toLocaleDateString()} -{' '}
              {new Date(plan.endDate).toLocaleDateString()}
            </Typography>
            <Typography variant="body2">
              {plan.days.filter((d) => !d.isRestDay).length} workout days |{' '}
              {plan.days.filter((d) => d.isRestDay).length} rest days
            </Typography>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default HomePage;

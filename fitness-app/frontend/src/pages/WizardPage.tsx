import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Snackbar, Alert } from '@mui/material';
import { usePlan } from '../context';
import WizardProgress from '../components/wizard/WizardProgress';
import WizardNavigation from '../components/wizard/WizardNavigation';
import WelcomeStep from '../components/wizard/steps/WelcomeStep';
import MealConfigStep from '../components/wizard/steps/MealConfigStep';
import RestDaysStep from '../components/wizard/steps/RestDaysStep';
import ExerciseAssignmentStep from '../components/wizard/steps/ExerciseAssignmentStep';
import MealAssignmentStep from '../components/wizard/steps/MealAssignmentStep';
import ReviewStep from '../components/wizard/steps/ReviewStep';

const TOTAL_STEPS = 6;

const WizardPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentStep, nextStep, prevStep, savePlan, loading } = usePlan();
  const [error, setError] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  const handleFinish = async () => {
    try {
      setSaving(true);
      await savePlan();
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to save plan. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep />;
      case 1:
        return <MealConfigStep />;
      case 2:
        return <RestDaysStep />;
      case 3:
        return <ExerciseAssignmentStep />;
      case 4:
        return <MealAssignmentStep />;
      case 5:
        return <ReviewStep />;
      default:
        return <WelcomeStep />;
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom textAlign="center">
        Create Your Fitness Plan
      </Typography>

      <WizardProgress currentStep={currentStep} />

      <Box sx={{ minHeight: 400 }}>{renderStep()}</Box>

      <WizardNavigation
        currentStep={currentStep}
        totalSteps={TOTAL_STEPS}
        onBack={prevStep}
        onNext={nextStep}
        onFinish={handleFinish}
        loading={saving || loading}
      />

      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={() => setError(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default WizardPage;

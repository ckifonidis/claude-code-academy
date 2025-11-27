import React from 'react';
import { Stepper, Step, StepLabel, Box, useTheme, useMediaQuery } from '@mui/material';

const steps = [
  'Welcome',
  'Meals Config',
  'Rest Days',
  'Exercises',
  'Meal Plan',
  'Review',
];

interface WizardProgressProps {
  currentStep: number;
}

const WizardProgress: React.FC<WizardProgressProps> = ({ currentStep }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box sx={{ width: '100%', mb: 4 }}>
      <Stepper
        activeStep={currentStep}
        alternativeLabel={!isMobile}
        orientation={isMobile ? 'vertical' : 'horizontal'}
      >
        {steps.map((label, index) => (
          <Step key={label} completed={currentStep > index}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
};

export default WizardProgress;

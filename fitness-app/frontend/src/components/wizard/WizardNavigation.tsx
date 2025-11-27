import React from 'react';
import { Box, Button } from '@mui/material';
import { ArrowBack, ArrowForward, Check } from '@mui/icons-material';

interface WizardNavigationProps {
  currentStep: number;
  totalSteps: number;
  onBack: () => void;
  onNext: () => void;
  onFinish: () => void;
  canProceed?: boolean;
  loading?: boolean;
}

const WizardNavigation: React.FC<WizardNavigationProps> = ({
  currentStep,
  totalSteps,
  onBack,
  onNext,
  onFinish,
  canProceed = true,
  loading = false,
}) => {
  const isLastStep = currentStep === totalSteps - 1;
  const isFirstStep = currentStep === 0;

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        mt: 4,
        pt: 2,
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Button
        variant="outlined"
        startIcon={<ArrowBack />}
        onClick={onBack}
        disabled={isFirstStep || loading}
      >
        Back
      </Button>
      {isLastStep ? (
        <Button
          variant="contained"
          color="success"
          endIcon={<Check />}
          onClick={onFinish}
          disabled={!canProceed || loading}
        >
          {loading ? 'Saving...' : 'Create Plan'}
        </Button>
      ) : (
        <Button
          variant="contained"
          endIcon={<ArrowForward />}
          onClick={onNext}
          disabled={!canProceed || loading}
        >
          Next
        </Button>
      )}
    </Box>
  );
};

export default WizardNavigation;

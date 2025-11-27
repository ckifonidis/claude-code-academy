import React, { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { Search, Add } from '@mui/icons-material';
import { useExercises } from '../context';
import type { MuscleGroup, Difficulty, CreateExerciseRequest } from '@shared/types';
import ExerciseCard from '../components/exercise/ExerciseCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ErrorAlert from '../components/common/ErrorAlert';

const muscleGroups: (MuscleGroup | 'all')[] = [
  'all',
  'chest',
  'back',
  'shoulders',
  'arms',
  'legs',
  'core',
];

const ExerciseLibraryPage: React.FC = () => {
  const { exercises, loading, error, fetchExercises, addExercise } = useExercises();
  const [selectedGroup, setSelectedGroup] = useState<MuscleGroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newExercise, setNewExercise] = useState<CreateExerciseRequest>({
    name: '',
    muscleGroup: 'chest',
    description: '',
    sets: 3,
    reps: 10,
    duration: undefined,
    difficulty: 'medium',
  });

  const filteredExercises = exercises.filter((ex) => {
    const matchesGroup = selectedGroup === 'all' || ex.muscleGroup === selectedGroup;
    const matchesSearch =
      searchQuery === '' ||
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  const handleAddExercise = async () => {
    try {
      await addExercise(newExercise);
      setDialogOpen(false);
      setNewExercise({
        name: '',
        muscleGroup: 'chest',
        description: '',
        sets: 3,
        reps: 10,
        duration: undefined,
        difficulty: 'medium',
      });
    } catch (err) {
      console.error('Failed to add exercise:', err);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading exercises..." />;
  }

  if (error) {
    return <ErrorAlert message={error} onRetry={fetchExercises} />;
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Exercise Library</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setDialogOpen(true)}
        >
          Add Exercise
        </Button>
      </Box>

      <Box sx={{ mb: 3 }}>
        <TextField
          placeholder="Search exercises..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
          sx={{ mb: 2 }}
        />

        <Tabs
          value={selectedGroup}
          onChange={(_, v) => setSelectedGroup(v)}
          variant="scrollable"
          scrollButtons="auto"
        >
          {muscleGroups.map((group) => (
            <Tab
              key={group}
              label={group.charAt(0).toUpperCase() + group.slice(1)}
              value={group}
            />
          ))}
        </Tabs>
      </Box>

      <Grid container spacing={2}>
        {filteredExercises.map((exercise) => (
          <Grid item xs={12} sm={6} md={4} key={exercise.id}>
            <ExerciseCard exercise={exercise} />
          </Grid>
        ))}
      </Grid>

      {filteredExercises.length === 0 && (
        <Typography color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          No exercises found matching your criteria.
        </Typography>
      )}

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Add Custom Exercise</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Exercise Name"
              value={newExercise.name}
              onChange={(e) => setNewExercise((prev) => ({ ...prev, name: e.target.value }))}
              fullWidth
              required
            />
            <FormControl fullWidth>
              <InputLabel>Muscle Group</InputLabel>
              <Select
                value={newExercise.muscleGroup}
                label="Muscle Group"
                onChange={(e) =>
                  setNewExercise((prev) => ({
                    ...prev,
                    muscleGroup: e.target.value as MuscleGroup,
                  }))
                }
              >
                {muscleGroups
                  .filter((g) => g !== 'all')
                  .map((group) => (
                    <MenuItem key={group} value={group}>
                      {group.charAt(0).toUpperCase() + group.slice(1)}
                    </MenuItem>
                  ))}
              </Select>
            </FormControl>
            <TextField
              label="Description"
              value={newExercise.description}
              onChange={(e) =>
                setNewExercise((prev) => ({ ...prev, description: e.target.value }))
              }
              fullWidth
              multiline
              rows={3}
              required
            />
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <TextField
                  label="Sets"
                  type="number"
                  value={newExercise.sets}
                  onChange={(e) =>
                    setNewExercise((prev) => ({
                      ...prev,
                      sets: parseInt(e.target.value) || 1,
                    }))
                  }
                  fullWidth
                  inputProps={{ min: 1 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Reps"
                  type="number"
                  value={newExercise.reps}
                  onChange={(e) =>
                    setNewExercise((prev) => ({
                      ...prev,
                      reps: parseInt(e.target.value) || 1,
                    }))
                  }
                  fullWidth
                  inputProps={{ min: 1 }}
                />
              </Grid>
              <Grid item xs={4}>
                <TextField
                  label="Duration (min)"
                  type="number"
                  value={newExercise.duration || ''}
                  onChange={(e) =>
                    setNewExercise((prev) => ({
                      ...prev,
                      duration: e.target.value ? parseInt(e.target.value) : undefined,
                    }))
                  }
                  fullWidth
                  inputProps={{ min: 1 }}
                />
              </Grid>
            </Grid>
            <FormControl fullWidth>
              <InputLabel>Difficulty</InputLabel>
              <Select
                value={newExercise.difficulty}
                label="Difficulty"
                onChange={(e) =>
                  setNewExercise((prev) => ({
                    ...prev,
                    difficulty: e.target.value as Difficulty,
                  }))
                }
              >
                <MenuItem value="easy">Easy</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="hard">Hard</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleAddExercise}
            disabled={!newExercise.name.trim() || !newExercise.description.trim()}
          >
            Add Exercise
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ExerciseLibraryPage;

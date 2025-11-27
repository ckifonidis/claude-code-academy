import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProviders } from './context';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import WizardPage from './pages/WizardPage';
import DashboardPage from './pages/DashboardPage';
import ExerciseLibraryPage from './pages/ExerciseLibraryPage';
import MealLibraryPage from './pages/MealLibraryPage';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProviders>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="wizard" element={<WizardPage />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="exercises" element={<ExerciseLibraryPage />} />
            <Route path="meals" element={<MealLibraryPage />} />
          </Route>
        </Routes>
      </AppProviders>
    </BrowserRouter>
  );
};

export default App;

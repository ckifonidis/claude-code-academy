import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { UserConfig } from '@shared/types';
import { configApi } from '../services/api';

interface ConfigContextType {
  config: UserConfig;
  loading: boolean;
  updateMealsPerDay: (count: 3 | 4 | 5) => Promise<void>;
}

const defaultConfig: UserConfig = {
  mealsPerDay: 3,
  mealSlots: ['breakfast', 'lunch', 'dinner'],
};

const ConfigContext = createContext<ConfigContextType | undefined>(undefined);

export const ConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<UserConfig>(defaultConfig);
  const [loading, setLoading] = useState(true);

  const fetchConfig = useCallback(async () => {
    try {
      setLoading(true);
      const data = await configApi.get();
      setConfig(data);
    } catch (err) {
      console.error('Failed to load config:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateMealsPerDay = useCallback(async (count: 3 | 4 | 5) => {
    try {
      const updated = await configApi.update(count);
      setConfig(updated);
    } catch (err) {
      console.error('Failed to update config:', err);
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchConfig();
  }, [fetchConfig]);

  return (
    <ConfigContext.Provider value={{ config, loading, updateMealsPerDay }}>
      {children}
    </ConfigContext.Provider>
  );
};

export const useConfig = (): ConfigContextType => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig must be used within a ConfigProvider');
  }
  return context;
};

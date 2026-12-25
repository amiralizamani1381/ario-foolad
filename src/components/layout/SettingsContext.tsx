'use client';
import { createContext, useContext } from 'react';
import type { Settings } from '@/lib/types';

const Context = createContext<Settings | null>(null);

export function SettingsProvider({ value, children }: { value: Settings; children: React.ReactNode }) {
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export const useSettings = () => useContext(Context)!;

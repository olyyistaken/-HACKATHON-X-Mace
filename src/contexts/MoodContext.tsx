import { createContext, useContext, useState, ReactNode } from "react";

export type Mood = "detente" | "aventure" | "culture" | "rencontre";
export type EnergyLevel = 1 | 2 | 3 | 4 | 5;

interface MoodContextType {
  mood: Mood | null;
  energy: EnergyLevel | null;
  setMood: (mood: Mood) => void;
  setEnergy: (energy: EnergyLevel) => void;
  resetMood: () => void;
}

const MoodContext = createContext<MoodContextType | null>(null);

export const useMood = () => {
  const ctx = useContext(MoodContext);
  if (!ctx) throw new Error("useMood must be used within MoodProvider");
  return ctx;
};

export function MoodProvider({ children }: { children: ReactNode }) {
  const [mood, setMood] = useState<Mood | null>(null);
  const [energy, setEnergy] = useState<EnergyLevel | null>(null);

  const resetMood = () => {
    setMood(null);
    setEnergy(null);
  };

  return (
    <MoodContext.Provider value={{ mood, energy, setMood, setEnergy, resetMood }}>
      {children}
    </MoodContext.Provider>
  );
}
